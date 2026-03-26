const SessionStore = require('../src/sessionStore');
const AuthService = require('../src/authService');
const DashboardService = require('../src/dashboardService');

describe('OrangeHRM Login + Dashboard Flow [Integration]', () => {
  let mockApiClient;
  let sessionStore;
  let authService;
  let dashboardService;

  beforeEach(() => {
    mockApiClient = jasmine.createSpyObj('ApiClient', ['post', 'get']);
    sessionStore = new SessionStore();
    authService = new AuthService(mockApiClient, sessionStore);
    dashboardService = new DashboardService(mockApiClient, sessionStore);
  });

  it('should login successfully then load dashboard summary', async () => {
    mockApiClient.post.and.resolveTo({
      success: true,
      token: 'abc123',
      user: {
        id: 1,
        username: 'Admin',
        role: 'Admin',
      },
    });

    mockApiClient.get.and.resolveTo({
      user: {
        firstName: 'Orange',
        lastName: 'Admin',
      },
      quickLaunch: ['Assign Leave', 'Leave List', 'Time Sheets'],
    });

    const user = await authService.login('Admin', 'admin123');
    const dashboard = await dashboardService.getDashboardSummary();

    expect(user.username).toBe('Admin');
    expect(sessionStore.getToken()).toBe('abc123');

    expect(mockApiClient.post).toHaveBeenCalledBefore(mockApiClient.get);

    expect(mockApiClient.get).toHaveBeenCalledWith(
      '/orangehrm/dashboard',
      jasmine.objectContaining({
        Authorization: 'Bearer abc123',
      })
    );

    expect(dashboard).toEqual(
      jasmine.objectContaining({
        welcomeText: 'Welcome Orange Admin',
      })
    );

    expect(dashboard.quickLaunch).toContain('Assign Leave');
  });

  it('should block dashboard access when user has not logged in', async () => {
    await expectAsync(
      dashboardService.getDashboardSummary()
    ).toBeRejectedWithError('Chưa đăng nhập');

    expect(mockApiClient.get).not.toHaveBeenCalled();
  });

  it('should stop the flow if login fails', async () => {
    mockApiClient.post.and.resolveTo({ success: false });

    await expectAsync(
      authService.login('Admin', 'admin123')
    ).toBeRejectedWithError('Đăng nhập thất bại');

    expect(sessionStore.getToken()).toBeNull();
    expect(mockApiClient.get).not.toHaveBeenCalled();
  });
});