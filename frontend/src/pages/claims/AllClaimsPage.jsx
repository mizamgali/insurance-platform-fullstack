import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import PageHeader from '../../components/common/PageHeader';
import Alert from '../../components/common/Alert';
import EmptyState from '../../components/common/EmptyState';

export default function AllClaimsPage() {
  const [items, setItems] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  async function loadClaims() {
    try {
      const claimsResponse = await api.get('/claims');
      setItems(claimsResponse.data.data);
      try {
        const usersResponse = await api.get('/users');
        setUsers(usersResponse.data.data.filter((user) => user.role === 'agent'));
      } catch {
        setUsers([]);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load claims');
    }
  }

  useEffect(() => {
    loadClaims();
  }, []);

  async function updateClaim(claimId, payload) {
    setError('');
    try {
      await api.patch(`/claims/${claimId}/status`, payload);
      loadClaims();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update claim');
    }
  }

  return (
    <section>
      <PageHeader title="All Claims" subtitle="Admin and agent review queue for claim status updates." />
      {error ? <Alert>{error}</Alert> : null}
      {items.length === 0 ? <EmptyState message="No claims available." /> : (
        <div className="stack-gap">
          {items.map((claim) => (
            <div key={claim._id} className="card claim-grid">
              <div>
                <h3>{claim.claimNumber}</h3>
                <p className="muted small">Customer: {claim.customer?.fullName} • Policy: {claim.policy?.policyNumber}</p>
                <p>{claim.description}</p>
                <p className="muted small">Status: {claim.status.replace('_', ' ')} • Assigned: {claim.assignedAgent?.fullName || 'Unassigned'}</p>
                <Link to={`/documents/claim/${claim._id}`}>Open documents</Link>
              </div>
              <div className="inline-form">
                <select defaultValue={claim.status} onChange={(e) => updateClaim(claim._id, { status: e.target.value })}>
                  <option value="submitted">Submitted</option>
                  <option value="under_review">Under review</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
                {users.length > 0 ? (
                  <select defaultValue={claim.assignedAgent?._id || ''} onChange={(e) => updateClaim(claim._id, { assignedAgent: e.target.value || null })}>
                    <option value="">No agent</option>
                    {users.map((agent) => <option key={agent._id} value={agent._id}>{agent.fullName}</option>)}
                  </select>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
