const BASE_URL = import.meta.env.VITE_BACK_END_SERVER_URL;

const getHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('token')}`,
});

const getPreferences = async () => {
  const res = await fetch(`${BASE_URL}/preferences`, {
    headers: getHeaders(),
  });

  if (!res.ok) {
    throw new Error('Failed to fetch preferences');
  }

  return res.json();
};

const updatePreference = async (applicationId, preference) => {
  const res = await fetch(
    `${BASE_URL}/preferences/${applicationId}`,
    {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(preference),
    }
  );

  if (!res.ok) {
    throw new Error('Failed to update preference');
  }

  return res.json();
};

const updateOrder = async (applicationIds) => {
  const res = await fetch(`${BASE_URL}/preferences/order`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify({
      application_ids: applicationIds,
    }),
  });

  if (!res.ok) {
    throw new Error('Failed to update application order');
  }

  return res.json();
};

const resetPreferences = async () => {
  const res = await fetch(`${BASE_URL}/preferences`, {
    method: 'DELETE',
    headers: getHeaders(),
  });

  if (!res.ok) {
    throw new Error('Failed to reset preferences');
  }

  return res.json();
};

export {
  getPreferences,
  updatePreference,
  updateOrder,
  resetPreferences,
};