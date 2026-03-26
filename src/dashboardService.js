class DashboardService {
  constructor(apiClient, sessionStore) {
    this.apiClient = apiClient;
    this.sessionStore = sessionStore;
  }

  async getDashboardSummary() {
    const token = this.sessionStore.getToken();

    if (!token) {
      throw new Error('Chưa đăng nhập');
    }

    const data = await this.apiClient.get('/orangehrm/dashboard', {
      Authorization: `Bearer ${token}`,
    });

    return {
      welcomeText: `Welcome ${data.user.firstName} ${data.user.lastName}`,
      quickLaunch: data.quickLaunch || [],
    };
  }
}

module.exports = DashboardService;