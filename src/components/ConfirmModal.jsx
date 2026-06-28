import React from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';

/**
 * Styled in-app delete confirmation dialog.
 * Replaces the browser's native window.confirm() with a premium modal UX.
 *
 * @param {object}   props
 * @param {boolean}  props.isOpen      - Whether the modal is visible
 * @param {object}   props.user        - The user object targeted for deletion
 * @param {boolean}  props.isDeleting  - True while the DELETE API call is in-flight
 * @param {function} props.onConfirm   - Callback when the user clicks "Delete"
 * @param {function} props.onCancel    - Callback when the user cancels / closes
 */
export default function ConfirmModal({ isOpen, user, isDeleting, onConfirm, onCancel }) {
  if (!isOpen || !user) return null;

  const fullName = `${user.firstName} ${user.lastName}`;

  const handleOverlayClick = () => {
    if (!isDeleting) onCancel();
  };

  return (
    <div
      className="modal-overlay"
      onClick={handleOverlayClick}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
      aria-describedby="confirm-desc"
    >
      <div
        className="modal-content confirm-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Warning Icon */}
        <div className="confirm-icon-wrapper">
          <div className="confirm-icon-ring">
            <AlertTriangle size={32} className="confirm-icon" />
          </div>
        </div>

        {/* Text Content */}
        <div className="confirm-body">
          <h2 id="confirm-title" className="confirm-title">
            Delete User
          </h2>
          <p id="confirm-desc" className="confirm-desc">
            Are you sure you want to permanently delete{' '}
            <strong>{fullName}</strong>? This action cannot be undone.
          </p>

          {/* User preview chip */}
          <div className="confirm-user-chip">
            <span className="user-id-badge" aria-hidden="true">
              #{user.id}
            </span>
            <span className="confirm-chip-name">{fullName}</span>
            <span className="user-dept-tag">{user.department || 'N/A'}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="confirm-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isDeleting}
            aria-label="Cancel deletion"
          >
            Cancel
          </button>
          <button
            type="button"
            id="confirm-delete-btn"
            className="btn btn-danger-solid"
            onClick={onConfirm}
            disabled={isDeleting}
            aria-label={`Confirm deletion of ${fullName}`}
          >
            <Trash2 size={16} />
            {isDeleting ? 'Deleting…' : 'Yes, Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
