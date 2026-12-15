import './Metric.css';

export function Metric({ value, label, note }) {
  return (
    <div className="metric">
      <p className="metric__value tabular-nums">{value}</p>
      <p className="metric__label">{label}</p>
      {note ? <p className="metric__note">{note}</p> : null}
    </div>
  );
}

export function MetricRow({ items = [], className = '' }) {
  if (!items || items.length === 0) return null;

  const classes = ['metric-row', className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {items.map((item, idx) => (
        <Metric
          key={`${item.label}-${idx}`}
          value={item.value}
          label={item.label}
          note={item.note}
        />
      ))}
    </div>
  );
}
