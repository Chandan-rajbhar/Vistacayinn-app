const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export function isLiveBackendConfigured() {
  return Boolean(API_BASE_URL);
}

export async function apiRequest(endpoint, options = {}) {
  if (!API_BASE_URL) {
    throw new Error('LIVE_BACKEND_NOT_CONFIGURED');
  }
  const token = localStorage.getItem('vci_auth_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(errBody.message || `Request failed (${response.status})`);
  }
  return response.json();
}
