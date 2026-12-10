import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarPlus, CalendarX2, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { bookingApi } from '../api/endpoints';
import BookingCard from '../components/bookings/BookingCard';
import CategoryPills from '../components/services/CategoryPills';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import EmptyState from '../components/ui/EmptyState';
import PageTransition from '../components/ui/PageTransition';
import { RowSkeleton } from '../components/ui/Skeleton';
import { BOOKING_STATUSES } from '../utils/constants';
import { formatBookingDate } from '../utils/format';
const TABS = ['All', ...BOOKING_STATUSES];
export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState('All');
  const [toCancel, setToCancel] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const load = () => {
    setLoading(true);
    setError(null);
    bookingApi.mine().then(res => setBookings(res.data)).catch(err => setError(err.message)).finally(() => setLoading(false));
  };
  useEffect(load, []);
  const counts = useMemo(() => {
    const c = {
      All: bookings.length
    };
    BOOKING_STATUSES.forEach(s => {
      c[s] = bookings.filter(b => b.status === s).length;
    });
    return c;
  }, [bookings]);
  const visible = tab === 'All' ? bookings : bookings.filter(b => b.status === tab);
  const confirmCancel = async () => {
    setCancelling(true);
    try {
      const res = await bookingApi.cancel(toCancel._id);
      setBookings(list => list.map(b => b._id === res.data._id ? res.data : b));
      toast.success('Booking cancelled');
      setToCancel(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setCancelling(false);
    }
  };
  return <PageTransition className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-wider text-emerald-300 uppercase">Your history</p>
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">My bookings</h1>
          <p className="mt-2 text-sm text-slate-400">Track status and manage your appointments.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={load} className="btn btn-ghost" disabled={loading} aria-label="Refresh bookings">
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <Link to="/#services" className="btn btn-primary">
            <CalendarPlus className="h-4 w-4" /> New booking
          </Link>
        </div>
      </div>

      <div className="mt-8">
        <CategoryPills options={TABS} value={tab} onChange={setTab} counts={counts} layoutId="booking-tab" />
      </div>

      <div className="mt-6 space-y-4">
        {loading && !bookings.length ? <RowSkeleton rows={4} /> : error ? <EmptyState icon={RefreshCw} title="Couldn't load your bookings" message={error} action={<button className="btn btn-primary" onClick={load}>
                Try again
              </button>} /> : visible.length === 0 ? <EmptyState icon={CalendarX2} title={tab === 'All' ? 'No bookings yet' : `No ${tab.toLowerCase()} bookings`} message={tab === 'All' ? 'Book your first service and it will show up here.' : 'Try another filter.'} action={tab === 'All' && <Link to="/#services" className="btn btn-primary">
                  Browse services
                </Link>} /> : <>
            {visible.map(b => <BookingCard key={b._id} booking={b} onCancel={setToCancel} />)}
          </>}
      </div>

      <ConfirmDialog open={Boolean(toCancel)} onClose={() => setToCancel(null)} onConfirm={confirmCancel} loading={cancelling} title="Cancel this booking?" confirmLabel="Yes, cancel" message={toCancel && `Your ${toCancel.serviceSnapshot?.name} booking on ${formatBookingDate(toCancel.bookingDate)} at ${toCancel.timeSlot} will be cancelled. This cannot be undone.`} />
    </PageTransition>;
}
