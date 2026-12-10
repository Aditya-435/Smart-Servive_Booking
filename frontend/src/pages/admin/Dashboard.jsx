import { useEffect, useState } from 'react';
import { CalendarCheck2, CalendarClock, CheckCheck, Layers, RefreshCw } from 'lucide-react';
import { dashboardApi } from '../../api/endpoints';
import KpiCard from '../../components/admin/KpiCard';
import EmptyState from '../../components/ui/EmptyState';
export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const load = () => {
    setLoading(true);
    setError(null);
    dashboardApi.stats().then(res => setStats(res.data)).catch(err => setError(err.message)).finally(() => setLoading(false));
  };
  useEffect(() => {
    load();
  }, []);
  const kpis = stats ? [{
    label: 'Total services',
    value: stats.totalServices,
    caption: `${stats.activeServices} active`,
    icon: Layers
  }, {
    label: 'Total bookings',
    value: stats.totalBookings,
    caption: 'All bookings',
    icon: CalendarCheck2
  }, {
    label: 'Pending',
    value: stats.pendingBookings,
    caption: 'Awaiting approval',
    icon: CalendarClock
  }, {
    label: 'Confirmed',
    value: stats.confirmedBookings,
    caption: 'Approved bookings',
    icon: CheckCheck
  }, {
    label: 'Completed',
    value: stats.completedBookings,
    caption: 'Finished bookings',
    icon: CheckCheck
  }] : [];
  return <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">Overview of services and bookings</p>
        </div>
        <button onClick={load} disabled={loading} className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 disabled:opacity-50">
          <RefreshCw className="h-4 w-4" /> Refresh
        </button>
      </div>

      {error ? <div className="mt-6">
          <EmptyState icon={RefreshCw} title="Couldn't load dashboard" message={error} action={<button onClick={load} className="btn btn-primary">Try again</button>} />
        </div> : !stats ? <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {Array.from({
        length: 5
      }).map((_, i) => <div key={i} className="h-28 rounded-xl border border-slate-200 bg-white" />)}
        </div> : <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {kpis.map(item => <KpiCard key={item.label} {...item} />)}
        </div>}
    </div>;
}
