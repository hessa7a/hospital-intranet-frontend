const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="input-group mb-4">

      <span className="input-group-text bg-white">
        <i className="bi bi-search"></i>
      </span>

      <input
        type="search"
        className="form-control"
        placeholder="Search applications and documents..."
        aria-label="Search applications and documents"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />

      {searchTerm && (
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => setSearchTerm('')}
          aria-label="Clear search"
        >
          <i className="bi bi-x-lg"></i>
        </button>
      )}

    </div>
  );
};

export default SearchBar;