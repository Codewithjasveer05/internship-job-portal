import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api';

const emptyForm = {
  title: '', company: '', type: 'Internship', domain: '', location: '',
  experience: '', description: '', applicationLink: '',
};

const domainSuggestions = [
  'Web Development', 'Data Science', 'Design', 'Marketing',
  'Mobile Development', 'Cloud Computing', 'Cyber Security', 'Finance',
];

export default function OpportunityForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // In edit mode, load existing data into the form
  useEffect(() => {
    if (!isEdit) return;
    api.get(`/opportunities/${id}`)
      .then((res) => {
        const o = res.data;
        setForm({
          title: o.title, company: o.company, type: o.type, domain: o.domain,
          location: o.location, experience: o.experience || '',
          description: o.description, applicationLink: o.applicationLink || '',
        });
      })
      .catch(() => setError('Could not load opportunity'));
  }, [id, isEdit]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      if (isEdit) await api.put(`/opportunities/${id}`, form);
      else await api.post('/opportunities', form);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="form-box">
      <Link to="/admin" className="back">← Back to Dashboard</Link>
      <h2>{isEdit ? 'Edit Opportunity' : 'Add Opportunity'}</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Job/Internship Title *</label>
        <input name="title" value={form.title} onChange={handleChange} required />

        <label>Company Name *</label>
        <input name="company" value={form.company} onChange={handleChange} required />

        <label>Type *</label>
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="Internship">Internship</option>
          <option value="Job">Job</option>
        </select>

        <label>Domain *</label>
        <input name="domain" list="domain-list" value={form.domain} onChange={handleChange} required />
        <datalist id="domain-list">
          {domainSuggestions.map((d) => <option key={d} value={d} />)}
        </datalist>

        <label>Location *</label>
        <input name="location" value={form.location} onChange={handleChange} required />

        <label>Experience</label>
        <input name="experience" value={form.experience} onChange={handleChange} placeholder="e.g. Fresher, 1-2 Years" />

        <label>Description *</label>
        <textarea name="description" rows="5" value={form.description} onChange={handleChange} required />

        <label>Application Link</label>
        <input type="url" name="applicationLink" value={form.applicationLink} onChange={handleChange}
          placeholder="https://..." />

        <button type="submit" className="btn" disabled={saving}>
          {saving ? 'Saving...' : isEdit ? 'Update Opportunity' : 'Add Opportunity'}
        </button>
      </form>
    </div>
  );
}