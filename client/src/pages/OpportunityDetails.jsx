import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

export default function OpportunityDetails() {
  const { id } = useParams();
  const [opp, setOpp] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/opportunities/${id}`)
      .then((res) => setOpp(res.data))
      .catch(() => setError('Opportunity not found'));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!opp) return <p className="info">Loading...</p>;

  return (
    <div className="details">
      <Link to="/" className="back">← Back to opportunities</Link>
      <span className={`badge ${opp.type === 'Job' ? 'badge-job' : 'badge-intern'}`}>{opp.type}</span>
      <h1>{opp.title}</h1>
      <h3 className="company">{opp.company}</h3>

      <div className="info-grid">
        <div><strong>Domain</strong><p>{opp.domain}</p></div>
        <div><strong>Location</strong><p>{opp.location}</p></div>
        <div><strong>Experience</strong><p>{opp.experience}</p></div>
        <div><strong>Posted On</strong><p>{new Date(opp.createdAt).toLocaleDateString()}</p></div>
      </div>

      <h3>Description</h3>
      <p className="description">{opp.description}</p>

      <div className="actions">
        <Link to={`/apply/${opp._id}`} className="btn">Apply Now</Link>
        {opp.applicationLink && (
          <a href={opp.applicationLink} target="_blank" rel="noreferrer" className="btn btn-outline">
            Company Application Link ↗
          </a>
        )}
      </div>
    </div>
  );
}