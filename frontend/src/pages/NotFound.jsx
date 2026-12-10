import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
export default function NotFound() {
  return <PageTransition className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div style={{
      transformPerspective: 800
    }} className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-linear-to-br from-indigo-500 to-emerald-400 shadow-xl shadow-indigo-500/30">
        <Compass className="h-9 w-9 text-white" />
      </div>
      <p className="font-display text-7xl font-bold text-gradient">404</p>
      <h1 className="mt-2 text-2xl font-semibold">This page wandered off</h1>
      <p className="mt-2 max-w-sm text-sm text-slate-400">The page you are looking for does not exist or has been moved.</p>
      <Link to="/" className="btn btn-primary mt-8">
        Back to services
      </Link>
    </PageTransition>;
}
