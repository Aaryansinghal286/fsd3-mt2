import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';
import { getComplaints } from '../services/complaint.service';
import StatusBadge from '../components/StatusBadge';

const formatDate = (dateValue) => {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    setLoading(true);
    setError('');
    try {
      const [statsRes, complaintsRes] = await Promise.all([
        getDashboardStats(),
        getComplaints(),
      ]);

      setStats(
        statsRes?.data || {
          total: 0,
          pending: 0,
          inProgress: 0,
          resolved: 0,
        }
      );
      setRecentComplaints((complaintsRes?.data || []).slice(0, 5));
    } catch (err) {
      setError(
        err.message || 'Unable to load dashboard data. Please ensure the backend server is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const totalSafe = stats.total || 0;
  const pct = (value) =>
    totalSafe > 0 ? Math.round((value / totalSafe) * 100) : 0;

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <span className="eyebrow">Overview</span>
          <h1 className="page-title">Campus Facility Dashboard</h1>
          <p className="page-subtitle">
            Monitor submitted student complaints and track resolution progress
            in real time.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/complaints" className="btn btn-secondary">
            View All Complaints
          </Link>
          <Link to="/submit" className="btn btn-primary">
            + Submit Complaint
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <div>
            <strong>Connection Error:</strong> {error}
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={loadDashboard}
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="stats-grid" aria-busy="true">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="card stat-card skeleton-card">
              <div className="skeleton skeleton-label" />
              <div className="skeleton skeleton-number" />
              <div className="skeleton skeleton-bar" />
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="card stat-card stat-total">
              <div className="stat-header">
                <span className="stat-label">Total Complaints</span>
                <span className="stat-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 6H20M4 12H20M4 18H14"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </div>
              <div className="stat-value">{stats.total}</div>
              <div className="stat-meta">All recorded facility issues</div>
            </div>

            <div className="card stat-card stat-pending">
              <div className="stat-header">
                <span className="stat-label">Pending</span>
                <span className="stat-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M12 7V12L15 14"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </div>
              <div className="stat-value">{stats.pending}</div>
              <div className="stat-meta">
                {pct(stats.pending)}% awaiting action
              </div>
            </div>

            <div className="card stat-card stat-progress">
              <div className="stat-header">
                <span className="stat-label">In Progress</span>
                <span className="stat-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 3V6M12 18V21M4.93 4.93L7.05 7.05M16.95 16.95L19.07 19.07M3 12H6M18 12H21M4.93 19.07L7.05 16.95M16.95 7.05L19.07 4.93"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </div>
              <div className="stat-value">{stats.inProgress}</div>
              <div className="stat-meta">
                {pct(stats.inProgress)}% actively being resolved
              </div>
            </div>

            <div className="card stat-card stat-resolved">
              <div className="stat-header">
                <span className="stat-label">Resolved</span>
                <span className="stat-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M8.5 12.5L11 15L16 9.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
              <div className="stat-value">{stats.resolved}</div>
              <div className="stat-meta">
                {pct(stats.resolved)}% completed issues
              </div>
            </div>
          </div>

          <div className="card progress-overview">
            <div className="section-row">
              <div>
                <h2 className="section-title">Resolution Breakdown</h2>
                <p className="section-subtitle">
                  Distribution of complaints across workflow statuses
                </p>
              </div>
              <span className="resolution-rate">
                {pct(stats.resolved)}% Resolved
              </span>
            </div>
            <div
              className="stacked-bar"
              role="img"
              aria-label={`Pending ${stats.pending}, In Progress ${stats.inProgress}, Resolved ${stats.resolved}`}
            >
              {totalSafe > 0 ? (
                <>
                  <div
                    className="bar-segment bar-pending"
                    style={{ width: `${(stats.pending / totalSafe) * 100}%` }}
                  />
                  <div
                    className="bar-segment bar-progress"
                    style={{
                      width: `${(stats.inProgress / totalSafe) * 100}%`,
                    }}
                  />
                  <div
                    className="bar-segment bar-resolved"
                    style={{ width: `${(stats.resolved / totalSafe) * 100}%` }}
                  />
                </>
              ) : (
                <div className="bar-empty" />
              )}
            </div>
            <div className="legend">
              <span className="legend-item">
                <i className="legend-dot dot-pending" /> Pending ({stats.pending})
              </span>
              <span className="legend-item">
                <i className="legend-dot dot-progress" /> In Progress (
                {stats.inProgress})
              </span>
              <span className="legend-item">
                <i className="legend-dot dot-resolved" /> Resolved (
                {stats.resolved})
              </span>
            </div>
          </div>

          <div className="card recent-card">
            <div className="section-row recent-header">
              <div>
                <h2 className="section-title">Recent Complaints</h2>
                <p className="section-subtitle">
                  Latest facility complaints submitted by students
                </p>
              </div>
              <Link to="/complaints" className="text-link">
                Manage all →
              </Link>
            </div>

            {recentComplaints.length === 0 ? (
              <div className="recent-empty">
                <p>No complaints have been submitted yet.</p>
                <Link to="/submit" className="btn btn-primary btn-sm">
                  Submit First Complaint
                </Link>
              </div>
            ) : (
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
                      <th className="text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentComplaints.map((item) => (
                      <tr key={item._id}>
                        <td className="cell-primary">{item.studentName}</td>
                        <td>
                          <span className="roll-pill">{item.rollNumber}</span>
                        </td>
                        <td>
                          <span className="category-chip">{item.category}</span>
                        </td>
                        <td className="location-cell">{item.location}</td>
                        <td>
                          <StatusBadge status={item.status} />
                        </td>
                        <td className="date-cell">
                          {formatDate(item.createdAt)}
                        </td>
                        <td className="text-right">
                          <Link
                            to={`/complaints/${item._id}`}
                            className="btn btn-outline btn-sm"
                          >
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default Dashboard;
