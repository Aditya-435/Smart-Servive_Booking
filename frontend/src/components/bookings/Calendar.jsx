import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { toDateKey } from '../../utils/format';
const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
export default function Calendar({
  value,
  onChange,
  minDate,
  maxDate
}) {
  const initial = value ? new Date(`${value}T00:00:00`) : new Date();
  const [view, setView] = useState({
    year: initial.getFullYear(),
    month: initial.getMonth()
  });
  const [direction, setDirection] = useState(0);
  const minKey = toDateKey(minDate);
  const maxKey = toDateKey(maxDate);
  const todayKey = toDateKey(new Date());
  const days = useMemo(() => {
    const first = new Date(view.year, view.month, 1);
    const offset = (first.getDay() + 6) % 7;
    const count = new Date(view.year, view.month + 1, 0).getDate();
    const cells = Array.from({
      length: offset
    }, () => null);
    for (let d = 1; d <= count; d += 1) cells.push(new Date(view.year, view.month, d));
    return cells;
  }, [view]);
  const shift = delta => {
    setDirection(delta);
    setView(({
      year,
      month
    }) => {
      const next = new Date(year, month + delta, 1);
      return {
        year: next.getFullYear(),
        month: next.getMonth()
      };
    });
  };
  const monthStartKey = toDateKey(new Date(view.year, view.month, 1));
  const monthEndKey = toDateKey(new Date(view.year, view.month + 1, 0));
  const canPrev = monthStartKey > minKey;
  const canNext = monthEndKey < maxKey;
  const label = new Date(view.year, view.month, 1).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric'
  });
  return <div className="glass rounded-3xl p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <button type="button" onClick={() => shift(-1)} disabled={!canPrev} className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 transition hover:bg-white/10 disabled:opacity-30" aria-label="Previous month">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <p className="font-display font-semibold text-white">{label}</p>
        <button type="button" onClick={() => shift(1)} disabled={!canNext} className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 transition hover:bg-white/10 disabled:opacity-30" aria-label="Next month">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mb-2 grid grid-cols-7 text-center text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
        {WEEKDAYS.map(d => <span key={d}>{d}</span>)}
      </div>

      <div className="relative overflow-hidden">
        <>
          <div key={`${view.year}-${view.month}`} custom={direction} className="grid grid-cols-7 gap-1.5">
            {days.map((date, i) => {
            if (!date) return <span key={`blank-${i}`} />;
            const key = toDateKey(date);
            const disabled = key < minKey || key > maxKey;
            const selected = key === value;
            const isToday = key === todayKey;
            return <button key={key} type="button" disabled={disabled} onClick={() => onChange(key)} aria-pressed={selected} aria-label={date.toDateString()} className={`relative flex aspect-square items-center justify-center rounded-xl text-sm font-medium transition ${selected ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/40' : disabled ? 'cursor-not-allowed text-slate-700' : 'text-slate-200 hover:bg-white/10'}`}>
                  {date.getDate()}
                  {isToday && !selected && <span className="absolute bottom-1.5 h-1 w-1 rounded-full bg-emerald-400" />}
                </button>;
          })}
          </div>
        </>
      </div>
    </div>;
}
