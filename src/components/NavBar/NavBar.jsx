import { useContext } from 'react';
import { Link, useNavigate } from 'react-router';
import { UserContext } from '../../contexts/UserContext';
import { removeToken } from '../../lib/helpers/jwt-helpers';

const NavBar = () => {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleSignOut = () => {
    removeToken();
    setUser(null);
    navigate('/sign-in', { replace: true });
  };

  if (!user) return null;

  return (
    <aside
      className="bg-white border-end min-vh-100 p-3 d-flex flex-column"
      style={{ width: '220px', flexShrink: 0 }}
    >

      <Link
        className="navbar-brand fw-bold d-block mb-4"
        to="/dashboard"
      >
        <i className="bi bi-hospital me-2"></i>
        MKCC
      </Link>

      <div className="mb-4">
        <strong>{user.name}</strong>

        <p className="text-secondary mb-0">
          {user.job_title}
        </p>

        <small className="text-secondary">
          {user.department?.name}
        </small>
      </div>

      <nav className="nav flex-column gap-2">

        <Link className="nav-link" to="/dashboard">
          <i className="bi bi-house-door me-2"></i>
          Dashboard
        </Link>

      </nav>

      <button
        className="btn btn-outline-danger mt-auto"
        onClick={handleSignOut}
      >
        <i className="bi bi-box-arrow-right me-2"></i>
        Sign Out
      </button>

    </aside>
  );
};

export default NavBar;