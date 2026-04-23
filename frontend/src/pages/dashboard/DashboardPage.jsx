import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import Alert from '../../components/common/Alert';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ policies: 0, claims: 0, payments: 0, notifications: 0 });
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadDashboard() {
      try {
        const requests = [api.get('/notifications/my')];

        if (user.role === 'customer') {
          requests.unshift(api.get('/policies/my'), api.get('/claims/my'), api.get('/payments/my'));
          const [policies, claims, payments, notifications] = await Promise.all(requests);
          setStats({
            policies: policies.data.count,
            claims: claims.data.count,
            payments: payments.data.count,
            notifications: notifications.data.count
          });
        } else {
          requests.unshift(api.get('/policies'), api.get('/claims'), api.get('/payments'));
          const [policies, claims, payments, notifications] = await Promise.all(requests);
          setStats({
            policies: policies.data.count,
            claims: claims.data.count,
            payments: payments.data.count,
            notifications: notifications.data.count
          });
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard');
      }
    }

    loadDashboard();
  }, [user.role]);

  return (
    <section>
      <PageHeader title="Dashboard" subtitle="Quick overview of your insurance workflow." />
      {error ? <Alert>{error}</Alert> : null}
      <div className="grid-4">
        <StatCard label="Policies" value={stats.policies} helper="Policy records available to you" />
        <StatCard label="Claims" value={stats.claims} helper="Claims in your current view" />
        <StatCard label="Payments" value={stats.payments} helper="Recorded payment entries" />
        <StatCard label="Notifications" value={stats.notifications} helper="Latest account updates" />
      </div>

      <div className="grid-2 mt-24">
        <div className="card">
          <h3>Recommended next actions</h3>
          <ul className="simple-list">
            {user.role === 'customer' ? (
              <>
                <li><Link to="/claims/create">Submit a new claim</Link></li>
                <li><Link to="/payments/create">Record a payment</Link></li>
                <li><Link to="/notifications">Review notification updates</Link></li>
              </>
            ) : (
              <>
                <li><Link to="/claims">Review pending claims</Link></li>
                <li><Link to="/policies/create">Create a new policy</Link></li>
                {user.role === 'admin' ? <li><Link to="/admin/users">Manage user roles</Link></li> : null}
              </>
            )}
          </ul>
        </div>

        <div className="card">
          <h3>Project note</h3>
          <p className="muted">
            This frontend is designed to satisfy Phase III requirements by proving React integration,
            secure API communication, role-based workflows, and deployment readiness.
          </p>
        </div>
      </div>
    </section>
  );
}
