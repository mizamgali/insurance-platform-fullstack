import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function linkClass({ isActive }) {
  return isActive ? 'nav-link active' : 'nav-link';
}

export default function AppShell() {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <Link to="/" className="brand">Insurance Platform</Link>
          <p className="muted small">Phase III Frontend Integration</p>
        </div>

        <nav className="nav-group">
          <NavLink to="/" end className={linkClass}>Dashboard</NavLink>
          <NavLink to="/profile" className={linkClass}>Profile</NavLink>
          <NavLink to="/notifications" className={linkClass}>Notifications</NavLink>

          {user?.role === 'customer' && (
            <>
              <NavLink to="/policies/my" className={linkClass}>My Policies</NavLink>
              <NavLink to="/claims/my" className={linkClass}>My Claims</NavLink>
              <NavLink to="/claims/create" className={linkClass}>Submit Claim</NavLink>
              <NavLink to="/payments/my" className={linkClass}>My Payments</NavLink>
              <NavLink to="/payments/create" className={linkClass}>Record Payment</NavLink>
            </>
          )}

          {(user?.role === 'admin' || user?.role === 'agent') && (
            <>
              <NavLink to="/policies" className={linkClass}>All Policies</NavLink>
              <NavLink to="/policies/create" className={linkClass}>Create Policy</NavLink>
              <NavLink to="/claims" className={linkClass}>All Claims</NavLink>
              <NavLink to="/payments" className={linkClass}>All Payments</NavLink>
            </>
          )}

          {user?.role === 'admin' && (
            <NavLink to="/admin/users" className={linkClass}>Manage Users</NavLink>
          )}
        </nav>
      </aside>

      <main className="content-area">
        <header className="topbar card">
          <div>
            <h1 className="page-title">Welcome, {user?.fullName}</h1>
            <p className="muted">Signed in as <strong>{user?.role}</strong></p>
          </div>
          <button className="button button-secondary" onClick={logout}>Logout</button>
        </header>

        <Outlet />
      </main>
    </div>
  );
}
