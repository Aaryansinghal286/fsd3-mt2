import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ComplaintForm from '../components/ComplaintForm';
import { createComplaint } from '../services/complaint.service';

function SubmitComplaint() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedComplaint, setSubmittedComplaint] = useState(null);

  const handleCreateComplaint = async (payload) => {
    setIsSubmitting(true);
    setError('');
    setSubmittedComplaint(null);

    try {
      const response = await createComplaint(payload);
      setSubmittedComplaint(response?.data || payload);
      return true;
    } catch (err) {
      setError(
        err.message || 'Failed to submit complaint. Please try again.'
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page-section narrow-section">
      <div className="page-header">
        <div>
          <span className="eyebrow">Module 1</span>
          <h1 className="page-title">Submit a Complaint</h1>
          <p className="page-subtitle">
            Report issues related to classrooms, laboratories, library,
            washrooms, electricity, internet, or other campus facilities.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/complaints" className="btn btn-secondary">
            View All Complaints
          </Link>
        </div>
      </div>

      {submittedComplaint && (
        <div className="alert alert-success" role="status">
          <div>
            <strong>Complaint submitted successfully!</strong> Recorded for{' '}
            <span>{submittedComplaint.location}</span> (
            {submittedComplaint.category}) with status{' '}
            <strong>{submittedComplaint.status || 'Pending'}</strong>.
          </div>
          <div className="alert-actions">
            {submittedComplaint._id && (
              <Link
                to={`/complaints/${submittedComplaint._id}`}
                className="btn btn-outline btn-sm"
              >
                View Details
              </Link>
            )}
            <Link to="/complaints" className="btn btn-primary btn-sm">
              All Complaints
            </Link>
          </div>
        </div>
      )}

      {error && (
        <div className="alert alert-error" role="alert">
          <div>
            <strong>Submission Failed:</strong> {error}
          </div>
        </div>
      )}

      <ComplaintForm
        onSubmit={handleCreateComplaint}
        isSubmitting={isSubmitting}
      />
    </section>
  );
}

export default SubmitComplaint;
