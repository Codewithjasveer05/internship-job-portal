import { useEffect, useState } from 'react';
import api from '../api';
import OpportunityCard from '../components/OpportunityCard';

export default function Home() {
  const [opportunities, setOpportunities] = useState([]);
  const [domains, setDomains] = useState([]);
  const [search, setSearch] = useState('');
  const [domain, setDomain] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load domain list once for the filter dropdown
  useEffect(() => {
    api.get('/opportunities/domains')
      .then((res) => setDomains(res.data))
      .catch(() => {});
  }, []);

  // Load opportunities whenever search or domain changes (with small delay)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      api.get('/opportunities', { params: { search, domain } })
        .then((res) => {
          setOpportunities(res.data);
          setError('');
        })
        .catch(() => setError('Could not load opportunities. Is the backend running?'))
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [search, domain]);

  return (
    <div>
      <section className="hero">
        <h1>Find Your Next Internship or Job</h1>
        <p>Browse opportunities, filter by domain and apply in minutes.</p>
      </section>

      <div className="filters">
        <input
          type="text"
          placeholder="🔍 Search by title, company or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={domain} onChange={(e) => setDomain(e.target.value)}>
          <option value="All">All Domains</option>
          {domains.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="info">Loading...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : opportunities.length === 0 ? (
        <p className="info">No opportunities found.</p>
      ) : (
        <>
          <p className="count">
            {opportunities.length} {opportunities.length === 1 ? 'opportunity' : 'opportunities'} found
          </p>
          <div className="grid">
            {opportunities.map((opp) => (
              <OpportunityCard key={opp._id} opp={opp} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}