'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getSession, logout } from '@/services/authService';
import { getUsers, createUser, updateUser, deleteUser } from '@/services/userService';
import { User, SessionUser } from '@/types';
import UserCard from '@/components/UserCard';
import UserForm from '@/components/UserForm';
import ConfirmDialog from '@/components/ConfirmDialog';

export default function AdminUsersPage() {
  const router = useRouter();

  // Auth state
  const [currentUser, setCurrentUser] = useState<SessionUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  // Data state
  const [users, setUsers] = useState<User[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formLoading, setFormLoading] = useState(false);

  // Delete state
  const [deletingUser, setDeletingUser] = useState<User | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Feedback
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  // ─── Auth check ──────────────────────────────────
  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.push('/login');
      return;
    }
    if (session.role !== 'admin') {
      router.push('/dashboard');
      return;
    }
    setCurrentUser(session);
    setAuthChecked(true);
  }, [router]);

  // ─── Fetch users ─────────────────────────────────
  useEffect(() => {
    if (authChecked) {
      fetchUsers();
    }
  }, [authChecked]);

  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      showFeedback('error', 'Error al cargar los usuarios');
    } finally {
      setLoadingUsers(false);
    }
  };

  // ─── Feedback helper ─────────────────────────────
  const showFeedback = (type: 'success' | 'error', message: string) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback({ type: '', message: '' }), 4000);
  };

  // ─── CRUD Handlers ───────────────────────────────
  const handleCreate = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleSave = async (formData: User) => {
    setFormLoading(true);
    try {
      if (editingUser && editingUser._id) {
        // Update existing user
        await updateUser(editingUser._id, formData);
        showFeedback('success', `Usuario "${formData.nombre}" actualizado correctamente`);
      } else {
        // Create new user
        await createUser(formData);
        showFeedback('success', `Usuario "${formData.nombre}" creado correctamente. Se enviará un email de bienvenida.`);
      }
      setShowForm(false);
      setEditingUser(null);
      await fetchUsers();
    } catch (err: any) {
      showFeedback('error', err.message || 'Error al guardar el usuario');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteRequest = (user: User) => {
    setDeletingUser(user);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingUser || !deletingUser._id) return;
    setDeleteLoading(true);
    try {
      await deleteUser(deletingUser._id);
      showFeedback('success', `Usuario "${deletingUser.nombre}" eliminado correctamente`);
      setDeletingUser(null);
      await fetchUsers();
    } catch (err: any) {
      showFeedback('error', err.message || 'Error al eliminar el usuario');
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  // ─── Render ───────────────────────────────────────
  if (!authChecked) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p style={{ color: 'var(--text-muted)' }}>Verificando permisos...</p>
      </div>
    );
  }

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar__brand">
          <div className="navbar__brand-icon">🛡️</div>
          <span>Administración de Usuarios</span>
        </div>
        <div className="navbar__links">
          <button
            className="btn btn-secondary"
            onClick={() => router.push('/dashboard')}
            id="nav-dashboard"
          >
            📊 Dashboard
          </button>
          <button
            className="btn btn-danger"
            onClick={handleLogout}
            id="admin-logout-btn"
          >
            🚪 Cerrar Sesión
          </button>
        </div>
      </nav>

      <div className="page-container">
        {/* Header */}
        <div className="page-header">
          <div>
            <h1 className="page-title">Gestión de Usuarios</h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem', fontSize: '0.9375rem' }}>
              {users.length} usuario{users.length !== 1 ? 's' : ''} registrado{users.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            className="btn btn-primary"
            onClick={handleCreate}
            id="create-user-btn"
          >
            ➕ Crear Usuario
          </button>
        </div>

        {/* Feedback Alert */}
        {feedback.message && (
          <div
            className={`alert ${feedback.type === 'error' ? 'alert-error' : 'alert-success'}`}
            style={{ marginBottom: '1.25rem' }}
          >
            {feedback.type === 'error' ? '❌' : '✅'} {feedback.message}
          </div>
        )}

        {/* User Grid */}
        {loadingUsers ? (
          <div className="loading-container" style={{ minHeight: '40vh' }}>
            <div className="spinner"></div>
            <p style={{ color: 'var(--text-muted)' }}>Cargando usuarios...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">📭</div>
            <p className="empty-state__text">No hay usuarios registrados.</p>
            <p className="empty-state__subtext">¡Crea el primero!</p>
            <button
              className="btn btn-primary"
              onClick={handleCreate}
              style={{ marginTop: '1.25rem' }}
              id="create-first-user-btn"
            >
              ➕ Crear primer usuario
            </button>
          </div>
        ) : (
          <div className="grid-users">
            {users.map((u, index) => (
              <div key={u._id} style={{ animationDelay: `${index * 0.05}s` }}>
                <UserCard
                  nombre={u.nombre}
                  cc={u.cc}
                  email={u.email}
                  role={u.role}
                  onEdit={() => handleEdit(u)}
                  onDelete={() => handleDeleteRequest(u)}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      {showForm && (
        <UserForm
          user={editingUser}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingUser(null);
          }}
          loading={formLoading}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deletingUser && (
        <ConfirmDialog
          message={`¿Estás seguro de que deseas eliminar al usuario "${deletingUser.nombre}"? Esta acción no se puede deshacer.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeletingUser(null)}
          loading={deleteLoading}
        />
      )}
    </>
  );
}
