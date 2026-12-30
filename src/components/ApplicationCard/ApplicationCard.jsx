const ApplicationCard = ({
  application,
  preference,
  onPreferenceChange,
  saving,
  dragHandle
}) => {
  const isFavorite = preference?.is_favorite ?? false;
  const isHidden = preference?.is_hidden ?? false;

  const handleLaunch = () => {
    if (application.application_type === 'web') {
      try {
        const url = new URL(application.launch_target);

        if (['http:', 'https:'].includes(url.protocol)) {
          window.open(url.href, '_blank', 'noopener,noreferrer');
        }
      } catch {
        alert('Invalid application URL.');
      }
    } else {
      alert('Desktop application launching is simulated for now.');
    }
  };

  return (
    <div className="card h-100 shadow-sm p-3">

      <div className="d-flex justify-content-end gap-2">
        {dragHandle}
        {/* Favourite */}
        <button
          type="button"
          className="btn btn-sm border-0"
          title={isFavorite ? 'Remove favourite' : 'Add favourite'}
          aria-label={isFavorite ? 'Remove favourite' : 'Add favourite'}
          disabled={saving}
          onClick={() =>
            onPreferenceChange(application.id, {
              is_favorite: !isFavorite
            })
          }
        >
          <i className={`bi ${
            isFavorite ? 'bi-star-fill text-warning' : 'bi-star'
          }`}></i>
        </button>

        {/* Hide or restore */}
        <button
          type="button"
          className="btn btn-sm border-0"
          title={isHidden ? 'Restore application' : 'Hide application'}
          aria-label={isHidden ? 'Restore application' : 'Hide application'}
          disabled={saving}
          onClick={() =>
            onPreferenceChange(application.id, {
              is_hidden: !isHidden
            })
          }
        >
          <i className={`bi ${
            isHidden ? 'bi-eye' : 'bi-eye-slash'
          }`}></i>
        </button>

      </div>

      <button
        type="button"
        className="btn text-center w-100 py-3"
        onClick={handleLaunch}
      >
        <i className={`bi ${
          application.application_type === 'web'
            ? 'bi-globe'
            : 'bi-pc-display'
        } fs-2 mb-2`}></i>

        <h6 className="mt-2">{application.name}</h6>

        <small className="text-secondary">
          {application.application_type === 'web'
            ? 'Web Application'
            : 'Desktop Application'}
        </small>
      </button>

    </div>
  );
};

export default ApplicationCard;