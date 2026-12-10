import StatusBadge, { STATUS_STYLES } from '../ui/StatusBadge';
export default function StatusBreakdown({
  counts,
  total,
  statuses = ['Pending', 'Confirmed', 'Completed']
}) {
  return <div>
      <div className="flex h-2 w-full overflow-hidden rounded-full bg-slate-100">
        {total > 0 && statuses.map(status => {
        const count = counts[status] || 0;
        const pct = count / total * 100;
        return pct > 0 ? <div key={status} style={{
          width: `${pct}%`
        }} className={`h-full ${STATUS_STYLES[status].bar}`} title={`${status}: ${count} (${Math.round(pct)}%)`} /> : null;
      })}
      </div>
      <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {statuses.map(status => <li key={status} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
            <StatusBadge status={status} size="sm" />
            <span className="text-sm text-slate-700">
              <strong>{counts[status] || 0}</strong>
              <span className="ml-1 text-xs text-slate-500">
                {total ? `${Math.round((counts[status] || 0) / total * 100)}%` : '0%'}
              </span>
            </span>
          </li>)}
      </ul>
    </div>;
}
