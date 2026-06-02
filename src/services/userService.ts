import { User } from '@/types';

const API_BASE = '/api/users';

/**
 * Fetch all users from the API.
 * @returns Array of user objects.
 */
export const getUsers = async (): Promise<User[]> => {
  const res = await fetch(API_BASE);
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || 'Error al obtener usuarios');
  }
  return res.json();
};

/**
 * Create a new user.
 * @param userData - { nombre, cc, email, password, role }
 * @returns The created user.
 */
export const createUser = async (userData: User): Promise<User> => {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Error al crear usuario');
  }
  return data;
};

/**
 * Update an existing user by ID.
 * @param id - The user's MongoDB _id.
 * @param userData - Fields to update.
 * @returns The updated user.
 */
export const updateUser = async (id: string, userData: Partial<User>): Promise<User> => {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Error al actualizar usuario');
  }
  return data;
};

/**
 * Delete a user by ID.
 * @param id - The user's MongoDB _id.
 * @returns Deletion confirmation.
 */
export const deleteUser = async (id: string): Promise<{ message: string }> => {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Error al eliminar usuario');
  }
  return data;
};
