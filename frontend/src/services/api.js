const API_ROOT = '/api';

export function getToken() { return localStorage.getItem('placemate_access'); }
export function getRefreshToken() { return localStorage.getItem('placemate_refresh'); }
export function saveSession({ accessToken, refreshToken, user }) {
  if (accessToken) localStorage.setItem('placemate_access', accessToken);
  if (refreshToken) localStorage.setItem('placemate_refresh', refreshToken);
  if (user) localStorage.setItem('placemate_user', JSON.stringify(user));
}
export function clearSession() {
  localStorage.removeItem('placemate_access');
  localStorage.removeItem('placemate_refresh');
  localStorage.removeItem('placemate_user');
}
export function storedUser() {
  try { return JSON.parse(localStorage.getItem('placemate_user') || 'null'); } catch { return null; }
}

async function rawRequest(path, options = {}, token = getToken()) {
  const response = await fetch(`${API_ROOT}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(options.headers || {}) },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || 'Something went wrong.');
    error.status = response.status;
    throw error;
  }
  return data;
}

export async function api(path, options = {}, retry = true) {
  try {
    return await rawRequest(path, options);
  } catch (error) {
    if (error.status === 401 && retry && getRefreshToken() && !path.includes('/auth/refresh')) {
      try {
        const result = await rawRequest('/auth/refresh', { method: 'POST', body: JSON.stringify({ refreshToken: getRefreshToken() }) }, null);
        saveSession(result);
        return await rawRequest(path, options, result.accessToken);
      } catch (refreshError) {
        clearSession();
        throw refreshError;
      }
    }
    throw error;
  }
}

export const post = (path, body) => api(path, { method: 'POST', body: JSON.stringify(body) });
export const put = (path, body) => api(path, { method: 'PUT', body: JSON.stringify(body) });
export const patch = (path, body) => api(path, { method: 'PATCH', body: JSON.stringify(body) });
export const del = (path) => api(path, { method: 'DELETE' });
