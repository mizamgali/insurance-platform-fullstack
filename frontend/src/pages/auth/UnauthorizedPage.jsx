import { Link } from 'react-router-dom';

export default function UnauthorizedPage() {
  return (
    <div className="auth-page">
      <div className="card auth-card text-center">
        <h1>Access denied</h1>
        <p className="muted">Your role does not have permission to open this page.</p>
        <Link className="button" to="/">Back to dashboard</Link>
      </div>
    </div>
  );
}
