import { useEffect, useState } from 'react';
import api from '../../api/axios';
import PageHeader from '../../components/common/PageHeader';
import Alert from '../../components/common/Alert';
import EmptyState from '../../components/common/EmptyState';
import { date, money } from '../../utils/format';

export default function AllPaymentsPage() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/payments')
      .then((response) => setItems(response.data.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load payments'));
  }, []);

  return (
    <section>
      <PageHeader title="All Payments" subtitle="Administrative payment records across customers and policies." />
      {error ? <Alert>{error}</Alert> : null}
      {items.length === 0 ? <EmptyState message="No payments available." /> : (
        <div className="table-wrapper card">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Policy</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Method</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id}>
                  <td>{item.customer?.fullName}</td>
                  <td>{item.policy?.policyNumber}</td>
                  <td>{money(item.amount)}</td>
                  <td className="capitalize">{item.status}</td>
                  <td className="capitalize">{item.method.replace('_', ' ')}</td>
                  <td>{date(item.paymentDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
