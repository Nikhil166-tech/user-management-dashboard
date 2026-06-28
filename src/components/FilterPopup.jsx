import React, { useState, useEffect } from 'react';
import { X, Filter, RotateCcw } from 'lucide-react';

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
 * Filter Popup Modal for advanced multi-field queries.
 * 
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {object} props.activeFilters
 * @param {function} props.onClose
 * @param {function} props.onApply
 * @param {function} props.onClear
 */
export default function FilterPopup({ isOpen, activeFilters, onClose, onApply, onClear }) {
  const [filters, setFilters] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: ''
  });

  useEffect(() => {
    if (isOpen) {
      setFilters({
        firstName: activeFilters.firstName || '',
        lastName: activeFilters.lastName || '',
        email: activeFilters.email || '',
        department: activeFilters.department || ''
      });
    }
  }, [isOpen, activeFilters]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onApply(filters);
  };

  const handleReset = () => {
    const resetFilters = { firstName: '', lastName: '', email: '', department: '' };
    setFilters(resetFilters);
    onClear();
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="filter-title">
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '400px' }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Filter size={18} className="brand-title" style={{ webkitTextFillColor: 'initial', color: 'var(--color-primary)' }} />
            <h2 id="filter-title" className="modal-title">Filter Users</h2>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close filters">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label htmlFor="filter-firstName" className="form-label">First Name</label>
              <input
                id="filter-firstName"
                name="firstName"
                type="text"
                className="form-input"
                value={filters.firstName}
                onChange={handleChange}
                placeholder="Filter by first name..."
              />
            </div>

            <div className="form-group">
              <label htmlFor="filter-lastName" className="form-label">Last Name</label>
              <input
                id="filter-lastName"
                name="lastName"
                type="text"
                className="form-input"
                value={filters.lastName}
                onChange={handleChange}
                placeholder="Filter by last name..."
              />
            </div>

            <div className="form-group">
              <label htmlFor="filter-email" className="form-label">Email</label>
              <input
                id="filter-email"
                name="email"
                type="text"
                className="form-input"
                value={filters.email}
                onChange={handleChange}
                placeholder="Filter by email address..."
              />
            </div>

            <div className="form-group">
              <label htmlFor="filter-department" className="form-label">Department</label>
              <select
                id="filter-department"
                name="department"
                className="form-input"
                value={filters.department}
                onChange={handleChange}
              >
                <option value="">All Departments</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleReset}
              style={{ gap: '0.375rem' }}
            >
              <RotateCcw size={16} />
              Reset All
            </button>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
              >
                Apply
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
