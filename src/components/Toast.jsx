import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

/**
 * Toast notifications.
 * 
 * @param {object} props
 * @param {string} props.message
 * @param {'success'|'error'} props.type
 * @param {function} props.onClose
 */
export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast toast-${type}`} role="alert">
      {type === 'success' ? (
        <CheckCircle size={18} aria-hidden="true" />
      ) : (
        <AlertCircle size={18} aria-hidden="true" />
      )}
      <span className="toast-message">{message}</span>
      <button 
        className="modal-close-btn" 
        onClick={onClose} 
        style={{ color: 'inherit', marginLeft: 'auto', display: 'flex', alignItems: 'center' }}
        aria-label="Close notification"
      >
        <X size={16} />
      </button>
    </div>
  );
}
