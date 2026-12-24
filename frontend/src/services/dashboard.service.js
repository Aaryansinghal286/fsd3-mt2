import { API_BASE_URL } from './complaint.service';

export const getDashboardStats = async () => {
  const response = await fetch(`${API_BASE_URL}/dashboard`);

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const message =
      payload?.message ||
      `Failed to fetch dashboard statistics (status ${response.status})`;
    throw new Error(message);
  }

  return payload;
};
