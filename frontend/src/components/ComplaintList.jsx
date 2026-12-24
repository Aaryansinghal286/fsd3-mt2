import React from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Resolved'];

const formatDate = (dateValue) => {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

function ComplaintList({
  complaints,
  onStatusChange,
  onDelete,
  updatingId,
  deletingId,
}) {
  if (!complaints || complaints.length === 0) {
    return (
      <div className="card empty-state">
        <div className="empty-icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 5H7C5.895 5 5 5.895 5 7V19C5 20.105 5.895 21 7 21H17C18.105 21 19 20.105 19 19V7C19 5.895 18.105 5 17 5H15"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <rect
              x="9"
              y="3"
              width="6"
              height="4"
              rx="1"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M9 12H15M9 16H13"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <h3>No complaints found</h3>
        <p>
          Try adjusting your search or filter criteria, or submit a new facility
          complaint.
        </p>
        <Link to="/submit" className="btn btn-primary">
          Submit New Complaint
        </Link>
      </div>
    );
  }

  return (
    <div className="card table-card">
      <div className="table-responsive">
        <table className="complaints-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Roll No.</th>
              <th>Category</th>
              <th>Location</th>
              <th>Status</th>
              <th>Submitted</th>
              <th>Update Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((complaint) => {
              const isBusy =
                updatingId === complaint._id || deletingId === complaint._id;

              return (
                <tr key={complaint._id}>
                  <td>
                    <div className="cell-primary">{complaint.studentName}</div>
                    <div className="cell-secondary">{complaint.email}</div>
                  </td>
                  <td>
                    <span className="roll-pill">{complaint.rollNumber}</span>
                  </td>
                  <td>
                    <span className="category-chip">{complaint.category}</span>
                  </td>
                  <td className="location-cell">{complaint.location}</td>
                  <td>
                    <StatusBadge status={complaint.status} />
                  </td>
                  <td className="date-cell">
                    {formatDate(complaint.createdAt)}
                  </td>
                  <td>
                    <select
                      aria-label={`Update status for ${complaint.studentName}`}
                      className="status-select"
                      value={complaint.status}
                      disabled={isBusy}
                      onChange={(e) =>
                        onStatusChange(complaint._id, e.target.value)
                      }
                    >
                      {STATUS_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="actions-cell">
                    <div className="row-actions">
                      <Link
                        to={`/complaints/${complaint._id}`}
                        className="btn btn-outline btn-sm"
                      >
                        View
                      </Link>
                      <button
                        type="button"
                        className="btn btn-danger-outline btn-sm"
                        disabled={isBusy}
                        onClick={() => onDelete(complaint._id)}
                      >
                        {deletingId === complaint._id ? '...' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ComplaintList;
