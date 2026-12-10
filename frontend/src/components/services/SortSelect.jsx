import { ArrowUpDown, ChevronDown } from 'lucide-react';
export default function SortSelect({
  value,
  onChange,
  options,
  className = ''
}) {
  return <div className={`relative ${className}`}>
      <ArrowUpDown className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
      <select value={value} onChange={e => onChange(e.target.value)} aria-label="Sort services" className="input h-11 w-full cursor-pointer appearance-none rounded-2xl pr-10 pl-10 sm:h-12">
        {options.map(o => <option key={o.value} value={o.value}>
            {o.label}
          </option>)}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
    </div>;
}
