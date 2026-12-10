import { Inbox } from 'lucide-react';
export default function EmptyState({
  icon: Icon = Inbox,
  title,
  message,
  action
}) {
  return <div className="glass flex flex-col items-center rounded-3xl px-6 py-14 text-center">
      <div className="relative mb-5">
        <div className="absolute inset-0 rounded-full bg-indigo-500/30 blur-2xl" />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
          <Icon className="h-7 w-7 text-indigo-300" />
        </div>
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      {message && <p className="mt-1.5 max-w-sm text-sm text-slate-400">{message}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>;
}
