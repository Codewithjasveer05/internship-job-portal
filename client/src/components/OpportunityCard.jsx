import { Link } from 'react-router-dom';

export default function OpportunityCard({ opp }) {
  return (
    <div className="card">
      <div className="card-top">
        <span className={`badge ${opp.type === 'Job' ? 'badge-job' : 'badge-intern'}`}>
          {opp.type}
        </span>
        <span className="domain">{opp.domain}</span>
      </div>
      <h3>{opp.title}</h3>
      <p className="company">{opp.company}</p>
      <p className="meta">📍 {opp.location} · 🎓 {opp.experience}</p>
      <Link to={`/opportunity/${opp._id}`} className="btn">View Details</Link>
    </div>
  );
}