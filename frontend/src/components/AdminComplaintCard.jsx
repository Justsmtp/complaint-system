import { useState } from 'react';
import { Link } from 'react-router-dom';

const AdminComplaintCard = ({ complaint, onStatusUpdate, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editData, setEditData] = useState({
    title: complaint.title,
    description: complaint.description,
    category: complaint.category,
  });

  const handleEditSubmit = (e) => {
    e.preventDefault();
    onEdit(complaint._id, editData);
    setIsEditing(false);
  };

  const handleDeleteConfirm = () => {
    onDelete(complaint._id);
    setShowDeleteModal(false);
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

  return (
    <>
      <div className="admin-card-futuristic">
        {/* Card Header */}
        <div className="admin-card-header">
          <div className="card-badges">
            <span className={`status-badge-admin ${getStatusClass(complaint.status)}`}>
              {complaint.status.replace('-', ' ').toUpperCase()}
            </span>
            <span className="category-badge-admin">
              {complaint.category}
            </span>
          </div>
          
          <div className="card-actions">
            <Link 
              to={`/admin/complaints/${complaint._id}`} 
              className="action-btn view-details-btn"
            >
              View Details
            </Link>
            <button
              className="action-btn edit-btn"
              onClick={() => setIsEditing(!isEditing)}
              title="Edit Complaint"
            >
              {isEditing ? 'Cancel Edit' : 'Edit'}
            </button>
            <button
              className="action-btn delete-btn"
              onClick={() => setShowDeleteModal(true)}
              title="Delete Complaint"
            >
              Delete
            </button>
          </div>
        </div>

        {/* Card Body */}
        <div className="admin-card-body">
          {!isEditing ? (
            <>
              <div className="complaint-location">
                <h3>{complaint.title}</h3>
                <div className="location-details">{complaint.location}</div>
              </div>

              <div className="complaint-description-admin">
                <p>{complaint.description}</p>
              </div>

              {complaint.image && (
                <div className="complaint-image-admin">
                  <img src={complaint.image} alt={complaint.title} />
                </div>
              )}
            </>
          ) : (
            <form onSubmit={handleEditSubmit} className="edit-form">
              <div className="form-group-admin">
                <label>Title</label>
                <input
                  type="text"
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  required
                />
              </div>

              <div className="form-group-admin">
                <label>Description</label>
                <textarea
                  rows="4"
                  value={editData.description}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  required
                />
              </div>

              <div className="form-group-admin">
                <label>Category</label>
                <select
                  value={editData.category}
                  onChange={(e) => setEditData({ ...editData, category: e.target.value })}
                  required
                >
                  <option value="Roads">Roads</option>
                  <option value="Water">Water</option>
                  <option value="Waste">Waste Management</option>
                  <option value="Security">Security</option>
                  <option value="Electricity">Electricity</option>
                  <option value="Others">Others</option>
                </select>
              </div>

              <div className="edit-actions">
                <button type="submit" className="btn-save">
                  Save Changes
                </button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Card Footer */}
        <div className="admin-card-footer">
          <div className="complaint-meta-admin">
            <div className="meta-item">
              <span className="meta-label">Submitted By</span>
              <span className="meta-value">{complaint.user?.name || 'Unknown'}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Email</span>
              <span className="meta-value">{complaint.user?.email || 'N/A'}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Submitted On</span>
              <span className="meta-value">{formatDate(complaint.createdAt)}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Last Updated</span>
              <span className="meta-value">{formatDate(complaint.updatedAt)}</span>
            </div>
          </div>

          <div className="status-control">
            <label className="status-label">
              Update Status
            </label>
            <select
              className="status-select"
              value={complaint.status}
              onChange={(e) => onStatusUpdate(complaint._id, e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal-overlay" onClick={() => setShowDeleteModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Confirm Deletion</h3>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to delete this complaint?</p>
              <p className="modal-warning">This action cannot be undone.</p>
              <div className="modal-details">
                <strong>Complaint:</strong> {complaint.title}
                <br />
                <strong>Category:</strong> {complaint.category}
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn-modal-delete" onClick={handleDeleteConfirm}>
                Delete Complaint
              </button>
              <button className="btn-modal-cancel" onClick={() => setShowDeleteModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminComplaintCard;