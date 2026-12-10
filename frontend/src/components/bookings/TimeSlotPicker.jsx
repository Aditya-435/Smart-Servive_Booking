import { Clock } from 'lucide-react';
import { Skeleton } from '../ui/Skeleton';
export default function TimeSlotPicker({
  slots,
  value,
  onChange,
  loading
}) {
  if (loading) {
    return <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
        {Array.from({
        length: 10
      }).map((_, i) => <Skeleton key={i} className="h-11 rounded-xl" />)}
      </div>;
  }
  if (!slots.length) {
    return <p className="text-sm text-slate-500">Pick a date to see available times.</p>;
  }
  const availableCount = slots.filter(s => s.available).length;
  return <div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
        {slots.map(({
        slot,
        available,
        reason
      }) => {
        const selected = slot === value;
        return <button key={slot} type="button" disabled={!available} onClick={() => onChange(slot)} title={!available ? reason === 'past' ? 'This time has passed' : 'Already booked' : slot} aria-pressed={selected} className={`flex h-11 items-center justify-center gap-1.5 rounded-xl border text-sm font-medium transition ${selected ? 'border-indigo-400 bg-indigo-500/25 text-white shadow-lg shadow-indigo-500/20' : available ? 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-indigo-400/50 hover:bg-white/[0.07]' : 'cursor-not-allowed border-white/5 bg-transparent text-slate-600 line-through'}`}>
              <Clock className="h-3.5 w-3.5" />
              {slot}
            </button>;
      })}
      </div>
      <p className="mt-3 text-xs text-slate-500">
        {availableCount ? `${availableCount} slot${availableCount > 1 ? 's' : ''} available` : 'No slots left on this day — try another date.'}
      </p>
    </div>;
}
