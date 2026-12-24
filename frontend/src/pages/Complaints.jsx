import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ComplaintList from '../components/ComplaintList';
import {
  deleteComplaint,
  getComplaints,
  updateComplaint,
} from '../services/complaint.service';

const CATEGORIES = [
  'All',
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

const STATUSES = ['All', 'Pending', 'In Progress', 'Resolved'];

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getComplaints({
        rollNumber: searchTerm,
        category: categoryFilter,
        status: statusFilter,
      });
      setComplaints(response?.data || []);
    } catch (err) {
      setError(
        err.message || 'Failed to load complaints. Please check backend connectivity.'
      );
    } finally {
      setLoading(false);
    }
  }, [searchTerm, categoryFilter, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchComplaints();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchComplaints]);

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    setError('');
    setFeedback('');
    try {
      const response = await updateComplaint(id, { status: newStatus });
      const updated = response?.data;
      setComplaints((prev) => {
        const mapped = prev.map((item) => (item._id === id ? updated : item));
        if (statusFilter !== 'All') {
          return mapped.filter((item) => item.status === statusFilter);
        }
        return mapped;
      });
      setFeedback(`Complaint status updated to "${newStatus}".`);
    } catch (err) {
      setError(err.message || 'Failed to update complaint status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to permanently delete this complaint?'
    );
    if (!confirmed) return;

    setDeletingId(id);
    setError('');
    setFeedback('');
    try {
      await deleteComplaint(id);
      setComplaints((prev) => prev.filter((item) => item._id !== id));
      setFeedback('Complaint deleted successfully.');
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setCategoryFilter('All');
    setStatusFilter('All');
    setFeedback('');
  };

  const hasActiveFilters =
    searchTerm.trim() !== '' ||
    categoryFilter !== 'All' ||
    statusFilter !== 'All';

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <span className="eyebrow">Module 2</span>
          <h1 className="page-title">All Complaints</h1>
          <p className="page-subtitle">
            Search by roll number, filter by category or status, and manage
            resolution workflows.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/submit" className="btn btn-primary">
            + Submit Complaint
          </Link>
        </div>
      </div>

      <div className="card filter-card">
        <div className="filter-grid">
          <div className="form-group">
            <label htmlFor="rollSearch" className="form-label">
              Search by Roll Number
            </label>
            <input
              id="rollSearch"
              type="text"
              className="form-control"
              placeholder="e.g., 22CSE045"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="categoryFilter" className="form-label">
              Category
            </label>
            <select
              id="categoryFilter"
              className="form-control"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category === 'All' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="statusFilter" className="form-label">
              Status
            </label>
            <select
              id="statusFilter"
              className="form-control"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status === 'All' ? 'All Statuses' : status}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleClearFilters}
              disabled={!hasActiveFilters}
            >
              Reset
            </button>
          </div>
        </div>

        <div className="filter-summary">
          <span>
            Showing <strong>{complaints.length}</strong>{' '}
            {complaints.length === 1 ? 'complaint' : 'complaints'}
          </span>
        </div>
      </div>

      {feedback && (
        <div className="alert alert-success" role="status">
          <span>{feedback}</span>
          <button
            type="button"
            className="alert-close"
            onClick={() => setFeedback('')}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      )}

      {error && (
        <div className="alert alert-error" role="alert">
          <div>
            <strong>Error:</strong> {error}
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={fetchComplaints}
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="card loading-state" aria-busy="true">
          <div className="spinner" />
          <p>Loading complaints...</p>
        </div>
      ) : (
        <ComplaintList
          complaints={complaints}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
          updatingId={updatingId}
          deletingId={deletingId}
        />
      )}
    </section>
  );
}

export default Complaints;
