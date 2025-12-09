/* eslint-disable react-hooks/exhaustive-deps */
// frontend/src/pages/MyComplaints.jsx
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserComplaints } from '../services/api';
import ComplaintCard from '../components/ComplaintCard';

const MyComplaints = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState({ category: '', status: '' });

  useEffect(() => {
    fetchComplaints();
  }, [filter]);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filter.category) params.category = filter.category;
      if (filter.status) params.status = filter.status;

      const response = await getUserComplaints(user._id, params);
      setComplaints(response.data.data);
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError('Failed to fetch complaints');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };

  if (loading) {
    return <div className="loading">Loading your complaints...</div>;
  }

  return (
    <div className="page-container">
      <h2>My Complaints</h2>

      <div className="filters">
        <select name="category" value={filter.category} onChange={handleFilterChange}>
          <option value="">All Categories</option>
          <option value="Roads">Roads</option>
          <option value="Water">Water</option>
          <option value="Waste">Waste</option>
          <option value="Security">Security</option>
          <option value="Electricity">Electricity</option>
          <option value="Others">Others</option>
        </select>

        <select name="status" value={filter.status} onChange={handleFilterChange}>
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      {error && <div className="error-message">{error}</div>}

      {complaints.length === 0 ? (
        <div className="empty-state">
          <p>No complaints found. Submit your first complaint!</p>
        </div>
      ) : (
        <div className="complaints-grid">
          {complaints.map((complaint) => (
            <ComplaintCard key={complaint._id} complaint={complaint} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyComplaints;