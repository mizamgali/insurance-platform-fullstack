import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import PageHeader from '../../components/common/PageHeader';
import Alert from '../../components/common/Alert';

const initialForm = {
  policy: '',
  amount: '',
  status: 'paid',
  method: 'card',
  referenceNumber: ''
};

export default function CreatePaymentPage() {
  const { user } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [policies, setPolicies] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const endpoint = user.role === 'customer' ? '/policies/my' : '/policies';
    api.get(endpoint)
      .then((response) => setPolicies(response.data.data))
      .catch(() => setPolicies([]));
  }, [user.role]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');

    try {
      await api.post('/payments', form);
      setSuccess('Payment recorded successfully.');
      setForm(initialForm);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to record payment');
    }
  }

  return (
    <section>
      <PageHeader title="Record Payment" subtitle="Customers can pay for their own policy. Admin can also record payments." />
      <form className="card form-grid" onSubmit={handleSubmit}>
        {error ? <Alert>{error}</Alert> : null}
        {success ? <Alert type="success">{success}</Alert> : null}
        <label>Policy</label>
        <select value={form.policy} onChange={(e) => setForm({ ...form, policy: e.target.value })} required>
          <option value="">Select policy</option>
          {policies.map((policy) => (
            <option key={policy._id} value={policy._id}>
              {policy.policyNumber} {policy.customer?.fullName ? `- ${policy.customer.fullName}` : ''}
            </option>
          ))}
        </select>
        <label>Amount</label>
        <input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
        <label>Status</label>
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
        </select>
        <label>Method</label>
        <select value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })}>
          <option value="card">Card</option>
          <option value="bank_transfer">Bank transfer</option>
          <option value="cash">Cash</option>
        </select>
        <label>Reference number</label>
        <input value={form.referenceNumber} onChange={(e) => setForm({ ...form, referenceNumber: e.target.value })} />
        <button className="button">Save Payment</button>
      </form>
    </section>
  );
}
