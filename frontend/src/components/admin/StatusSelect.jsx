import { BOOKING_STATUSES, STATUS_TRANSITIONS } from '../../utils/constants';
export default function StatusSelect({
  booking,
  onChange,
  disabled
}) {
  const allowed = STATUS_TRANSITIONS[booking.status] || [];
  const final = allowed.length === 0;
  return <select value={booking.status} disabled={disabled || final} onChange={e => onChange(booking, e.target.value)} className="input h-9 w-full cursor-pointer py-0 text-xs sm:w-40" aria-label="Update booking status" title={final ? `${booking.status} is a final state` : 'Change status'}>
      {BOOKING_STATUSES.map(s => <option key={s} value={s} disabled={s !== booking.status && !allowed.includes(s)}>
          {s}
        </option>)}
    </select>;
}
