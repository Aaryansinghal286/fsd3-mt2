import React from 'react';

function StatusBadge({ status }) {
  const normalized = (status || 'Pending').toLowerCase();

  let variantClass = 'status-pending';
  if (normalized === 'in progress') {
    variantClass = 'status-in-progress';
  } else if (normalized === 'resolved') {
    variantClass = 'status-resolved';
  }

  return (
    <span className={`status-badge ${variantClass}`}>
      <span className="status-dot" aria-hidden="true" />
      {status || 'Pending'}
    </span>
  );
}

export default StatusBadge;
