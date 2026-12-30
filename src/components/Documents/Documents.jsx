import { useState, useEffect } from 'react';
import { getDocuments } from '../../services/documentService';

const Documents = ({ searchTerm = '' }) => {

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Retrieve documents
  useEffect(() => {
    const loadDocuments = async () => {
      try {
        const data = await getDocuments();

        setDocuments(data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadDocuments();
  }, []);

  // Filter documents using universal search
  const filteredDocuments = documents.filter((document) => {

    const query = searchTerm.trim().toLowerCase();

    return (
      document.title.toLowerCase().includes(query) ||
      (document.description || '').toLowerCase().includes(query)
    );

  });

  // Allow safe web and relative document URLs
  const getSafeUrl = (fileUrl) => {
    try {
      const url = new URL(fileUrl, window.location.origin);

      return ['http:', 'https:'].includes(url.protocol)
        ? url.href
        : null;
    } catch {
      return null;
    }
  };

  return (
    <section className="mb-4">

      <h2 className="mb-3">Important Documents</h2>

      {loading && <p>Loading documents...</p>}

      {error && (
        <p className="text-danger" role="alert">
          {error}
        </p>
      )}

      <div className="list-group">

        {filteredDocuments.map((document) => {
          const safeUrl = getSafeUrl(document.file_url);

          return (
            <a
              key={document.id}
              href={safeUrl || undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!safeUrl}
              className={`list-group-item list-group-item-action d-flex align-items-center gap-3 ${
                !safeUrl ? 'disabled' : ''
              }`}
            >

              <i className="bi bi-file-earmark-pdf fs-3 text-danger"></i>

              <div className="flex-grow-1">

                <strong>{document.title}</strong>

                {document.description && (
                  <p className="text-secondary mb-0">
                    {document.description}
                  </p>
                )}

              </div>

              <i className="bi bi-box-arrow-up-right"></i>

            </a>
          );
        })}

      </div>

      {!loading && !error && filteredDocuments.length === 0 && (
        <p className="text-secondary">
          {searchTerm
            ? 'No matching documents found.'
            : 'No documents available.'}
        </p>
      )}

    </section>
  );
};

export default Documents;