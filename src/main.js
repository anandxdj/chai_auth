import { api } from './api.js';
import './index.css';

// --- State Management ---
let state = {
  user: null,
  view: 'login', // 'login', 'register', 'profile'
  isLoading: false,
};

// --- Selectors ---
const viewContent = document.getElementById('view-content');
const loadingOverlay = document.getElementById('loading-overlay');
const notificationRoot = document.getElementById('notification-root');

// --- Utils ---
function setLoading(loading) {
  state.isLoading = loading;
  if (loading) {
    loadingOverlay.classList.remove('hidden');
  } else {
    loadingOverlay.classList.add('hidden');
  }
}

function notify(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  notificationRoot.appendChild(notification);

  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(20px)';
    setTimeout(() => notification.remove(), 300);
  }, 4000);
}

// --- View Rendering ---

function render() {
  const { view, user } = state;
  viewContent.innerHTML = '';

  if (view === 'login') {
    renderLogin();
  } else if (view === 'register') {
    renderRegister();
  } else if (view === 'profile') {
    renderProfile(user);
  }
}

function switchView(newView) {
  state.view = newView;
  render();
}

function renderLogin() {
  viewContent.innerHTML = `
    <h1>Welcome Back</h1>
    <p class="subtitle">Sign in to your account</p>
    <form id="login-form">
      <div class="form-group">
        <label for="username">Username</label>
        <input type="text" id="username" placeholder="Enter your username" required>
      </div>
      <div class="form-group">
        <label for="password">Password</label>
        <input type="password" id="password" placeholder="••••••••" required>
      </div>
      <button type="submit">Login</button>
    </form>
    <div class="auth-footer">
      Don't have an account? <a href="#" id="go-to-register">Register</a>
    </div>
  `;

  document.getElementById('login-form').addEventListener('submit', handleLogin);
  document.getElementById('go-to-register').addEventListener('click', (e) => {
    e.preventDefault();
    switchView('register');
  });
}

function renderRegister() {
  viewContent.innerHTML = `
    <h1>Create Account</h1>
    <p class="subtitle">Join our community today</p>
    <form id="register-form">
      <div class="form-group">
        <label for="reg-username">Username</label>
        <input type="text" id="reg-username" placeholder="johndoe" required>
      </div>
      <div class="form-group">
        <label for="reg-email">Email Address</label>
        <input type="email" id="reg-email" placeholder="john@example.com" required>
      </div>
      <div class="form-group">
        <label for="reg-password">Password</label>
        <input type="password" id="reg-password" placeholder="••••••••" required>
      </div>
      <div class="form-group">
        <label for="reg-role">Role</label>
        <select id="reg-role">
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
        </select>
      </div>
      <button type="submit">Register</button>
    </form>
    <div class="auth-footer">
      Already have an account? <a href="#" id="go-to-login">Login</a>
    </div>
  `;

  document.getElementById('register-form').addEventListener('submit', handleRegister);
  document.getElementById('go-to-login').addEventListener('click', (e) => {
    e.preventDefault();
    switchView('login');
  });
}

function renderProfile(user) {
  if (!user) {
    switchView('login');
    return;
  }

  const initials = user.username ? user.username.substring(0, 2).toUpperCase() : '??';

  viewContent.innerHTML = `
    <div class="profile-card">
      <div class="avatar-placeholder">${initials}</div>
      <h1>Hello, ${user.username}!</h1>
      <p class="subtitle">Account Details</p>
      
      <div class="user-info">
        <div class="info-item">
          <span class="info-label">Email</span>
          <span class="info-value">${user.email}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Username</span>
          <span class="info-value">${user.username}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Role</span>
          <span class="info-value">${user.role}</span>
        </div>
      </div>

      <button id="logout-btn" class="secondary">Logout</button>
    </div>
  `;

  document.getElementById('logout-btn').addEventListener('click', handleLogout);
}

// --- Handlers ---

async function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  setLoading(true);
  try {
    const response = await api.login({ username, password });
    state.user = response.data.user;
    notify('Login successful!', 'success');
    switchView('profile');
  } catch (error) {
    notify(error.message, 'error');
  } finally {
    setLoading(false);
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const username = document.getElementById('reg-username').value;
  const email = document.getElementById('reg-email').value;
  const password = document.getElementById('reg-password').value;
  const role = document.getElementById('reg-role').value;

  setLoading(true);
  try {
    await api.register({ username, email, password, role });
    notify('Registration successful! Please login.', 'success');
    switchView('login');
  } catch (error) {
    notify(error.message, 'error');
  } finally {
    setLoading(false);
  }
}

async function handleLogout() {
  setLoading(true);
  try {
    await api.logout();
    state.user = null;
    notify('Logged out successfully', 'success');
    switchView('login');
  } catch (error) {
    notify(error.message, 'error');
  } finally {
    setLoading(false);
  }
}

// --- Initialization ---

async function init() {
  setLoading(true);
  try {
    const response = await api.getCurrentUser();
    if (response.data) {
      state.user = response.data;
      state.view = 'profile';
    }
  } catch (error) {
    // Not logged in, stay on login view
    state.view = 'login';
  } finally {
    setLoading(false);
    render();
  }
}

init();
