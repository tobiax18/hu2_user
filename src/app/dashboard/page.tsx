'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getSession, logout } from '@/services/authService';
import { getUsers } from '@/services/userService';
import { SessionUser } from '@/types';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [stats, setStats] = useState({ total: 0, admins: 0, users: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.push('/login');
      return;
    }
    setUser(session);

    // Fetch stats
    const fetchStats = async () => {
      try {
        const allUsers = await getUsers();
        setStats({
          total: allUsers.length,
          admins: allUsers.filter((u) => u.role === 'admin').length,
          users: allUsers.filter((u) => u.role === 'user').length,
        });
      } catch {
        // Stats are non-critical — fail silently
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [router]);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (loading || !user) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p style={{ color: 'var(--text-muted)' }}>Cargando dashboard...</p>
      </div>
    );
  }

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar__brand">
          <div className="navbar__brand-icon">📊</div>
          <span>Dashboard</span>
        </div>
        <div className="navbar__links">
          {user.role === 'admin' && (
            <button
              className="btn btn-secondary"
              onClick={() => router.push('/admin/users')}
              id="nav-admin-users"
            >
              🛡️ Administrar Usuarios
            </button>
          )}
          <button
            className="btn btn-danger"
            onClick={handleLogout}
            id="logout-btn"
          >
            🚪 Cerrar Sesión
          </button>
        </div>
      </nav>

      <div className="page-container">
        {/* Welcome Card */}
        <div className="dashboard-welcome">
          <h1 className="dashboard-welcome__greeting">
            ¡Hola, {user.nombre}! 👋
          </h1>
          <p className="dashboard-welcome__email">{user.email}</p>
          <div style={{ marginTop: '0.75rem' }}>
            <span
              className="user-card__badge"
              style={{
                background:
                  user.role === 'admin'
                    ? 'var(--role-admin-badge)'
                    : 'var(--role-user-badge)',
              }}
            >
              {user.role === 'admin' ? '🛡️' : '👤'} {user.role}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="dashboard-stats">
          <div className="stat-card card-animated" style={{ animationDelay: '0.1s' }}>
            <div className="stat-card__icon">👥</div>
            <div className="stat-card__value">{stats.total}</div>
            <div className="stat-card__label">Total Usuarios</div>
          </div>
          <div className="stat-card card-animated" style={{ animationDelay: '0.2s' }}>
            <div className="stat-card__icon">🛡️</div>
            <div className="stat-card__value">{stats.admins}</div>
            <div className="stat-card__label">Administradores</div>
          </div>
          <div className="stat-card card-animated" style={{ animationDelay: '0.3s' }}>
            <div className="stat-card__icon">👤</div>
            <div className="stat-card__value">{stats.users}</div>
            <div className="stat-card__label">Usuarios</div>
          </div>
        </div>

        {/* Quick Actions */}
        {user.role === 'admin' && (
          <div className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
            <h3 style={{ marginBottom: '0.75rem' }}>⚡ Acciones Rápidas</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem', fontSize: '0.9375rem' }}>
              Como administrador, puedes gestionar todos los usuarios de la plataforma.
            </p>
            <button
              className="btn btn-primary"
              onClick={() => router.push('/admin/users')}
              id="quick-action-admin"
            >
              🛡️ Ir a Administración de Usuarios
            </button>
          </div>
        )}
      </div>
    </>
  );
}
