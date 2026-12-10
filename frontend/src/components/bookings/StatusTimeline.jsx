import { STATUS_STYLES } from '../ui/StatusBadge';
import { formatDateTime } from '../../utils/format';
export default function StatusTimeline({
  history = []
}) {
  if (!history.length) return null;
  return <ol className="relative space-y-4 border-l border-white/10 pl-5">
      {history.map((entry, i) => {
      const style = STATUS_STYLES[entry.status];
      return <li key={`${entry.status}-${i}`} className="relative">
            <span className={`absolute top-1 -left-[25px] h-2.5 w-2.5 rounded-full ring-4 ring-ink-900 ${style?.dot || 'bg-slate-500'}`} />
            <p className="text-sm font-medium text-white">{entry.status}</p>
            <p className="text-xs text-slate-400">
              {entry.note}
              {entry.changedBy?.name ? ` · ${entry.changedBy.name}` : ''}
            </p>
            <p className="text-[11px] text-slate-500">{formatDateTime(entry.changedAt)}</p>
          </li>;
    })}
    </ol>;
}
