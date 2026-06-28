import React from 'react';
import { Edit3, Trash2, ArrowUpDown, ChevronUp, ChevronDown, UserMinus } from 'lucide-react';

/**
 * User Table component. Handles desktop layout and responsive mobile layout.
 * 
 * @param {object} props
 * @param {Array} props.users
 * @param {boolean} props.isLoading
 * @param {object} props.sortConfig
 * @param {function} props.onSort
 * @param {function} props.onEdit
 * @param {function} props.onDelete
 */
export default function UserTable({ 
  users, 
  isLoading, 
  sortConfig, 
  onSort, 
  onEdit, 
  onDelete 
}) {

  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <ArrowUpDown size={14} style={{ opacity: 0.5 }} />;
    }
    return sortConfig.direction === 'asc' ? (
      <ChevronUp size={14} className="sort-icon-active" />
    ) : (
      <ChevronDown size={14} className="sort-icon-active" />
    );
  };

  if (isLoading) {
    return (
      <div className="table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5].map((index) => (
              <tr key={index}>
                <td><div className="skeleton skeleton-text" style={{ width: '30px' }} /></td>
                <td><div className="skeleton skeleton-text" style={{ width: '100px' }} /></td>
                <td><div className="skeleton skeleton-text" style={{ width: '100px' }} /></td>
                <td><div className="skeleton skeleton-text" style={{ width: '180px' }} /></td>
                <td><div className="skeleton skeleton-text" style={{ width: '120px' }} /></td>
                <td><div className="skeleton skeleton-text" style={{ width: '80px' }} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="state-panel">
        <UserMinus size={48} style={{ color: 'var(--text-tertiary)' }} />
        <h3 className="state-title">No Users Found</h3>
        <p className="state-desc">
          No users match the search terms or filters. Try adjusting your query or filter configurations.
        </p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="users-table">
        <thead>
          <tr>
            <th onClick={() => onSort('id')} scope="col">
              <div className="th-content">
                ID {renderSortIcon('id')}
              </div>
            </th>
            <th onClick={() => onSort('firstName')} scope="col">
              <div className="th-content">
                First Name {renderSortIcon('firstName')}
              </div>
            </th>
            <th onClick={() => onSort('lastName')} scope="col">
              <div className="th-content">
                Last Name {renderSortIcon('lastName')}
              </div>
            </th>
            <th onClick={() => onSort('email')} scope="col">
              <div className="th-content">
                Email {renderSortIcon('email')}
              </div>
            </th>
            <th onClick={() => onSort('department')} scope="col">
              <div className="th-content">
                Department {renderSortIcon('department')}
              </div>
            </th>
            <th scope="col">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td data-label="ID">
                <span className="user-id-badge">{user.id}</span>
              </td>
              <td data-label="First Name" className="user-name-cell">
                {user.firstName}
              </td>
              <td data-label="Last Name" className="user-name-cell">
                {user.lastName}
              </td>
              <td data-label="Email">
                {user.email}
              </td>
              <td data-label="Department">
                <span className="user-dept-tag">{user.department || 'N/A'}</span>
              </td>
              <td data-label="Actions" className="actions-cell">
                <button
                  className="btn btn-secondary btn-icon"
                  onClick={() => onEdit(user)}
                  aria-label={`Edit ${user.firstName} ${user.lastName}`}
                  title="Edit User"
                >
                  <Edit3 size={16} />
                </button>
                <button
                  className="btn btn-danger btn-icon"
                  onClick={() => onDelete(user)}
                  aria-label={`Delete ${user.firstName} ${user.lastName}`}
                  title="Delete User"
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
