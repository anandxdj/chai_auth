const BASE_URL = '/api';

/**
 * Helper to handle fetch responses
 */
async function handleResponse(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
}

/**
 * FreeAPI Authentication Service
 */
export const api = {
  /**
   * Register a new user
   * @param {Object} userData - { email, password, role, username }
   */
  async register(userData) {
    const response = await fetch(`${BASE_URL}/users/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
      credentials: 'include',
    });
    return handleResponse(response);
  },

  /**
   * Login user
   * @param {Object} credentials - { username, password }
   */
  async login(credentials) {
    const response = await fetch(`${BASE_URL}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
      credentials: 'include',
    });
    return handleResponse(response);
  },

  /**
   * Logout user
   */
  async logout() {
    const response = await fetch(`${BASE_URL}/users/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });
    return handleResponse(response);
  },

  /**
   * Get current user details
   */
  async getCurrentUser() {
    const response = await fetch(`${BASE_URL}/users/current-user`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });
    return handleResponse(response);
  },
};
