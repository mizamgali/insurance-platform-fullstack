import { useEffect, useState } from 'react';
import api from '../../api/axios';
import PageHeader from '../../components/common/PageHeader';
import Alert from '../../components/common/Alert';

const initialForm = {
  claimNumber: '',
  policy: '',
  description: '',
  incidentDate: '',
  amountRequested: ''
};

export default function SubmitClaimPage() {
  const [form, setForm] = useState(initialForm);
  const [policies, setPolicies] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    api.get('/policies/my')
      .then((response) => setPolicies(response.data.data))
      .catch(() => setPolicies([]));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');

    try {
      await api.post('/claims', form);
      setSuccess('Claim submitted successfully.');
      setForm(initialForm);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit claim');
    }
  }

  return (
    <section>
      <PageHeader title="Submit Claim" subtitle="Customers can create claims only for their own active policies." />
      <form className="card form-grid" onSubmit={handleSubmit}>
        {error ? <Alert>{error}</Alert> : null}
        {success ? <Alert type="success">{success}</Alert> : null}
        <label>Claim number</label>
        <input value={form.claimNumber} onChange={(e) => setForm({ ...form, claimNumber: e.target.value })} required />
        <label>Policy</label>
        <select value={form.policy} onChange={(e) => setForm({ ...form, policy: e.target.value })} required>
          <option value="">Select policy</option>
          {policies.map((policy) => <option key={policy._id} value={policy._id}>{policy.policyNumber} ({policy.type})</option>)}
        </select>
        <label>Incident date</label>
        <input type="date" value={form.incidentDate} onChange={(e) => setForm({ ...form, incidentDate: e.target.value })} required />
        <label>Amount requested</label>
        <input type="number" value={form.amountRequested} onChange={(e) => setForm({ ...form, amountRequested: e.target.value })} required />
        <label>Description</label>
        <textarea rows="5" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
        <button className="button">Submit Claim</button>
      </form>
    </section>
  );
}
