import { useEffect, useState } from 'react';
import api from '../../api/axios';
import PageHeader from '../../components/common/PageHeader';
import Alert from '../../components/common/Alert';
import EmptyState from '../../components/common/EmptyState';
import { date } from '../../utils/format';

export default function NotificationsPage() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  async function loadNotifications() {
    try {
      const response = await api.get('/notifications/my');
      setItems(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load notifications');
    }
  }

  useEffect(() => {
    loadNotifications();
  }, []);

  async function markRead(id) {
    try {
      await api.patch(`/notifications/${id}/read`);
      loadNotifications();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not mark notification as read');
    }
  }

  return (
    <section>
      <PageHeader title="Notifications" subtitle="System messages related to claims and status updates." />
      {error ? <Alert>{error}</Alert> : null}
      {items.length === 0 ? <EmptyState message="No notifications yet." /> : (
        <div className="stack-gap">
          {items.map((item) => (
            <div className="card notification-card" key={item._id}>
              <div>
                <p>{item.message}</p>
                <p className="muted small">{item.type} • {date(item.createdAt)}</p>
              </div>
              {!item.isRead ? <button className="button button-secondary" onClick={() => markRead(item._id)}>Mark read</button> : <span className="badge">Read</span>}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
