export default function FullPageLoader({
  label = 'Loading'
}) {
  return <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4" role="status">
      <div className="h-12 w-12 rounded-full border-2 border-white/10 border-t-indigo-400 border-r-emerald-400" />
      <p className="text-sm text-slate-400">{label}…</p>
    </div>;
}
