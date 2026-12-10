import PageTransition from '../ui/PageTransition';
export default function AuthShell({
  icon: Icon,
  title,
  subtitle,
  children,
  footer
}) {
  return <PageTransition className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="relative w-full max-w-md">
        <div className="absolute -inset-px rounded-[28px] bg-linear-to-br from-indigo-500/40 via-transparent to-emerald-400/30 blur-sm" />
        <div style={{
        transformPerspective: 1200
      }} className="glass-strong relative rounded-[28px] p-7 shadow-2xl shadow-black/40 sm:p-9">
          <div className="mb-7 text-center">
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/30">
              <Icon className="h-5 w-5 text-white" />
            </span>
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="mt-1.5 text-sm text-slate-400">{subtitle}</p>
          </div>
          {children}
          {footer && <div className="mt-6 text-center text-sm text-slate-400">{footer}</div>}
        </div>
      </div>
    </PageTransition>;
}
