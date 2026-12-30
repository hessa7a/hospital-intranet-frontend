export function getUserFromToken() {
  const token = localStorage.getItem('token');
  const payload = parseToken(token);

  if (!payload) {
    removeToken();
  }

  return payload;
}

export function parseToken(token) {
  if (!token) return null;

  try {
    const payload = token.split('.')[1]
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const paddedPayload = payload.padEnd(
      Math.ceil(payload.length / 4) * 4,
      '='
    );

    const decoded = JSON.parse(atob(paddedPayload));

    if (!decoded.exp || decoded.exp * 1000 <= Date.now()) {
      return null;
    }

    return decoded;

  } catch {
    return null;
  }
}

export function removeToken() {
  localStorage.removeItem('token');
}

export function registerToken(token) {
  localStorage.setItem('token', token);
}