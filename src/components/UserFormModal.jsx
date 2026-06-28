import React, { useState, useEffect } from 'react';
import { X, AlertCircle } from 'lucide-react';
import { validateUserForm } from '../utils/helpers';

const DEPARTMENTS = [
  'Engineering',
  'Product Management',
  'Marketing',
  'Sales',
  'Human Resources',
  'Customer Support',
  'Finance',
  'Design'
];

/**
 * Modal dialog displaying user form for Create/Update.
 * 
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {object|null} props.user
 * @param {function} props.onClose
 * @param {function} props.onSubmit
 * @param {boolean} props.isSaving
 */
export default function UserFormModal({ isOpen, user, onClose, onSubmit, isSaving }) {
  const [values, setValues] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: ''
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (isOpen) {
      if (user) {
        setValues({
          firstName: user.firstName || '',
          lastName: user.lastName || '',
          email: user.email || '',
          department: user.department || ''
        });
      } else {
        setValues({
          firstName: '',
          lastName: '',
          email: '',
          department: ''
        });
      }
      setErrors({});
      setTouched({});
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newValues = { ...values, [name]: value };
    setValues(newValues);

    // If validated before, re-validate on change to clear errors dynamically
    if (touched[name]) {
      const valErrors = validateUserForm(newValues);
      setErrors((prev) => ({
        ...prev,
        [name]: valErrors[name] || ''
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const valErrors = validateUserForm(values);
    setErrors((prev) => ({
      ...prev,
      [name]: valErrors[name] || ''
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Mark all fields as touched
    const allTouched = {
      firstName: true,
      lastName: true,
      email: true,
      department: true
    };
    setTouched(allTouched);

    const valErrors = validateUserForm(values);
    if (Object.keys(valErrors).length > 0) {
      setErrors(valErrors);
      return;
    }

    try {
      await onSubmit(values);
    } catch (err) {
      // Errors handled by parent component (like showing toast)
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">
            {user ? 'Edit User Details' : 'Add New User'}
          </h2>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="modal-body">
            <div className="form-group">
              <label htmlFor="firstName" className="form-label">First Name</label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                className={`form-input ${errors.firstName && touched.firstName ? 'input-error' : ''}`}
                value={values.firstName}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="e.g. John"
                disabled={isSaving}
                required
              />
              {errors.firstName && touched.firstName && (
                <div className="form-error" role="alert">
                  <AlertCircle size={14} />
                  <span>{errors.firstName}</span>
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="lastName" className="form-label">Last Name</label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                className={`form-input ${errors.lastName && touched.lastName ? 'input-error' : ''}`}
                value={values.lastName}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="e.g. Doe"
                disabled={isSaving}
                required
              />
              {errors.lastName && touched.lastName && (
                <div className="form-error" role="alert">
                  <AlertCircle size={14} />
                  <span>{errors.lastName}</span>
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                className={`form-input ${errors.email && touched.email ? 'input-error' : ''}`}
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="e.g. john.doe@example.com"
                disabled={isSaving}
                required
              />
              {errors.email && touched.email && (
                <div className="form-error" role="alert">
                  <AlertCircle size={14} />
                  <span>{errors.email}</span>
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="department" className="form-label">Department</label>
              <select
                id="department"
                name="department"
                className={`form-input ${errors.department && touched.department ? 'input-error' : ''}`}
                value={values.department}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSaving}
                required
              >
                <option value="">Select Department</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
              {errors.department && touched.department && (
                <div className="form-error" role="alert">
                  <AlertCircle size={14} />
                  <span>{errors.department}</span>
                </div>
              )}
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : user ? 'Save Changes' : 'Add User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
