const BASE_URL = import.meta.env.VITE_BACK_END_SERVER_URL;

const currentUser = async () => {
  const res = await fetch(`${BASE_URL}/current_user`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(
      typeof data.detail === 'string'
        ? data.detail
        : 'Unable to retrieve employee profile'
    );
  }

  return data;
};

export { currentUser };