export default function StatCard({ label, value, helper }) {
  return (
    <div className="card stat-card">
      <p className="muted small">{label}</p>
      <h3>{value}</h3>
      {helper ? <p className="muted small">{helper}</p> : null}
    </div>
  );
}
