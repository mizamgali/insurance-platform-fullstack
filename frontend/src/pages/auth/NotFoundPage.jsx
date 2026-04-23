import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="auth-page">
      <div className="card auth-card text-center">
        <h1>Page not found</h1>
        <p className="muted">The page you requested does not exist.</p>
        <Link className="button" to="/">Go home</Link>
      </div>
    </div>
  );
}
