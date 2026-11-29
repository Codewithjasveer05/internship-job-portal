import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api';

export default function ApplyForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [opp, setOpp] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', coverLetter: '' });
  const [resume, setResume] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get(`/opportunities/${id}`)
      .then((res) => setOpp(res.data))
      .catch(() => setError('Opportunity not found'));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!/^\d{10}$/.test(form.phone)) {
      return setError('Please enter a valid 10-digit phone number');
    }

    // FormData is used because we are sending a file (resume)
    const data = new FormData();
    data.append('opportunity', id);
    Object.entries(form).forEach(([key, value]) => data.append(key, value));
    if (resume) data.append('resume', resume);

    try {
      setSubmitting(true);
      const res = await api.post('/applications', data);
      navigate('/confirmation', {
        state: {
          name: form.name,
          title: opp.title,
          company: opp.company,
          applicationId: res.data.application._id,
        },
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  if (!opp && !error) return <p className="info">Loading...</p>;

  return (
    <div className="form-box">
      <Link to={`/opportunity/${id}`} className="back">← Back</Link>
      <h2>Apply for {opp?.title}</h2>
      {opp && <p className="company">{opp.company}</p>}
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Full Name *</label>
        <input name="name" value={form.name} onChange={handleChange} required />

        <label>Email *</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required />

        <label>Phone *</label>
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit number" required />

        <label>Cover Letter</label>
        <textarea name="coverLetter" rows="4" value={form.coverLetter} onChange={handleChange}
          placeholder="Why are you a good fit?" />

        <label>Resume (PDF/DOC/DOCX, max 2MB)</label>
        <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setResume(e.target.files[0])} />

        <button type="submit" className="btn" disabled={submitting || !opp}>
          {submitting ? 'Submitting...' : 'Submit Application'}
        </button>
      </form>
    </div>
  );
}