import { useAuth } from '../../context/AuthContext';
import PageHeader from '../../components/common/PageHeader';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <section>
      <PageHeader title="Profile" subtitle="Authenticated account information from the backend session." />
      <div className="card details-grid">
        <div>
          <span className="muted small">Full name</span>
          <p>{user?.fullName}</p>
        </div>
        <div>
          <span className="muted small">Email</span>
          <p>{user?.email}</p>
        </div>
        <div>
          <span className="muted small">Role</span>
          <p className="capitalize">{user?.role}</p>
        </div>
        <div>
          <span className="muted small">User ID</span>
          <p>{user?._id}</p>
        </div>
      </div>
    </section>
  );
}
