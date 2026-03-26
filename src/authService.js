const {
  normalizeUsername,
  isValidOrangeHRMUsername,
  isValidOrangeHRMPassword,
} = require('./validators');

class AuthService {
  constructor(apiClient, sessionStore) {
    this.apiClient = apiClient;
    this.sessionStore = sessionStore;
  }

  async login(username, password) {
    const normalizedUsername = normalizeUsername(username);

    if (!isValidOrangeHRMUsername(normalizedUsername)) {
      throw new Error('Username không hợp lệ');
    }

    if (!isValidOrangeHRMPassword(password)) {
      throw new Error('Password không hợp lệ');
    }

    const response = await this.apiClient.post('/orangehrm/login', {
      username: normalizedUsername,
      password,
    });

    if (!response || response.success !== true || !response.token || !response.user) {
      throw new Error('Đăng nhập thất bại');
    }

    this.sessionStore.save({
      token: response.token,
      user: response.user,
    });

    return response.user;
  }

  logout() {
    this.sessionStore.clear();
    return true;
  }

  isAuthenticated() {
    return !!this.sessionStore.getToken();
  }
}

module.exports = AuthService;