import './App.css';
import { useContext } from 'react';
import { Route, Routes, Navigate } from 'react-router';

// Components
import NavBar from './components/NavBar/NavBar';
import SignInForm from './components/SignInForm/SignInForm';
import Dashboard from './components/Dashboard/Dashboard';

// Context
import { UserContext } from './contexts/UserContext';

const App = () => {
  const { user, loading } = useContext(UserContext);

  if (loading) {
    return <p className="text-center mt-5">Loading...</p>;
  }

  return (
    <div className={user ? 'd-flex' : ''}>

      {user && <NavBar />}

      <div className="flex-grow-1">
        <Routes>

          <Route
            path="/"
            element={<Navigate to={user ? "/dashboard" : "/sign-in"} replace />}
          />

          <Route
            path="/sign-in"
            element={user ? <Navigate to="/dashboard" replace /> : <SignInForm />}
          />

          <Route
            path="/dashboard"
            element={user ? <Dashboard /> : <Navigate to="/sign-in" replace />}
          />

          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </div>
    </div>
  );
};

export default App;