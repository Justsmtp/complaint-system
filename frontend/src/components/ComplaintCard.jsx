// frontend/src/components/ComplaintCard.jsx
const ComplaintCard = ({ complaint }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'in-progress':
        return 'status-in-progress';
      case 'resolved':
        return 'status-resolved';
      default:
        return '';
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="complaint-card">
      <div className="complaint-header">
        <span className={`status-badge ${getStatusClass(complaint.status)}`}>
          {complaint.status.replace('-', ' ')}
        </span>
        <span className="category-badge">{complaint.category}</span>
      </div>

      <div className="complaint-body">
        <h3>{complaint.location}</h3>
        <p className="description">{complaint.description}</p>

        {complaint.image && (
          <div className="complaint-image">
            <img src={`http://localhost:5000${complaint.image}`} alt="Complaint" />
          </div>
        )}

        <div className="complaint-meta">
          <p>
            <strong>Submitted by:</strong> {complaint.fullName}
          </p>
          <p>
            <strong>Date:</strong> {formatDate(complaint.createdAt)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ComplaintCard;