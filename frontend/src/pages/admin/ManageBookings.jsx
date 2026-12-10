import { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarSearch, Check, ChevronLeft, ChevronRight, Eye, RefreshCw, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { bookingApi } from '../../api/endpoints';
import useDebounce from '../../hooks/useDebounce';
import BookingDetailsModal from '../../components/admin/BookingDetailsModal';
import StatusSelect from '../../components/admin/StatusSelect';
import CategoryPills from '../../components/services/CategoryPills';
import SearchBar from '../../components/services/SearchBar';
import StatusBadge from '../../components/ui/StatusBadge';
import EmptyState from '../../components/ui/EmptyState';
import { RowSkeleton } from '../../components/ui/Skeleton';
import PageTransition from '../../components/ui/PageTransition';
import { BOOKING_STATUSES } from '../../utils/constants';
import { formatBookingDate, formatPrice } from '../../utils/format';
const TABS = ['All', ...BOOKING_STATUSES];
const PAGE_SIZE = 10;
export default function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [counts, setCounts] = useState({});
  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    total: 0
  });
  const [status, setStatus] = useState('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [selected, setSelected] = useState(null);
  const debouncedSearch = useDebounce(search, 350);
  const requestId = useRef(0);
  const load = useCallback(() => {
    const id = ++requestId.current;
    setLoading(true);
    setError(null);
    bookingApi.all({
      status,
      search: debouncedSearch || undefined,
      page,
      limit: PAGE_SIZE
    }).then(res => {
      if (id !== requestId.current) return;
      setBookings(res.data);
      setCounts(res.counts);
      setPagination(res.pagination);
    }).catch(err => id === requestId.current && setError(err.message)).finally(() => id === requestId.current && setLoading(false));
  }, [status, debouncedSearch, page]);
  useEffect(load, [load]);
  useEffect(() => setPage(1), [status, debouncedSearch]);
  const changeStatus = async (booking, next) => {
    if (next === booking.status) return;
    setBusyId(booking._id);
    try {
      const res = await bookingApi.updateStatus(booking._id, next);
      toast.success(res.message);
      setSelected(cur => cur && cur._id === booking._id ? res.data : cur);
      load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusyId(null);
    }
  };
  const openDetails = booking => {
    setSelected(booking);
    bookingApi.get(booking._id).then(res => setSelected(cur => cur && cur._id === booking._id ? res.data : cur)).catch(() => {});
  };
  return <PageTransition>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Bookings</h1>
          <p className="mt-1 text-sm text-slate-600">Approve, reject and track every customer booking.</p>
        </div>
        <button onClick={load} className="btn btn-ghost" disabled={loading}>
          <RefreshCw className={`h-4 w-4 ${loading ? '' : ''}`} /> Refresh
        </button>
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <SearchBar value={search} onChange={setSearch} loading={loading && Boolean(search)} placeholder="Search by customer name, email or service…" className="max-w-lg" />
        <CategoryPills options={TABS} value={status} onChange={setStatus} counts={counts} animated={false} />
      </div>

      <div className="mt-6">
        {loading && !bookings.length ? <RowSkeleton rows={6} /> : error ? <EmptyState icon={RefreshCw} title="Couldn't load bookings" message={error} action={<button className="btn btn-primary" onClick={load}>Try again</button>} /> : bookings.length === 0 ? <EmptyState icon={CalendarSearch} title="No bookings found" message="Nothing matches the current filters." /> : <div className={`transition-opacity ${loading ? 'opacity-60' : ''}`}>
            
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white xl:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 text-xs tracking-wider text-slate-500 uppercase">
                  <tr>
                    <th className="px-5 py-3.5 font-medium">Customer</th>
                    <th className="px-5 py-3.5 font-medium">Service</th>
                    <th className="px-5 py-3.5 font-medium">Schedule</th>
                    <th className="px-5 py-3.5 font-medium">Status</th>
                    <th className="px-5 py-3.5 font-medium">Update</th>
                    <th className="px-5 py-3.5 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookings.map(b => <tr key={b._id} className="hover:bg-slate-50">
                      <td className="px-5 py-3">
                        <p className="font-medium text-slate-900">{b.user?.name || 'Deleted user'}</p>
                        <p className="text-xs text-slate-500">{b.user?.email}</p>
                      </td>
                      <td className="px-5 py-3">
                        <p className="text-slate-200">{b.serviceSnapshot?.name}</p>
                        <p className="text-xs text-slate-500">{formatPrice(b.serviceSnapshot?.price)}</p>
                      </td>
                      <td className="px-5 py-3">
                        <p className="text-slate-200">{formatBookingDate(b.bookingDate)}</p>
                        <p className="text-xs text-slate-500">{b.timeSlot}</p>
                      </td>
                      <td className="px-5 py-3">
                        <StatusBadge status={b.status} size="sm" />
                      </td>
                      <td className="px-5 py-3">
                        <StatusSelect booking={b} onChange={changeStatus} disabled={busyId === b._id} />
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          {b.status === 'Pending' && <>
                              <button onClick={() => changeStatus(b, 'Confirmed')} disabled={busyId === b._id} className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400/20 disabled:opacity-40" title="Approve" aria-label="Approve booking">
                                <Check className="h-4 w-4" />
                              </button>
                              <button onClick={() => changeStatus(b, 'Cancelled')} disabled={busyId === b._id} className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-400/10 text-rose-300 hover:bg-rose-400/20 disabled:opacity-40" title="Reject" aria-label="Reject booking">
                                <X className="h-4 w-4" />
                              </button>
                            </>}
                          <button onClick={() => openDetails(b)} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 hover:bg-white/10 hover:text-slate-900" title="View details" aria-label="View booking details">
                            <Eye className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>

            
            <div className="grid gap-3 sm:grid-cols-2 xl:hidden">
              {bookings.map(b => <div key={b._id} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-900">{b.serviceSnapshot?.name}</p>
                      <p className="truncate text-xs text-slate-500">
                        {b.user?.name || 'Deleted user'} · {b.user?.email}
                      </p>
                    </div>
                    <StatusBadge status={b.status} size="sm" />
                  </div>
                  <p className="text-sm text-slate-700">
                    {formatBookingDate(b.bookingDate)} · {b.timeSlot} · {formatPrice(b.serviceSnapshot?.price)}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="min-w-[140px] flex-1">
                      <StatusSelect booking={b} onChange={changeStatus} disabled={busyId === b._id} />
                    </div>
                    {b.status === 'Pending' && <>
                        <button className="btn btn-emerald btn-sm" disabled={busyId === b._id} onClick={() => changeStatus(b, 'Confirmed')}>
                          <Check className="h-3.5 w-3.5" /> Approve
                        </button>
                        <button className="btn btn-danger btn-sm" disabled={busyId === b._id} onClick={() => changeStatus(b, 'Cancelled')}>
                          <X className="h-3.5 w-3.5" /> Reject
                        </button>
                      </>}
                    <button className="btn btn-ghost btn-sm" onClick={() => openDetails(b)} aria-label="View details">
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>)}
            </div>

            
            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
              <span>
                Page {pagination.page} of {pagination.pages} · {pagination.total} booking{pagination.total === 1 ? '' : 's'}
              </span>
              <div className="flex gap-2">
                <button className="btn btn-ghost btn-sm" disabled={page <= 1 || loading} onClick={() => setPage(p => p - 1)}>
                  <ChevronLeft className="h-4 w-4" /> Prev
                </button>
                <button className="btn btn-ghost btn-sm" disabled={page >= pagination.pages || loading} onClick={() => setPage(p => p + 1)}>
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>}
      </div>

      <BookingDetailsModal booking={selected} onClose={() => setSelected(null)} onStatusChange={changeStatus} busy={Boolean(selected) && busyId === selected?._id} />
    </PageTransition>;
}
