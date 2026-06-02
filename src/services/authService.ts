import { SessionUser } from '@/types';

/**
 * Authenticate a user with email and password.
 * @param email
 * @param password
 * @returns User data on success.
 */
export const login = async (email: string, password: string): Promise<SessionUser> => {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Error al iniciar sesión');
  }
  return data;
};

/**
 * Save user session to localStorage.
 * @param user - User data to persist.
 */
export const saveSession = (user: SessionUser): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('isLoggedIn', 'true');
  }
};

/**
 * Get the current session from localStorage.
 * @returns The user object or null.
 */
export const getSession = (): SessionUser | null => {
  if (typeof window !== 'undefined') {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
  return null;
};

/**
 * Clear the session from localStorage.
 */
export const logout = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
  }
};
