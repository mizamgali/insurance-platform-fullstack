import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/axios';
import PageHeader from '../../components/common/PageHeader';
import Alert from '../../components/common/Alert';
import { date, money } from '../../utils/format';

export default function PolicyDetailsPage() {
  const { id } = useParams();
  const [policy, setPolicy] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/policies/${id}`)
      .then((response) => setPolicy(response.data.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load policy details'));
  }, [id]);

  return (
    <section>
      <PageHeader title="Policy Details" subtitle="Detailed view of a single policy record." />
      {error ? <Alert>{error}</Alert> : null}
      {!policy ? null : (
        <div className="card details-grid">
          <div><span className="muted small">Policy number</span><p>{policy.policyNumber}</p></div>
          <div><span className="muted small">Customer</span><p>{policy.customer?.fullName || 'Current customer'}</p></div>
          <div><span className="muted small">Type</span><p className="capitalize">{policy.type}</p></div>
          <div><span className="muted small">Status</span><p className="capitalize">{policy.status}</p></div>
          <div><span className="muted small">Coverage amount</span><p>{money(policy.coverageAmount)}</p></div>
          <div><span className="muted small">Premium</span><p>{money(policy.premium)}</p></div>
          <div><span className="muted small">Start date</span><p>{date(policy.startDate)}</p></div>
          <div><span className="muted small">End date</span><p>{date(policy.endDate)}</p></div>
          <div className="full-width"><span className="muted small">Notes</span><p>{policy.notes || 'No notes provided.'}</p></div>
        </div>
      )}
    </section>
  );
}
