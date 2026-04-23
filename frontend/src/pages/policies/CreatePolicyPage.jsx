import { useEffect, useState } from 'react';
import api from '../../api/axios';
import PageHeader from '../../components/common/PageHeader';
import Alert from '../../components/common/Alert';

const initialForm = {
  policyNumber: '',
  customer: '',
  type: 'auto',
  coverageAmount: '',
  premium: '',
  status: 'active',
  startDate: '',
  endDate: '',
  notes: ''
};

export default function CreatePolicyPage() {
  const [form, setForm] = useState(initialForm);
  const [customers, setCustomers] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    api.get('/users')
      .then((response) => setCustomers(response.data.data.filter((user) => user.role === 'customer')))
      .catch(() => setCustomers([]));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');

    try {
      await api.post('/policies', form);
      setSuccess('Policy created successfully.');
      setForm(initialForm);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create policy');
    }
  }

  return (
    <section>
      <PageHeader title="Create Policy" subtitle="Admin and agent users can create new policies." />
      <form className="card form-grid" onSubmit={handleSubmit}>
        {error ? <Alert>{error}</Alert> : null}
        {success ? <Alert type="success">{success}</Alert> : null}
        <label>Policy number</label>
        <input value={form.policyNumber} onChange={(e) => setForm({ ...form, policyNumber: e.target.value })} required />
        <label>Customer ID</label>
        {customers.length > 0 ? (
          <select value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} required>
            <option value="">Select customer</option>
            {customers.map((user) => <option key={user._id} value={user._id}>{user.fullName} ({user.email})</option>)}
          </select>
        ) : (
          <input value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} placeholder="Enter customer ObjectId" required />
        )}
        <label>Type</label>
        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
          <option value="auto">Auto</option>
          <option value="home">Home</option>
          <option value="health">Health</option>
          <option value="travel">Travel</option>
          <option value="life">Life</option>
        </select>
        <label>Coverage amount</label>
        <input type="number" value={form.coverageAmount} onChange={(e) => setForm({ ...form, coverageAmount: e.target.value })} required />
        <label>Premium</label>
        <input type="number" value={form.premium} onChange={(e) => setForm({ ...form, premium: e.target.value })} required />
        <label>Status</label>
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="active">Active</option>
          <option value="expired">Expired</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <label>Start date</label>
        <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required />
        <label>End date</label>
        <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} required />
        <label>Notes</label>
        <textarea rows="4" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <button className="button">Create Policy</button>
      </form>
    </section>
  );
}
