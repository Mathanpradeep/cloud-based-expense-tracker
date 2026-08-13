const AUTH_USER_KEY = 'cloud_expense_user_data';
const AUTH_TOKEN_KEY = 'cloud_expense_auth_token';

export const authService = {
  getCurrentUser() {
    const raw = localStorage.getItem(AUTH_USER_KEY);
    if (!raw) {
      const defaultUser = {
        name: 'Alex Rivera',
        email: 'alex.rivera@university.edu',
        role: 'Computer Science Student',
        college: 'School of Cloud Computing',
        avatarInitial: 'A'
      };
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(defaultUser));
      return defaultUser;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      return { name: 'Alex Rivera', email: 'alex.rivera@university.edu', avatarInitial: 'A' };
    }
  },

  async login(email, password) {
    await new Promise((res) => setTimeout(res, 200));
    if (!email || !password) {
      throw new Error('Please provide email and password');
    }
    const user = {
      name: email.split('@')[0] || 'User',
      email: email,
      role: 'Student Account',
      college: 'Cloud Computing Department',
      avatarInitial: (email.charAt(0) || 'U').toUpperCase()
    };
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    localStorage.setItem(AUTH_TOKEN_KEY, 'jwt_token_cloud_2026');
    return user;
  },

  async register(name, email, password) {
    await new Promise((res) => setTimeout(res, 200));
    if (!name || !email || !password) {
      throw new Error('Please fill out all registration fields');
    }
    const user = {
      name: name,
      email: email,
      role: 'Student Account',
      college: 'Cloud Computing Department',
      avatarInitial: name.charAt(0).toUpperCase()
    };
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    localStorage.setItem(AUTH_TOKEN_KEY, 'jwt_token_cloud_2026');
    return user;
  },

  logout() {
    localStorage.removeItem(AUTH_USER_KEY);
    localStorage.removeItem(AUTH_TOKEN_KEY);
  }
};
