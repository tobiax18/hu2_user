export interface User {
  _id?: string;
  nombre: string;
  cc: string;
  email: string;
  password?: string;
  role: 'user' | 'admin';
  createdAt?: string;
  updatedAt?: string;
}

export interface SessionUser {
  _id: string;
  nombre: string;
  cc: string;
  email: string;
  role: 'user' | 'admin';
}
