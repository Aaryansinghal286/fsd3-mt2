const rawBaseUrl = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
)
  .trim()
  .replace(/\/+$/, '');

export const API_BASE_URL = rawBaseUrl.endsWith('/api')
  ? rawBaseUrl
  : `${rawBaseUrl}/api`;

const parseResponse = async (response) => {
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const message =
      payload?.message || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return payload;
};

export const getComplaints = async ({ rollNumber, category, status } = {}) => {
  const params = new URLSearchParams();

  if (rollNumber && rollNumber.trim()) {
    params.append('rollNumber', rollNumber.trim());
  }
  if (category && category !== 'All') {
    params.append('category', category);
  }
  if (status && status !== 'All') {
    params.append('status', status);
  }

  const queryString = params.toString();
  const url = `${API_BASE_URL}/complaints${queryString ? `?${queryString}` : ''}`;

  const response = await fetch(url);
  return parseResponse(response);
};

export const getComplaintById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/complaints/${id}`);
  return parseResponse(response);
};

export const createComplaint = async (complaintData) => {
  const response = await fetch(`${API_BASE_URL}/complaints`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(complaintData),
  });
  return parseResponse(response);
};

export const updateComplaint = async (id, updateData) => {
  const response = await fetch(`${API_BASE_URL}/complaints/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updateData),
  });
  return parseResponse(response);
};

export const deleteComplaint = async (id) => {
  const response = await fetch(`${API_BASE_URL}/complaints/${id}`, {
    method: 'DELETE',
  });
  return parseResponse(response);
};
