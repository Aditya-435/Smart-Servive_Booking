import { useState } from 'react';
import { CalendarDays, ChevronDown, Clock, IndianRupee, StickyNote, XCircle } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import StatusBadge from '../ui/StatusBadge';
import StatusTimeline from './StatusTimeline';
import { formatBookingDate, formatDateTime, formatDuration, formatPrice } from '../../utils/format';
export default function BookingCard({
  booking,
  onCancel
}) {
  const [expanded, setExpanded] = useState(false);
  const snap = booking.serviceSnapshot || {};
  const name = booking.service?.name || snap.name;
  const canCancel = booking.status === 'Pending';
  return <article className="glass overflow-hidden rounded-3xl">
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
        <SmartImage src={booking.service?.imageUrl} alt={name} className="h-36 w-full shrink-0 rounded-2xl sm:h-20 sm:w-28" sizes="(min-width: 640px) 112px, 100vw" />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-base font-semibold">{name}</h3>
            <StatusBadge status={booking.status} size="sm" />
          </div>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-slate-400">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-indigo-300" />
              {formatBookingDate(booking.bookingDate)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-indigo-300" />
              {booking.timeSlot} · {formatDuration(snap.duration)}
            </span>
            <span className="flex items-center gap-1.5">
              <IndianRupee className="h-4 w-4 text-emerald-300" />
              {formatPrice(snap.price)}
            </span>
          </div>
        </div>

        <div className="flex gap-2 sm:flex-col sm:items-end lg:flex-row lg:items-center">
          {canCancel && <button onClick={() => onCancel(booking)} className="btn btn-danger btn-sm flex-1 sm:flex-none">
              <XCircle className="h-4 w-4" /> Cancel
            </button>}
          <button onClick={() => setExpanded(v => !v)} className="btn btn-ghost btn-sm flex-1 sm:flex-none" aria-expanded={expanded}>
            Details
            <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      <>
        {expanded && <div className="overflow-hidden">
            <div className="grid gap-6 border-t border-white/5 bg-white/[0.02] p-5 sm:grid-cols-2">
              <div className="space-y-3 text-sm">
                <p className="label">Booking details</p>
                <dl className="grid grid-cols-[110px_1fr] gap-y-2">
                  <dt className="text-slate-500">Booking ID</dt>
                  <dd className="truncate font-mono text-xs text-slate-300">{booking._id}</dd>
                  <dt className="text-slate-500">Category</dt>
                  <dd className="text-slate-300">{snap.category || '—'}</dd>
                  <dt className="text-slate-500">Requested</dt>
                  <dd className="text-slate-300">{formatDateTime(booking.createdAt)}</dd>
                </dl>
                {booking.notes && <div className="flex gap-2 rounded-xl bg-white/[0.03] p-3 text-slate-300">
                    <StickyNote className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <span>{booking.notes}</span>
                  </div>}
              </div>
              <div>
                <p className="label mb-3">Status history</p>
                <StatusTimeline history={booking.statusHistory} />
              </div>
            </div>
          </div>}
      </>
    </article>;
}
