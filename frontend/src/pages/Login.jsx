import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/api';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await loginUser(formData);
      const { token, ...userData } = response.data.data;
      login(userData, token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-futuristic">
      <div className="auth-background-flag"></div>
      <div className="auth-container-futuristic">
        <div className="auth-logo-section">
          <img src="/flag.webp" alt="Nigeria" className="auth-flag-logo" />
          <h1 className="auth-brand">ReportNG</h1>
          <p className="auth-tagline">Empowering Nigerian Communities</p>
        </div>
        
        <div className="auth-form-section">
          <h2>Welcome Back</h2>
          <p className="auth-subtitle">Login to continue making a difference</p>
          
          <form onSubmit={handleSubmit} className="auth-form-futuristic">
            {error && <div className="error-message-futuristic">{error}</div>}
            
            <div className="form-group-futuristic">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon">📧</span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="form-group-futuristic">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-futuristic btn-primary-futuristic" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Logging in...
                </>
              ) : (
                <>
                  Login
                  <span className="btn-arrow">→</span>
                </>
              )}
            </button>
          </form>

          <p className="auth-footer-futuristic">
            Don't have an account? <Link to="/register" className="auth-link">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
