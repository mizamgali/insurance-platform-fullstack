import { useEffect, useState } from 'react';
import api from '../../api/axios';
import PageHeader from '../../components/common/PageHeader';
import Alert from '../../components/common/Alert';
import EmptyState from '../../components/common/EmptyState';

export default function ManageUsersPage() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  async function loadUsers() {
    try {
      const response = await api.get('/users');
      setUsers(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load users');
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function updateRole(id, role) {
    try {
      await api.patch(`/users/${id}/role`, { role });
      loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update role');
    }
  }

  async function updateStatus(id, isActive) {
    try {
      await api.patch(`/users/${id}/status`, { isActive });
      loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    }
  }

  return (
    <section>
      <PageHeader title="Manage Users" subtitle="Admin-only page for role and account status management." />
      {error ? <Alert>{error}</Alert> : null}
      {users.length === 0 ? <EmptyState message="No users available." /> : (
        <div className="table-wrapper card">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.fullName}</td>
                  <td>{user.email}</td>
                  <td>
                    <select value={user.role} onChange={(e) => updateRole(user._id, e.target.value)}>
                      <option value="customer">Customer</option>
                      <option value="agent">Agent</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td>
                    <select value={String(user.isActive)} onChange={(e) => updateStatus(user._id, e.target.value === 'true')}>
                      <option value="true">Active</option>
                      <option value="false">Inactive</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
