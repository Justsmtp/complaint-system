// frontend/src/pages/AdminDashboard.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllComplaints, updateComplaintStatus, deleteComplaint } from '../services/api';
import AdminComplaintCard from '../components/AdminComplaintCard';

const AdminDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState({ category: '', status: '', sort: 'newest' });
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, resolved: 0 });

  useEffect(() => {
    fetchComplaints();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filter.category) params.category = filter.category;
      if (filter.status) params.status = filter.status;
      if (filter.sort) params.sort = filter.sort;

      const response = await getAllComplaints(params);
      const data = response.data.data;
      setComplaints(data);

      const total = data.length;
      const pending = data.filter((c) => c.status === 'pending').length;
      const inProgress = data.filter((c) => c.status === 'in-progress').length;
      const resolved = data.filter((c) => c.status === 'resolved').length;
      setStats({ total, pending, inProgress, resolved });
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError('Failed to fetch complaints');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (complaintId, newStatus) => {
    try {
      await updateComplaintStatus(complaintId, newStatus);
      fetchComplaints();
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleEdit = async (complaintId, editData) => {
    try {
      const response = await fetch(`/api/complaints/${complaintId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(editData),
      });

      if (!response.ok) throw new Error('Failed to update complaint');
      
      fetchComplaints();
      alert('Complaint updated successfully!');
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert('Failed to update complaint');
    }
  };

  const handleDelete = async (complaintId) => {
    try {
      await deleteComplaint(complaintId);
      fetchComplaints();
      alert('Complaint deleted successfully!');
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert('Failed to delete complaint');
    }
  };

  const handleFilterChange = (e) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };

  if (loading) {
    return (
      <div className="loading-futuristic">
        <div className="spinner-futuristic"></div>
        <p>Loading complaints...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-futuristic">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <h1 className="dashboard-title">Administrative Dashboard</h1>
          <p className="dashboard-subtitle">
            Complaint Management System - Government Portal
          </p>
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="stats-grid-futuristic">
        <div className="stat-card-futuristic total-card">
          <div className="stat-details">
            <h3 className="stat-number">{stats.total}</h3>
            <p className="stat-label">Total Complaints</p>
          </div>
          <div className="stat-progress">
            <div className="progress-bar" style={{ width: '100%' }}></div>
          </div>
        </div>

        <div className="stat-card-futuristic pending-card">
          <div className="stat-details">
            <h3 className="stat-number">{stats.pending}</h3>
            <p className="stat-label">Pending Review</p>
          </div>
          <div className="stat-progress">
            <div
              className="progress-bar pending-bar"
              style={{ width: `${stats.total > 0 ? (stats.pending / stats.total) * 100 : 0}%` }}
            ></div>
          </div>
        </div>

        <div className="stat-card-futuristic progress-card">
          <div className="stat-details">
            <h3 className="stat-number">{stats.inProgress}</h3>
            <p className="stat-label">In Progress</p>
          </div>
          <div className="stat-progress">
            <div
              className="progress-bar progress-bar-active"
              style={{ width: `${stats.total > 0 ? (stats.inProgress / stats.total) * 100 : 0}%` }}
            ></div>
          </div>
        </div>

        <div className="stat-card-futuristic resolved-card">
          <div className="stat-details">
            <h3 className="stat-number">{stats.resolved}</h3>
            <p className="stat-label">Resolved</p>
          </div>
          <div className="stat-progress">
            <div
              className="progress-bar resolved-bar"
              style={{ width: `${stats.total > 0 ? (stats.resolved / stats.total) * 100 : 0}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="filters-futuristic">
        <div className="filter-group">
          <label>Category</label>
          <select name="category" value={filter.category} onChange={handleFilterChange}>
            <option value="">All Categories</option>
            <option value="Roads">Roads</option>
            <option value="Water">Water</option>
            <option value="Waste">Waste Management</option>
            <option value="Security">Security</option>
            <option value="Electricity">Electricity</option>
            <option value="Others">Others</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Status</label>
          <select name="status" value={filter.status} onChange={handleFilterChange}>
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Sort By</label>
          <select name="sort" value={filter.sort} onChange={handleFilterChange}>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="category">By Category</option>
            <option value="status">By Status</option>
          </select>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="error-message-dashboard">
          {error}
        </div>
      )}

      {/* Complaints List or Empty State */}
      {complaints.length === 0 ? (
        <div className="empty-state-futuristic">
          <h3>No Complaints Found</h3>
          <p>There are no complaints matching your current filters.</p>
        </div>
      ) : (
        <div className="complaints-list-futuristic">
          {complaints.map((complaint) => (
            <AdminComplaintCard
              key={complaint._id}
              complaint={complaint}
              onStatusUpdate={handleStatusUpdate}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;