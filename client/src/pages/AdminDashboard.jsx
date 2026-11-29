import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function AdminDashboard() {
  const [opportunities, setOpportunities] = useState([]);
  const [appCount, setAppCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const [oppRes, appRes] = await Promise.all([
        api.get('/opportunities'),
        api.get('/applications'),
      ]);
      setOpportunities(oppRes.data);
      setAppCount(appRes.data.length);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this opportunity? Its applications will also be deleted.')) return;
    try {
      await api.delete(`/opportunities/${id}`);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  if (loading) return <p className="info">Loading...</p>;

  return (
    <div>
      <div className="page-header">
        <h2>Admin Dashboard</h2>
        <div className="actions">
          <Link to="/admin/add" className="btn">+ Add Opportunity</Link>
          <Link to="/admin/applications" className="btn btn-outline">View Applications</Link>
        </div>
      </div>

      <div className="stats">
        <div className="stat"><h3>{opportunities.length}</h3><p>Opportunities</p></div>
        <div className="stat"><h3>{appCount}</h3><p>Applications</p></div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Title</th><th>Company</th><th>Type</th><th>Domain</th><th>Location</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {opportunities.length === 0 ? (
              <tr><td colSpan="6">No opportunities yet.</td></tr>
            ) : (
              opportunities.map((opp) => (
                <tr key={opp._id}>
                  <td>{opp.title}</td>
                  <td>{opp.company}</td>
                  <td>{opp.type}</td>
                  <td>{opp.domain}</td>
                  <td>{opp.location}</td>
                  <td className="row-actions">
                    <Link to={`/admin/edit/${opp._id}`} className="btn btn-small">Edit</Link>
                    <button className="btn btn-small btn-danger" onClick={() => handleDelete(opp._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}