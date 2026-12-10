import { Check, Loader2, Mail, StickyNote, User, X } from 'lucide-react';
import Modal from '../ui/Modal';
import SmartImage from '../ui/SmartImage';
import StatusBadge from '../ui/StatusBadge';
import StatusTimeline from '../bookings/StatusTimeline';
import StatusSelect from './StatusSelect';
import { formatBookingDate, formatDateTime, formatDuration, formatPrice } from '../../utils/format';
export default function BookingDetailsModal({
  booking,
  onClose,
  onStatusChange,
  busy
}) {
  const snap = booking?.serviceSnapshot || {};
  return <Modal open={Boolean(booking)} onClose={onClose} title="Booking details" subtitle={booking?._id} size="lg">
      {booking && <div className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row">
            <SmartImage src={booking.service?.imageUrl} alt={snap.name} className="h-32 w-full rounded-2xl sm:w-44" sizes="(min-width: 640px) 176px, 100vw" priority />
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold">{booking.service?.name || snap.name}</h3>
                <StatusBadge status={booking.status} />
              </div>
              <p className="mt-1 text-sm text-slate-400">{snap.category}</p>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                <div className="rounded-xl bg-white/[0.03] p-3">
                  <p className="text-[11px] text-slate-500 uppercase">Date</p>
                  <p className="text-white">{formatBookingDate(booking.bookingDate)}</p>
                </div>
                <div className="rounded-xl bg-white/[0.03] p-3">
                  <p className="text-[11px] text-slate-500 uppercase">Time</p>
                  <p className="text-white">
                    {booking.timeSlot} · {formatDuration(snap.duration)}
                  </p>
                </div>
                <div className="rounded-xl bg-white/[0.03] p-3">
                  <p className="text-[11px] text-slate-500 uppercase">Price</p>
                  <p className="text-white">{formatPrice(snap.price)}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-3">
              <p className="label">Customer</p>
              <p className="flex items-center gap-2 text-sm text-white">
                <User className="h-4 w-4 text-indigo-300" /> {booking.user?.name || 'Deleted user'}
              </p>
              {booking.user?.email && <a href={`mailto:${booking.user.email}`} className="flex items-center gap-2 text-sm text-slate-300 hover:text-white">
                  <Mail className="h-4 w-4 text-indigo-300" /> {booking.user.email}
                </a>}
              <p className="text-xs text-slate-500">Requested {formatDateTime(booking.createdAt)}</p>
              {booking.notes && <div className="flex gap-2 rounded-xl bg-white/[0.03] p-3 text-sm text-slate-300">
                  <StickyNote className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  {booking.notes}
                </div>}
            </div>
            <div>
              <p className="label mb-3">Status history</p>
              <StatusTimeline history={booking.statusHistory} />
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/5 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <StatusSelect booking={booking} onChange={onStatusChange} disabled={busy} />
            {booking.status === 'Pending' && <div className="flex gap-2">
                <button className="btn btn-danger" disabled={busy} onClick={() => onStatusChange(booking, 'Cancelled')}>
                  <X className="h-4 w-4" /> Reject
                </button>
                <button className="btn btn-emerald" disabled={busy} onClick={() => onStatusChange(booking, 'Confirmed')}>
                  {busy ? <Loader2 className="h-4 w-4 " /> : <Check className="h-4 w-4" />} Approve
                </button>
              </div>}
          </div>
        </div>}
    </Modal>;
}
