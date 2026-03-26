class SessionStore {
  constructor() {
    this.session = null;
  }

  save(session) {
    this.session = session;
    return this.session;
  }

  getSession() {
    return this.session;
  }

  getToken() {
    return this.session?.token || null;
  }

  clear() {
    this.session = null;
  }
}

module.exports = SessionStore;