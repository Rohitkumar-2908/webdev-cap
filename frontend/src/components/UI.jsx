export function StatusPill({ value }) {
  const label = String(value || '').replace(/_/g, ' ');
  return <span className={`status-pill status-${String(value || '').toLowerCase()}`}>{label}</span>;
}

export function Loading({ label = 'Loading your placement desk…' }) {
  return <div className="loading"><span className="spinner" />{label}</div>;
}

export function EmptyState({ eyebrow = 'Nothing here yet', title, children, action }) {
  return <div className="empty-state"><span className="eyebrow">{eyebrow}</span><h3>{title}</h3>{children && <p>{children}</p>}{action}</div>;
}

export function FormMessage({ error, success }) {
  if (!error && !success) return null;
  return <div className={`form-message ${error ? 'is-error' : 'is-success'}`}>{error || success}</div>;
}

export function Icon({ name }) {
  const paths = { arrow: 'M5 12h14M13 6l6 6-6 6', plus: 'M12 5v14M5 12h14', check: 'M5 12l4 4L19 6', chart: 'M5 19V9m5 10V5m5 14v-7m5 7V3', user: 'M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8', briefcase: 'M4 7h16v13H4zM8 7V4h8v3', grid: 'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z' };
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name] || paths.grid} /></svg>;
}
