import React, { useState } from 'react';

const CATEGORIES = [
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

const INITIAL_FORM_STATE = {
  studentName: '',
  rollNumber: '',
  email: '',
  category: 'Classroom',
  location: '',
  description: '',
};

function ComplaintForm({ onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});

  const validate = (data) => {
    const nextErrors = {};

    if (!data.studentName.trim() || data.studentName.trim().length < 2) {
      nextErrors.studentName = 'Student name must be at least 2 characters.';
    }

    if (!data.rollNumber.trim() || data.rollNumber.trim().length < 2) {
      nextErrors.rollNumber = 'Roll number is required.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!CATEGORIES.includes(data.category)) {
      nextErrors.category = 'Please select a valid category.';
    }

    if (!data.location.trim() || data.location.trim().length < 2) {
      nextErrors.location = 'Location is required (e.g., Block A, Room 204).';
    }

    if (!data.description.trim() || data.description.trim().length < 10) {
      nextErrors.description =
        'Description must be at least 10 characters long.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const cleanedPayload = {
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      email: formData.email.trim().toLowerCase(),
      category: formData.category,
      location: formData.location.trim(),
      description: formData.description.trim(),
    };

    const succeeded = await onSubmit(cleanedPayload);
    if (succeeded) {
      setFormData(INITIAL_FORM_STATE);
      setErrors({});
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="studentName" className="form-label">
            Student Name <span className="required">*</span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            className={`form-control ${errors.studentName ? 'is-invalid' : ''}`}
            placeholder="e.g., Aarav Sharma"
            value={formData.studentName}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {errors.studentName && (
            <span className="field-error">{errors.studentName}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber" className="form-label">
            Roll Number <span className="required">*</span>
          </label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            className={`form-control ${errors.rollNumber ? 'is-invalid' : ''}`}
            placeholder="e.g., 22CSE045"
            value={formData.rollNumber}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {errors.rollNumber && (
            <span className="field-error">{errors.rollNumber}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            College Email <span className="required">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            placeholder="e.g., student@campus.edu"
            value={formData.email}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="category" className="form-label">
            Complaint Category <span className="required">*</span>
          </label>
          <select
            id="category"
            name="category"
            className={`form-control ${errors.category ? 'is-invalid' : ''}`}
            value={formData.category}
            onChange={handleChange}
            disabled={isSubmitting}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <span className="field-error">{errors.category}</span>
          )}
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="location" className="form-label">
            Facility Location <span className="required">*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            className={`form-control ${errors.location ? 'is-invalid' : ''}`}
            placeholder="e.g., Science Block, Lab 3 (2nd Floor)"
            value={formData.location}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {errors.location && (
            <span className="field-error">{errors.location}</span>
          )}
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="description" className="form-label">
            Complaint Description <span className="required">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows="4"
            className={`form-control textarea ${errors.description ? 'is-invalid' : ''}`}
            placeholder="Describe the facility issue clearly (at least 10 characters)..."
            value={formData.description}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          <div className="field-hint-row">
            {errors.description ? (
              <span className="field-error">{errors.description}</span>
            ) : (
              <span className="field-hint">
                Initial status is automatically set to <strong>Pending</strong>.
              </span>
            )}
            <span className="char-count">{formData.description.length}/1000</span>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleReset}
          disabled={isSubmitting}
        >
          Clear Form
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
        </button>
      </div>
    </form>
  );
}

export default ComplaintForm;
