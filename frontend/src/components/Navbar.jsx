// frontend/src/components/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🏛️ Community Complaint System
        </Link>
        
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>
          
          {user ? (
            <>
              <li className="nav-item">
                <Link to="/submit-complaint" className="nav-link">
                  Submit Complaint
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/my-complaints" className="nav-link">
                  My Complaints
                </Link>
              </li>
              {user.role === 'admin' && (
                <li className="nav-item">
                  <Link to="/admin/dashboard" className="nav-link">
                    Admin Dashboard
                  </Link>
                </li>
              )}
              <li className="nav-item">
                <span className="nav-user">👤 {user.name}</span>
              </li>
              <li className="nav-item">
                <button onClick={handleLogout} className="nav-btn">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-link">
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/register" className="nav-btn-primary">
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;