'use client';

import React, { useState, useEffect } from 'react';
import { User } from '@/types';

interface UserFormProps {
  user: User | null;
  onSave: (formData: User) => void;
  onCancel: () => void;
  loading: boolean;
}

/**
 * UserForm — Modal form for creating or editing a user.
 */
export default function UserForm({ user, onSave, onCancel, loading }: UserFormProps) {
  const [formData, setFormData] = useState<User>({
    nombre: '',
    cc: '',
    email: '',
    password: '',
    role: 'user',
  });
  const [error, setError] = useState<string>('');

  const isEditing = !!user;

  useEffect(() => {
    if (user) {
      setFormData({
        nombre: user.nombre || '',
        cc: user.cc || '',
        email: user.email || '',
        password: '', // Don't pre-fill password on edit
        role: user.role || 'user',
      });
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validate required fields
    if (!formData.nombre || !formData.cc || !formData.email) {
      setError('Nombre, cédula y email son obligatorios');
      return;
    }

    if (!isEditing && !formData.password) {
      setError('La contraseña es obligatoria para nuevos usuarios');
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Por favor ingresa un email válido');
      return;
    }

    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">
          {isEditing ? '✏️ Editar Usuario' : '➕ Crear Usuario'}
        </h2>

        {error && (
          <div className="alert alert-error" style={{ marginBottom: '1rem' }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="nombre">Nombre completo</label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              className="form-input"
              placeholder="Ej: Juan Pérez"
              value={formData.nombre}
              onChange={handleChange}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="cc">Cédula</label>
            <input
              id="cc"
              name="cc"
              type="text"
              className="form-input"
              placeholder="Ej: 1234567890"
              value={formData.cc}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-input"
              placeholder="Ej: juan@email.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Contraseña {isEditing && '(dejar en blanco para no cambiar)'}
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-input"
              placeholder={isEditing ? '••••••••' : 'Ingresa una contraseña'}
              value={formData.password || ''}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="role">Rol</label>
            <select
              id="role"
              name="role"
              className="form-select"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="user">👤 Usuario</option>
              <option value="admin">🛡️ Administrador</option>
            </select>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              id="save-user-btn"
            >
              {loading ? '⏳ Guardando...' : isEditing ? '💾 Actualizar' : '✅ Crear'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
