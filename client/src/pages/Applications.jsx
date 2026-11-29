import { useEffect, useState } from 'react';
import api, { API_URL } from '../api';

export default function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/applications')
      .then((res) => setApplications(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="info">Loading...</p>;

  return (
    <div>
      <div className="page-header">
        <h2>All Applications ({applications.length})</h2>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Applicant</th><th>Email</th><th>Phone</th><th>Applied For</th>
              <th>Cover Letter</th><th>Resume</th><th>Date</th>
            </tr>
          </thead>
          <tbody>
            {applications.length === 0 ? (
              <tr><td colSpan="7">No applications yet.</td></tr>
            ) : (
              applications.map((a) => (
                <tr key={a._id}>
                  <td>{a.name}</td>
                  <td>{a.email}</td>
                  <td>{a.phone}</td>
                  <td>
                    {a.opportunity
                      ? `${a.opportunity.title} (${a.opportunity.company})`
                      : 'Deleted opportunity'}
                  </td>
                  <td className="cover">{a.coverLetter || '-'}</td>
                  <td>
                    {a.resume ? (
                      <a href={`${API_URL}/uploads/${a.resume}`} target="_blank" rel="noreferrer">View</a>
                    ) : '-'}
                  </td>
                  <td>{new Date(a.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}