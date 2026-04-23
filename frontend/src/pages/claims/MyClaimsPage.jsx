import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import PageHeader from '../../components/common/PageHeader';
import Alert from '../../components/common/Alert';
import EmptyState from '../../components/common/EmptyState';
import { date, money } from '../../utils/format';

export default function MyClaimsPage() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/claims/my')
      .then((response) => setItems(response.data.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load claims'));
  }, []);

  return (
    <section>
      <PageHeader title="My Claims" subtitle="Claims submitted by the logged-in customer." action={<Link className="button" to="/claims/create">Submit claim</Link>} />
      {error ? <Alert>{error}</Alert> : null}
      {items.length === 0 ? <EmptyState message="No claims have been submitted yet." /> : (
        <div className="table-wrapper card">
          <table>
            <thead>
              <tr>
                <th>Claim #</th>
                <th>Policy</th>
                <th>Status</th>
                <th>Incident date</th>
                <th>Amount</th>
                <th>Documents</th>
              </tr>
            </thead>
            <tbody>
              {items.map((claim) => (
                <tr key={claim._id}>
                  <td>{claim.claimNumber}</td>
                  <td>{claim.policy?.policyNumber}</td>
                  <td className="capitalize">{claim.status.replace('_', ' ')}</td>
                  <td>{date(claim.incidentDate)}</td>
                  <td>{money(claim.amountRequested)}</td>
                  <td><Link to={`/documents/claim/${claim._id}`}>Open</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
