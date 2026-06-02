'use client';

interface UserCardProps {
  nombre: string;
  cc: string;
  email: string;
  role: 'admin' | 'user';
  onEdit: () => void;
  onDelete: () => void;
}

/**
 * UserCard — Reusable component that renders a single user.
 * Background color changes based on the user's role.
 */
export default function UserCard({ nombre, cc, email, role, onEdit, onDelete }: UserCardProps) {
  const roleClass = role === 'admin' ? 'user-card--admin' : 'user-card--user';
  const initials = nombre
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className={`glass-card user-card ${roleClass} card-animated`}>
      <div className="user-card__header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="user-card__avatar">{initials || '👤'}</div>
          <div>
            <div className="user-card__name">{nombre}</div>
            <span className="user-card__badge">
              {role === 'admin' ? '🛡️' : '👤'} {role}
            </span>
          </div>
        </div>
      </div>

      <div className="user-card__info">
        <div className="user-card__field">
          <span className="user-card__field-icon">🪪</span>
          <span>CC: {cc}</span>
        </div>
        <div className="user-card__field">
          <span className="user-card__field-icon">📧</span>
          <span>{email}</span>
        </div>
      </div>

      <div className="user-card__actions">
        <button
          className="btn btn-secondary btn-icon"
          onClick={onEdit}
          title="Editar usuario"
          id={`edit-user-${cc}`}
        >
          ✏️
        </button>
        <button
          className="btn btn-danger btn-icon"
          onClick={onDelete}
          title="Eliminar usuario"
          id={`delete-user-${cc}`}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
