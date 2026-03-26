const AuthService = require('../src/authService');
const SessionStore = require('../src/sessionStore');

describe('AuthService', () => {
  let service;
  let mockApiClient;
  let sessionStore;

  beforeEach(() => {
    mockApiClient = jasmine.createSpyObj('ApiClient', ['post']);
    sessionStore = new SessionStore();
    service = new AuthService(mockApiClient, sessionStore);
  });

  describe('login()', () => {
    it('should login successfully and save session', async () => {
      const fakeResponse = {
        success: true,
        token: 'token_123',
        user: {
          id: 1,
          username: 'Admin',
          role: 'Admin',
        },
      };

      mockApiClient.post.and.resolveTo(fakeResponse);

      const result = await service.login('  Admin  ', 'admin123');

      expect(mockApiClient.post).toHaveBeenCalledOnceWith(
        '/orangehrm/login',
        {
          username: 'Admin',
          password: 'admin123',
        }
      );

      expect(result).toEqual(
        jasmine.objectContaining({
          username: 'Admin',
          role: 'Admin',
        })
      );

      expect(sessionStore.getToken()).toBe('token_123');
    });

    it('should reject invalid username before calling api', async () => {
      await expectAsync(
        service.login('ad', 'admin123')
      ).toBeRejectedWithError('Username không hợp lệ');

      expect(mockApiClient.post).not.toHaveBeenCalled();
    });

    it('should reject invalid password before calling api', async () => {
      await expectAsync(
        service.login('Admin', '123')
      ).toBeRejectedWithError('Password không hợp lệ');

      expect(mockApiClient.post).not.toHaveBeenCalled();
    });

    it('should throw when api returns unsuccessful result', async () => {
      mockApiClient.post.and.resolveTo({ success: false });

      await expectAsync(
        service.login('Admin', 'admin123')
      ).toBeRejectedWithError('Đăng nhập thất bại');
    });
  });

  describe('logout()', () => {
    it('should clear session when logout', async () => {
      mockApiClient.post.and.resolveTo({
        success: true,
        token: 'token_123',
        user: { id: 1, username: 'Admin', role: 'Admin' },
      });

      await service.login('Admin', 'admin123');

      spyOn(sessionStore, 'clear').and.callThrough();

      const result = service.logout();

      expect(result).toBe(true);
      expect(sessionStore.clear).toHaveBeenCalled();
      expect(service.isAuthenticated()).toBe(false);
    });
  });

  describe('isAuthenticated()', () => {
    it('should return false when there is no session', () => {
      expect(service.isAuthenticated()).toBe(false);
    });
  });
});