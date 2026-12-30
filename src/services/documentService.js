const BASE_URL = import.meta.env.VITE_BACK_END_SERVER_URL;

const getDocuments = async () => {
  const res = await fetch(`${BASE_URL}/documents`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  });

  if (!res.ok) {
    throw new Error('Failed to fetch documents');
  }

  return res.json();
};

const getDocument = async (documentId) => {
  const res = await fetch(
    `${BASE_URL}/documents/${documentId}`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    }
  );

  if (!res.ok) {
    throw new Error('Failed to fetch document');
  }

  return res.json();
};

export {
  getDocuments,
  getDocument,
};