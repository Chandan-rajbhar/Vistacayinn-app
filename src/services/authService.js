import { apiRequest, isLiveBackendConfigured } from './api';

const USER_KEY = 'vci_user';
const TOKEN_KEY = 'vci_auth_token';

export async function loginUser({ email, password, rememberMe }) {
  if (isLiveBackendConfigured()) {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, rememberMe }),
    });
    if (data.token) localStorage.setItem(TOKEN_KEY, data.token);
    return data.user;
  }

  // Development auth layer
  await new Promise((r) => setTimeout(r, 350));
  const storedUsers = JSON.parse(localStorage.getItem('vci_registered_users') || '[]');
  const existing = storedUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
  const user = existing
    ? { id: existing.id, fullName: existing.fullName, email: existing.email, phone: existing.phone, avatar: existing.avatar || null }
    : {
        id: 'guest-' + Date.now(),
        fullName: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        email,
        phone: '+1 (407) 555-0199',
        avatar: null,
      };
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
}

export async function signupUser({ fullName, email, phone, password }) {
  if (isLiveBackendConfigured()) {
    const data = await apiRequest('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ fullName, email, phone, password }),
    });
    if (data.token) localStorage.setItem(TOKEN_KEY, data.token);
    return data.user;
  }

  await new Promise((r) => setTimeout(r, 350));
  const user = {
    id: 'guest-' + Date.now(),
    fullName,
    email,
    phone,
    avatar: null,
  };
  const storedUsers = JSON.parse(localStorage.getItem('vci_registered_users') || '[]');
  storedUsers.push(user);
  localStorage.setItem('vci_registered_users', JSON.stringify(storedUsers));
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
}

export async function updateUserProfile(updates) {
  if (isLiveBackendConfigured()) {
    return apiRequest('/auth/profile', {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  }
  const current = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
  const next = { ...(current || {}), ...updates };
  localStorage.setItem(USER_KEY, JSON.stringify(next));
  return next;
}

export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || 'null');
  } catch {
    return null;
  }
}

export function logoutUser() {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(TOKEN_KEY);
}
