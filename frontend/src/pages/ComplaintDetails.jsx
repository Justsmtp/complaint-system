// frontend/src/pages/ComplaintDetails.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { updateComplaintStatus } from '../services/api';

const ComplaintDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchComplaintDetails();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchComplaintDetails = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/complaints/${id}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!response.ok) throw new Error('Failed to fetch complaint');

      const data = await response.json();
      setComplaint(data.data);
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError('Failed to load complaint details');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    try {
      setUpdating(true);
      await updateComplaintStatus(id, newStatus);
      setComplaint({ ...complaint, status: newStatus });
      alert('Status updated successfully!');
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert('Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'pending':
        return 'status-pending-admin';
      case 'in-progress':
        return 'status-progress-admin';
      case 'resolved':
        return 'status-resolved-admin';
      default:
        return 'status-pending-admin';
    }
  };

  if (loading) {
    return (
      <div className="loading-futuristic">
        <div className="spinner-futuristic"></div>
        <p>Loading complaint details...</p>
      </div>
    );
  }

  if (error || !complaint) {
    return (
      <div className="admin-dashboard-futuristic">
        <div className="error-message-dashboard">{error || 'Complaint not found'}</div>
        <Link to="/admin/dashboard" className="action-btn view-details-btn">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="complaint-details-page">
      {/* Page Header */}
      <div className="details-header">
        <div className="header-actions">
          <button onClick={() => navigate('/admin/dashboard')} className="back-btn">
            ← Back to Dashboard
          </button>
          <span className={`status-badge-admin ${getStatusClass(complaint.status)}`}>
            {complaint.status.replace('-', ' ').toUpperCase()}
          </span>
        </div>
        <h1 className="details-title">Complaint Details</h1>
        <p className="details-subtitle">Reference ID: {complaint._id}</p>
      </div>

      {/* Main Content Grid */}
      <div className="details-grid">
        {/* Left Column - Complaint Information */}
        <div className="details-main">
          <div className="details-card">
            <div className="card-section">
              <h2 className="section-title">Complaint Information</h2>
              
              <div className="info-row">
                <span className="info-label">Title</span>
                <span className="info-value">{complaint.title}</span>
              </div>

              <div className="info-row">
                <span className="info-label">Category</span>
                <span className="category-badge-admin">{complaint.category}</span>
              </div>

              <div className="info-row">
                <span className="info-label">Location</span>
                <span className="info-value">{complaint.location}</span>
              </div>

              <div className="info-row full-width">
                <span className="info-label">Description</span>
                <p className="info-description">{complaint.description}</p>
              </div>
            </div>

            {complaint.image && (
              <div className="card-section">
                <h2 className="section-title">Attached Image</h2>
                <div className="details-image-container">
                  <img src={complaint.image} alt={complaint.title} className="details-image" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Metadata and Actions */}
        <div className="details-sidebar">
          {/* Status Update Card */}
          <div className="details-card">
            <div className="card-section">
              <h2 className="section-title">Status Management</h2>
              <div className="status-update-section">
                <label className="status-label">Current Status</label>
                <select
                  className="status-select"
                  value={complaint.status}
                  onChange={(e) => handleStatusUpdate(e.target.value)}
                  disabled={updating}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
                {updating && <p className="updating-text">Updating...</p>}
              </div>
            </div>
          </div>

          {/* User Information Card */}
          <div className="details-card">
            <div className="card-section">
              <h2 className="section-title">Submitted By</h2>
              <div className="user-info">
                <div className="info-row">
                  <span className="info-label">Name</span>
                  <span className="info-value">{complaint.user?.name || 'Unknown'}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Email</span>
                  <span className="info-value">{complaint.user?.email || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Card */}
          <div className="details-card">
            <div className="card-section">
              <h2 className="section-title">Timeline</h2>
              <div className="timeline">
                <div className="timeline-item">
                  <span className="timeline-label">Submitted</span>
                  <span className="timeline-date">{formatDate(complaint.createdAt)}</span>
                </div>
                <div className="timeline-item">
                  <span className="timeline-label">Last Updated</span>
                  <span className="timeline-date">{formatDate(complaint.updatedAt)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetails;
