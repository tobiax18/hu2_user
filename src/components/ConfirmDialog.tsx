'use client';

interface ConfirmDialogProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading: boolean;
}

/**
 * ConfirmDialog — Modal confirmation dialog for destructive actions.
 */
export default function ConfirmDialog({ message, onConfirm, onCancel, loading }: ConfirmDialogProps) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-dialog">
          <div className="confirm-dialog__icon">⚠️</div>
          <h3 className="confirm-dialog__title">Confirmar eliminación</h3>
          <p className="confirm-dialog__message">{message}</p>
          <div className="modal-actions" style={{ justifyContent: 'center' }}>
            <button
              className="btn btn-secondary"
              onClick={onCancel}
              disabled={loading}
              id="cancel-delete-btn"
            >
              Cancelar
            </button>
            <button
              className="btn btn-danger"
              onClick={onConfirm}
              disabled={loading}
              id="confirm-delete-btn"
            >
              {loading ? '⏳ Eliminando...' : '🗑️ Eliminar'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
