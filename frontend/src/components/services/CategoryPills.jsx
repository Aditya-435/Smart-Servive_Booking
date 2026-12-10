export default function CategoryPills({
  options,
  value,
  onChange,
  counts,
  layoutId = 'pill',
  animated = true
}) {
  return <div className="scrollbar-thin -mx-4 flex snap-x scroll-px-4 gap-2 overflow-x-auto px-4 py-1.5 mask-[linear-gradient(to_right,black_85%,transparent)] sm:mx-0 sm:px-0.5 sm:mask-none [&::-webkit-scrollbar]:hidden" role="tablist">
      {options.map(opt => {
      const active = opt === value;
      return <button key={opt} role="tab" aria-selected={active} onClick={() => onChange(opt)} className={`relative min-w-16 shrink-0 snap-start rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition ${active ? 'text-white' : 'text-slate-600 hover:text-slate-900'}`}>
            {active && (animated ? <span className="absolute inset-0 rounded-full bg-indigo-500/25 ring-1 ring-indigo-400/40" /> : <span className="absolute inset-0 rounded-full bg-slate-800" />)}
            {!active && <span className="absolute inset-0 rounded-full border border-slate-200 bg-white" />}
            <span className="relative flex items-center gap-2">
              {opt}
              {counts && counts[opt] !== undefined && <span className={`rounded-full px-1.5 text-[11px] tabular-nums ${active ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  {counts[opt]}
                </span>}
            </span>
          </button>;
    })}
    </div>;
}
