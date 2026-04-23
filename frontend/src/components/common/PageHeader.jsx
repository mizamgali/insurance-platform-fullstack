export default function PageHeader({ title, subtitle, action }) {
  return (
    <div className="page-header card">
      <div>
        <h2>{title}</h2>
        {subtitle ? <p className="muted">{subtitle}</p> : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}
