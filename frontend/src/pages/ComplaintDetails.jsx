import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import {
  deleteComplaint,
  getComplaintById,
  updateComplaint,
} from '../services/complaint.service';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Resolved'];

const formatDateTime = (dateValue) => {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('Pending');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await getComplaintById(id);
        setComplaint(response?.data || null);
        setSelectedStatus(response?.data?.status || 'Pending');
      } catch (err) {
        setError(err.message || 'Unable to fetch complaint details.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const handleUpdateStatus = async (statusOverride) => {
    const nextStatus = statusOverride || selectedStatus;
    setSaving(true);
    setError('');
    setSuccessMessage('');

    try {
      const response = await updateComplaint(id, { status: nextStatus });
      setComplaint(response?.data);
      setSelectedStatus(response?.data?.status || nextStatus);
      setSuccessMessage(`Status successfully updated to "${nextStatus}".`);
    } catch (err) {
      setError(err.message || 'Failed to update complaint status.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this complaint? This action cannot be undone.'
    );
    if (!confirmed) return;

    setDeleting(true);
    setError('');
    try {
      await deleteComplaint(id);
      navigate('/complaints', { replace: true });
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <section className="page-section narrow-section">
        <div className="card loading-state" aria-busy="true">
          <div className="spinner" />
          <p>Loading complaint details...</p>
        </div>
      </section>
    );
  }

  if (!complaint) {
    return (
      <section className="page-section narrow-section">
        <div className="card empty-state">
          <h3>Complaint not found</h3>
          <p>{error || 'The requested complaint record does not exist.'}</p>
          <Link to="/complaints" className="btn btn-primary">
            Back to All Complaints
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section narrow-section">
      <div className="breadcrumb-row">
        <Link to="/complaints" className="text-link">
          ← Back to All Complaints
        </Link>
      </div>

      <div className="page-header">
        <div>
          <span className="eyebrow">Complaint Details</span>
          <h1 className="page-title">{complaint.location}</h1>
          <p className="page-subtitle">
            Reference ID: <code>{complaint._id}</code>
          </p>
        </div>
        <StatusBadge status={complaint.status} />
      </div>

      {successMessage && (
        <div className="alert alert-success" role="status">
          <span>{successMessage}</span>
        </div>
      )}

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
        </div>
      )}

      <div className="details-layout">
        <div className="card details-card">
          <h2 className="section-title">Complaint Information</h2>
          <dl className="details-grid">
            <div className="detail-item">
              <dt>Student Name</dt>
              <dd>{complaint.studentName}</dd>
            </div>
            <div className="detail-item">
              <dt>Roll Number</dt>
              <dd>
                <span className="roll-pill">{complaint.rollNumber}</span>
              </dd>
            </div>
            <div className="detail-item">
              <dt>Email Address</dt>
              <dd>{complaint.email}</dd>
            </div>
            <div className="detail-item">
              <dt>Category</dt>
              <dd>
                <span className="category-chip">{complaint.category}</span>
              </dd>
            </div>
            <div className="detail-item">
              <dt>Facility Location</dt>
              <dd>{complaint.location}</dd>
            </div>
            <div className="detail-item">
              <dt>Current Status</dt>
              <dd>
                <StatusBadge status={complaint.status} />
              </dd>
            </div>
            <div className="detail-item">
              <dt>Submitted On</dt>
              <dd>{formatDateTime(complaint.createdAt)}</dd>
            </div>
            <div className="detail-item">
              <dt>Last Updated</dt>
              <dd>{formatDateTime(complaint.updatedAt)}</dd>
            </div>
          </dl>

          <div className="description-box">
            <h3>Issue Description</h3>
            <p>{complaint.description}</p>
          </div>
        </div>

        <aside className="card status-panel">
          <h2 className="section-title">Manage Status</h2>
          <p className="section-subtitle">
            Update this complaint as maintenance teams review and resolve the
            issue.
          </p>

          <div className="form-group">
            <label htmlFor="detailStatus" className="form-label">
              Select Status
            </label>
            <select
              id="detailStatus"
              className="form-control"
              value={selectedStatus}
              disabled={saving || deleting}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="btn btn-primary btn-block"
            disabled={saving || deleting || selectedStatus === complaint.status}
            onClick={() => handleUpdateStatus()}
          >
            {saving ? 'Updating...' : 'Save Status Update'}
          </button>

          <div className="quick-actions">
            <span className="quick-label">Quick Actions</span>
            <div className="quick-buttons">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                disabled={saving || deleting || complaint.status === 'In Progress'}
                onClick={() => handleUpdateStatus('In Progress')}
              >
                Mark In Progress
              </button>
              <button
                type="button"
                className="btn btn-success-outline btn-sm"
                disabled={saving || deleting || complaint.status === 'Resolved'}
                onClick={() => handleUpdateStatus('Resolved')}
              >
                Mark Resolved
              </button>
            </div>
          </div>

          <hr className="panel-divider" />

          <button
            type="button"
            className="btn btn-danger-outline btn-block"
            disabled={saving || deleting}
            onClick={handleDelete}
          >
            {deleting ? 'Deleting...' : 'Delete Complaint'}
          </button>
        </aside>
      </div>
    </section>
  );
}

export default ComplaintDetails;
