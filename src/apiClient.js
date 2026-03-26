class ApiClient {
  async post(endpoint, body) {
    throw new Error(`ApiClient.post chưa được cài đặt cho endpoint ${endpoint}`);
  }

  async get(endpoint, headers = {}) {
    throw new Error(`ApiClient.get chưa được cài đặt cho endpoint ${endpoint}`);
  }
}

module.exports = ApiClient;