export interface Stat {
  label: string;
  value: string;
  note?: string;
  trend?: 'up' | 'down' | 'flat';
}

/** Row of headline numbers. `trend` only colours `note`; it never changes the value. */
export function Stats({ items }: { items: Stat[] }) {
  return (
    <dl className="ot-stats not-prose">
      {items.map((s) => (
        <div key={s.label} className="ot-stat">
          <dt>{s.label}</dt>
          <dd>{s.value}</dd>
          {s.note ? <p data-trend={s.trend ?? 'flat'}>{s.note}</p> : null}
        </div>
      ))}
    </dl>
  );
}
