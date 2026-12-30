const BASE_URL = import.meta.env.VITE_BACK_END_SERVER_URL;

const getApplications = async () => {
  const res = await fetch(`${BASE_URL}/applications`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  });

  if (!res.ok) {
    throw new Error('Failed to fetch applications');
  }

  return res.json();
};

const getApplication = async (applicationId) => {
  const res = await fetch(
    `${BASE_URL}/applications/${applicationId}`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    }
  );

  if (!res.ok) {
    throw new Error('Failed to fetch application');
  }

  return res.json();
};

export {
  getApplications,
  getApplication,
};