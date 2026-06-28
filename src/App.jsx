import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  Sun, 
  Moon, 
  RefreshCw, 
  AlertTriangle 
} from 'lucide-react';
import * as api from './services/api';
import { parseFullName, combineName } from './utils/helpers';
import UserTable from './components/UserTable';
import UserFormModal from './components/UserFormModal';
import FilterPopup from './components/FilterPopup';
import Toast from './components/Toast';
import ConfirmModal from './components/ConfirmModal';

export default function App() {
  // --- State Variables ---
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  
  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: ''
  });
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Sorting state
  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'asc' });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modals and notifications
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Delete confirmation modal state
  const [confirmTarget, setConfirmTarget] = useState(null); // user staged for deletion
  const [isDeleting, setIsDeleting] = useState(false);

  // --- Initial Data Load (JSONPlaceholder API / LocalStorage Cache) ---
  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        setError(null);
        
        const cachedUsers = localStorage.getItem('vihara_dashboard_users');
        if (cachedUsers) {
          setUsers(JSON.parse(cachedUsers));
          setIsLoading(false);
          return;
        }

        // Fetch users from API and map details to match local schema
        const apiUsers = await api.getUsers();
        const mappedUsers = apiUsers.map((user) => {
          const { firstName, lastName } = parseFullName(user.name);
          return {
            id: user.id,
            firstName,
            lastName,
            email: user.email,
            department: user.company?.name || 'Engineering' // Fallback department
          };
        });

        setUsers(mappedUsers);
        localStorage.setItem('vihara_dashboard_users', JSON.stringify(mappedUsers));
      } catch (err) {
        setError('Failed to fetch user list. Please check your connection and try again.');
        addToast(err.message || 'Error fetching user list', 'error');
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // --- Theme Toggle ---
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // --- Toast Manager Helpers ---
  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // --- CRUD Operation Handlers ---
  const handleAddClick = () => {
    setSelectedUser(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (user) => {
    setSelectedUser(user);
    setIsFormOpen(true);
  };

  // Open the styled confirm dialog — no window.confirm
  const handleDeleteClick = (user) => {
    setConfirmTarget(user);
  };

  // Executes after the user clicks "Yes, Delete" inside ConfirmModal
  const handleConfirmDelete = async () => {
    if (!confirmTarget) return;
    setIsDeleting(true);
    try {
      await api.deleteUser(confirmTarget.id);

      const updatedUsers = users.filter((u) => u.id !== confirmTarget.id);
      setUsers(updatedUsers);
      localStorage.setItem('vihara_dashboard_users', JSON.stringify(updatedUsers));

      // Handle edge case where deleted user was sole occupant of last page
      const maxPages = Math.ceil(updatedUsers.length / pageSize);
      if (currentPage > maxPages && maxPages > 0) {
        setCurrentPage(maxPages);
      }

      addToast(`${confirmTarget.firstName} ${confirmTarget.lastName} deleted successfully`, 'success');
      setConfirmTarget(null);
    } catch (err) {
      addToast(`Failed to delete user: ${err.message}`, 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    if (!isDeleting) setConfirmTarget(null);
  };

  const handleFormSubmit = async (formData) => {
    setIsSaving(true);
    try {
      if (selectedUser) {
        // Edit flow
        const payload = {
          name: combineName(formData.firstName, formData.lastName),
          email: formData.email,
          company: { name: formData.department }
        };
        await api.updateUser(selectedUser.id, payload);

        const updatedUsers = users.map((u) =>
          u.id === selectedUser.id ? { ...u, ...formData } : u
        );
        setUsers(updatedUsers);
        localStorage.setItem('vihara_dashboard_users', JSON.stringify(updatedUsers));
        addToast('User updated successfully', 'success');
      } else {
        // Add flow
        const payload = {
          name: combineName(formData.firstName, formData.lastName),
          email: formData.email,
          company: { name: formData.department }
        };
        const response = await api.createUser(payload);

        // Calculate next ID dynamically
        const nextId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
        const newUser = {
          id: response.id || nextId,
          ...formData
        };

        const updatedUsers = [newUser, ...users];
        setUsers(updatedUsers);
        localStorage.setItem('vihara_dashboard_users', JSON.stringify(updatedUsers));
        addToast('User created successfully', 'success');
        setCurrentPage(1); // Go to page 1 to see the newly created user
      }
      setIsFormOpen(false);
    } catch (err) {
      addToast(`Operation failed: ${err.message}`, 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // --- Filters, Searches, Sorting and Pagination Orchestration ---
  const handleSort = (key) => {
    setSortConfig((prev) => {
      let direction = 'asc';
      if (prev.key === key && prev.direction === 'asc') {
        direction = 'desc';
      }
      return { key, direction };
    });
  };

  const handleApplyFilters = (filters) => {
    setActiveFilters(filters);
    setIsFilterOpen(false);
    setCurrentPage(1); // Reset to page 1 on filter
  };

  const handleClearFilters = () => {
    setActiveFilters({
      firstName: '',
      lastName: '',
      email: '',
      department: ''
    });
    setIsFilterOpen(false);
    setCurrentPage(1);
  };

  const handleResetSearch = () => {
    setSearchQuery('');
    handleClearFilters();
  };

  // Memoized filter, search, sort, and slice pipeline
  const processedUsers = useMemo(() => {
    let result = [...users];

    // 1. General search query (firstName, lastName, email, department)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (u) =>
          u.firstName?.toLowerCase().includes(q) ||
          u.lastName?.toLowerCase().includes(q) ||
          u.email?.toLowerCase().includes(q) ||
          u.department?.toLowerCase().includes(q)
      );
    }

    // 2. Granular filters from filter modal
    if (activeFilters.firstName) {
      const q = activeFilters.firstName.toLowerCase();
      result = result.filter((u) => u.firstName?.toLowerCase().includes(q));
    }
    if (activeFilters.lastName) {
      const q = activeFilters.lastName.toLowerCase();
      result = result.filter((u) => u.lastName?.toLowerCase().includes(q));
    }
    if (activeFilters.email) {
      const q = activeFilters.email.toLowerCase();
      result = result.filter((u) => u.email?.toLowerCase().includes(q));
    }
    if (activeFilters.department) {
      const q = activeFilters.department.toLowerCase();
      result = result.filter((u) => u.department?.toLowerCase() === q);
    }

    // 3. Sorting logic
    if (sortConfig.key) {
      const { key, direction } = sortConfig;
      result.sort((a, b) => {
        let valA = a[key];
        let valB = b[key];

        // Format strings to lowercase for normalized alphabetical sort
        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();

        if (valA < valB) return direction === 'asc' ? -1 : 1;
        if (valA > valB) return direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [users, searchQuery, activeFilters, sortConfig]);

  // Pagination calculation
  const totalPages = Math.ceil(processedUsers.length / pageSize) || 1;
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return processedUsers.slice(startIndex, startIndex + pageSize);
  }, [processedUsers, currentPage, pageSize]);

  // Adjust page size limit
  const handleLimitChange = (e) => {
    setPageSize(Number(e.target.value));
    setCurrentPage(1); // Reset to first page when page size changes
  };

  const hasActiveFilters = 
    searchQuery !== '' || 
    Object.values(activeFilters).some((val) => val !== '');

  return (
    <div className="app-container">
      {/* Global Header Banner */}
      <header className="header glass-panel">
        <div className="brand-section">
          <div className="brand-logo" aria-hidden="true">V</div>
          <div>
            <h1 className="brand-title">NexVihara</h1>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>User Management Engine</p>
          </div>
        </div>
        <div className="header-actions">
          <button 
            className="btn btn-secondary btn-icon" 
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Toggle Theme`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button 
            className="btn btn-primary" 
            onClick={handleAddClick}
            aria-label="Add a new user"
          >
            <Plus size={18} /> Add User
          </button>
        </div>
      </header>

      {/* Main Panel */}
      <main className="glass-panel" style={{ padding: '0' }}>
        
        {/* Controls toolbar */}
        <section className="controls-bar">
          <div className="search-wrapper">
            <Search className="search-icon-left" size={16} />
            <input
              type="text"
              className="search-input"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by name, email, department..."
              aria-label="Search users"
            />
          </div>

          <div className="filter-actions">
            {hasActiveFilters && (
              <button 
                className="btn btn-secondary" 
                onClick={handleResetSearch} 
                style={{ fontSize: '0.8125rem', padding: '0.5rem 0.75rem' }}
              >
                Clear Search
              </button>
            )}
            
            <button 
              className="btn btn-secondary" 
              onClick={() => setIsFilterOpen(true)}
              style={{ gap: '0.5rem' }}
              aria-label="Open filter preferences popup"
            >
              <Filter size={16} />
              Filters
              {Object.values(activeFilters).some(v => v !== '') && (
                <span className="filter-badge">Active</span>
              )}
            </button>

            <label htmlFor="limit-select" className="sr-only">Items per page</label>
            <select
              id="limit-select"
              className="limit-select"
              value={pageSize}
              onChange={handleLimitChange}
              title="Select page size limit"
            >
              <option value={10}>10 per page</option>
              <option value={25}>25 per page</option>
              <option value={50}>50 per page</option>
              <option value={100}>100 per page</option>
            </select>
          </div>
        </section>

        {/* Global Error Banner */}
        {error && (
          <div className="state-panel" style={{ padding: '2rem 1.5rem', backgroundColor: 'var(--color-danger-bg)' }}>
            <AlertTriangle size={32} style={{ color: 'var(--color-danger)' }} />
            <h3 className="state-title" style={{ color: 'var(--color-danger)' }}>Connection Error</h3>
            <p className="state-desc" style={{ color: 'var(--color-danger)' }}>{error}</p>
            <button className="btn btn-primary" onClick={() => window.location.reload()} style={{ display: 'flex', gap: '0.5rem' }}>
              <RefreshCw size={16} /> Retry Connection
            </button>
          </div>
        )}

        {/* Main Users Table */}
        {!error && (
          <UserTable
            users={paginatedUsers}
            isLoading={isLoading}
            sortConfig={sortConfig}
            onSort={handleSort}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        )}

        {/* Pagination Section */}
        {!isLoading && !error && processedUsers.length > 0 && (
          <section className="pagination-container">
            <div>
              Showing {Math.min((currentPage - 1) * pageSize + 1, processedUsers.length)} to{' '}
              {Math.min(currentPage * pageSize, processedUsers.length)} of{' '}
              {processedUsers.length} entries
            </div>

            <div className="pagination-btn-group">
              <button
                className="pagination-btn"
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                aria-label="Go to previous page"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i + 1}
                  className={`pagination-btn ${currentPage === i + 1 ? 'active' : ''}`}
                  onClick={() => setCurrentPage(i + 1)}
                  aria-label={`Go to page ${i + 1}`}
                  aria-current={currentPage === i + 1 ? 'page' : undefined}
                >
                  {i + 1}
                </button>
              ))}
              <button
                className="pagination-btn"
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                disabled={currentPage === totalPages}
                aria-label="Go to next page"
              >
                Next
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Advanced Filter Modal */}
      <FilterPopup
        isOpen={isFilterOpen}
        activeFilters={activeFilters}
        onClose={() => setIsFilterOpen(false)}
        onApply={handleApplyFilters}
        onClear={handleClearFilters}
      />

      {/* Styled Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!confirmTarget}
        user={confirmTarget}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />

      {/* Add / Edit Form Modal */}
      <UserFormModal
        isOpen={isFormOpen}
        user={selectedUser}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        isSaving={isSaving}
      />

      {/* Floating Alerts Stack */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </div>
  );
}
