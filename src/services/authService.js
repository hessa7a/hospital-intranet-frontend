import { registerToken, removeToken } from '../lib/helpers/jwt-helpers';
import { currentUser } from './userService';

const BASE_URL = import.meta.env.VITE_BACK_END_SERVER_URL;

const signIn = async (formData) => {
  const res = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(
      typeof data.detail === 'string'
        ? data.detail
        : 'Login failed'
    );
  }

  if (!data.token) {
    throw new Error('Invalid response from server');
  }

  registerToken(data.token);

  try {
    return await currentUser();
  } catch (err) {
    removeToken();
    throw err;
  }
};

export { signIn };