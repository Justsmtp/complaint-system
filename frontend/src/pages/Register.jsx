import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { registerUser } from '../services/api';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    nin: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateNIN = (nin) => {
    // NIN should be 11 digits
    return /^\d{11}$/.test(nin);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (!validateNIN(formData.nin)) {
      setError('Please enter a valid 11-digit NIN (National Identification Number)');
      return;
    }

    setLoading(true);

    try {
      const {  ...dataToSend } = formData;
      const response = await registerUser(dataToSend);
      const { token, ...userData } = response.data.data;
      login(userData, token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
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
          <p className="auth-tagline">Join the Movement for Change</p>
        </div>
        
        <div className="auth-form-section">
          <h2>Create Account</h2>
          <p className="auth-subtitle">Register as a verified Nigerian citizen</p>
          
          <form onSubmit={handleSubmit} className="auth-form-futuristic">
            {error && <div className="error-message-futuristic">{error}</div>}
            
            <div className="form-group-futuristic">
              <label htmlFor="name">Full Name</label>
              <div className="input-wrapper">
                <span className="input-icon">👤</span>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>

            <div className="form-group-futuristic">
              <label htmlFor="nin">
                NIN (National Identification Number)
                <span className="required-badge">Required</span>
              </label>
              <div className="input-wrapper">
                <span className="input-icon">🇳🇬</span>
                <input
                  type="text"
                  id="nin"
                  name="nin"
                  value={formData.nin}
                  onChange={handleChange}
                  placeholder="Enter your 11-digit NIN"
                  maxLength="11"
                  pattern="\d{11}"
                  required
                />
              </div>
              <small className="input-hint">Your NIN verifies you as a Nigerian citizen</small>
            </div>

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
                  placeholder="Create a password"
                  required
                />
              </div>
            </div>

            <div className="form-group-futuristic">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-futuristic btn-primary-futuristic" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Creating Account...
                </>
              ) : (
                <>
                  Register
                  <span className="btn-arrow">→</span>
                </>
              )}
            </button>
          </form>

          <p className="auth-footer-futuristic">
            Already have an account? <Link to="/login" className="auth-link">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;