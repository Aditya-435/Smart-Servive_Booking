import { Loader2, Search, X } from 'lucide-react';
export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search…',
  loading = false,
  className = ''
}) {
  return <div className={`relative ${className}`}>
      <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-500" />
      <input type="search" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} className="input h-12 rounded-2xl pr-11 pl-11 [&::-webkit-search-cancel-button]:hidden" />
      <span className="absolute top-1/2 right-3 -translate-y-1/2">
        {loading ? <Loader2 className="h-4 w-4 animate-spin text-indigo-300" /> : value && <button type="button" onClick={() => onChange('')} className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-slate-300 hover:bg-white/20" aria-label="Clear search">
              <X className="h-3.5 w-3.5" />
            </button>}
      </span>
    </div>;
}
