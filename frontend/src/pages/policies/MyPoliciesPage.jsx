import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import PageHeader from '../../components/common/PageHeader';
import Alert from '../../components/common/Alert';
import EmptyState from '../../components/common/EmptyState';
import { date, money } from '../../utils/format';

export default function MyPoliciesPage() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/policies/my')
      .then((response) => setItems(response.data.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load policies'));
  }, []);

  return (
    <section>
      <PageHeader title="My Policies" subtitle="Policies assigned to the currently logged-in customer." />
      {error ? <Alert>{error}</Alert> : null}
      {items.length === 0 ? <EmptyState message="No policies found for this account." /> : (
        <div className="table-wrapper card">
          <table>
            <thead>
              <tr>
                <th>Policy #</th>
                <th>Type</th>
                <th>Status</th>
                <th>Premium</th>
                <th>End date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((policy) => (
                <tr key={policy._id}>
                  <td>{policy.policyNumber}</td>
                  <td className="capitalize">{policy.type}</td>
                  <td className="capitalize">{policy.status}</td>
                  <td>{money(policy.premium)}</td>
                  <td>{date(policy.endDate)}</td>
                  <td><Link to={`/policies/${policy._id}`}>Open</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
