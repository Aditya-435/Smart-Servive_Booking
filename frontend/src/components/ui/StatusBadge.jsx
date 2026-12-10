import { CheckCircle2, CircleDashed, Clock3, XCircle } from 'lucide-react';
export const STATUS_STYLES = {
  Pending: {
    icon: Clock3,
    badge: 'bg-amber-400/10 text-amber-300 ring-amber-400/30',
    dot: 'bg-amber-400',
    bar: 'bg-amber-400'
  },
  Confirmed: {
    icon: CheckCircle2,
    badge: 'bg-sky-400/10 text-sky-300 ring-sky-400/30',
    dot: 'bg-sky-400',
    bar: 'bg-sky-400'
  },
  Completed: {
    icon: CheckCircle2,
    badge: 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/30',
    dot: 'bg-emerald-400',
    bar: 'bg-emerald-400'
  },
  Cancelled: {
    icon: XCircle,
    badge: 'bg-rose-400/10 text-rose-300 ring-rose-400/30',
    dot: 'bg-rose-400',
    bar: 'bg-rose-400'
  }
};
export default function StatusBadge({
  status,
  size = 'md'
}) {
  const style = STATUS_STYLES[status];
  const Icon = style?.icon || CircleDashed;
  const sizing = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';
  return <span className={`inline-flex items-center gap-1.5 rounded-full font-semibold ring-1 ring-inset ${sizing} ${style?.badge || 'bg-white/5 text-slate-300 ring-white/10'}`}>
      <Icon className={size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
      {status}
    </span>;
}
