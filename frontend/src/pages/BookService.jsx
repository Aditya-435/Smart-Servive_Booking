import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, CheckCircle2, Clock, Loader2, PackageX, Send, StickyNote } from 'lucide-react';
import toast from 'react-hot-toast';
import { bookingApi, serviceApi } from '../api/endpoints';
import Calendar from '../components/bookings/Calendar';
import TimeSlotPicker from '../components/bookings/TimeSlotPicker';
import SmartImage from '../components/ui/SmartImage';
import Modal from '../components/ui/Modal';
import EmptyState from '../components/ui/EmptyState';
import PageTransition from '../components/ui/PageTransition';
import { Skeleton } from '../components/ui/Skeleton';
import { MAX_BOOKING_DAYS_AHEAD } from '../utils/constants';
import { formatBookingDate, formatDuration, formatPrice } from '../utils/format';
function Step({
  n,
  title,
  done,
  children
}) {
  return <div className="glass rounded-3xl p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition ${done ? 'bg-emerald-400 text-ink-950' : 'bg-white/10 text-slate-300'}`}>
          {done ? <CheckCircle2 className="h-4 w-4" /> : n}
        </span>
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      {children}
    </div>;
}
export default function BookService() {
  const {
    id
  } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [date, setDate] = useState('');
  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [timeSlot, setTimeSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(null);
  const {
    minDate,
    maxDate
  } = useMemo(() => {
    const min = new Date();
    const max = new Date();
    max.setDate(max.getDate() + MAX_BOOKING_DAYS_AHEAD);
    return {
      minDate: min,
      maxDate: max
    };
  }, []);
  useEffect(() => {
    setLoading(true);
    serviceApi.get(id).then(res => setService(res.data)).catch(err => setLoadError(err.message)).finally(() => setLoading(false));
  }, [id]);
  const loadSlots = selectedDate => {
    setSlotsLoading(true);
    return bookingApi.availability(id, selectedDate).then(res => setSlots(res.data.slots)).catch(err => {
      setSlots([]);
      toast.error(err.message);
    }).finally(() => setSlotsLoading(false));
  };
  const handleDate = key => {
    setDate(key);
    setTimeSlot('');
    setErrors(e => ({
      ...e,
      bookingDate: undefined
    }));
    loadSlots(key);
  };
  const handleSubmit = async () => {
    const found = {};
    if (!date) found.bookingDate = 'Please choose a date';
    if (!timeSlot) found.timeSlot = 'Please choose a time slot';
    if (notes.length > 500) found.notes = 'Notes cannot exceed 500 characters';
    setErrors(found);
    if (Object.keys(found).length) {
      toast.error(Object.values(found)[0]);
      return;
    }
    setSubmitting(true);
    try {
      const res = await bookingApi.create({
        service: id,
        bookingDate: date,
        timeSlot,
        notes: notes.trim()
      });
      toast.success('Booking request submitted!');
      setConfirmed(res.data);
    } catch (err) {
      setErrors(err.fieldErrors || {});
      toast.error(err.message);
      if (err.status === 409 || err.status === 400) {
        setTimeSlot('');
        loadSlots(date);
      }
    } finally {
      setSubmitting(false);
    }
  };
  const resetForAnother = () => {
    setConfirmed(null);
    setTimeSlot('');
    setNotes('');
    loadSlots(date);
  };
  if (loading) {
    return <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[380px_1fr] lg:px-8">
        <Skeleton className="h-[460px] rounded-3xl" />
        <div className="space-y-6">
          <Skeleton className="h-[380px] rounded-3xl" />
          <Skeleton className="h-40 rounded-3xl" />
        </div>
      </div>;
  }
  if (loadError || !service) {
    return <div className="mx-auto max-w-xl px-4 py-20">
        <EmptyState icon={PackageX} title="Service unavailable" message={loadError || 'This service could not be found or is no longer offered.'} action={<Link to="/" className="btn btn-primary">
              Browse services
            </Link>} />
      </div>;
  }
  return <PageTransition className="mx-auto max-w-7xl px-4 pt-6 pb-32 sm:px-6 sm:pt-8 lg:px-8 lg:pb-8">
      <button onClick={() => navigate(-1)} className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="glass overflow-hidden rounded-3xl">
            <SmartImage src={service.imageUrl} alt={service.name} className="h-40 w-full sm:h-52" sizes="(min-width: 1024px) 380px, 100vw" priority />
            <div className="p-5 sm:p-6">
              <span className="rounded-full bg-indigo-500/15 px-2.5 py-1 text-xs font-medium text-indigo-200">{service.category}</span>
              <h1 className="mt-3 text-xl font-bold sm:text-2xl">{service.name}</h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{service.description}</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/[0.04] p-3">
                  <p className="text-[11px] text-slate-500 uppercase">Price</p>
                  <p className="font-display text-xl font-bold text-slate-900">{formatPrice(service.price)}</p>
                </div>
                <div className="rounded-2xl bg-white/[0.04] p-3">
                  <p className="text-[11px] text-slate-500 uppercase">Duration</p>
                  <p className="font-display text-xl font-bold text-slate-900">{formatDuration(service.duration)}</p>
                </div>
              </div>

              <div className="mt-5 hidden space-y-2 border-t border-slate-200 pt-5 text-sm lg:block">
                <p className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-600">
                    <CalendarDays className="h-4 w-4" /> Date
                  </span>
                  <span className={date ? 'font-medium text-slate-900' : 'text-slate-500'}>
                    {date ? formatBookingDate(date) : 'Not selected'}
                  </span>
                </p>
              
                <p className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-600">
                    <Clock className="h-4 w-4" /> Time
                  </span>
                  <span className={timeSlot ? 'font-medium text-slate-900' : 'text-slate-500'}>
                    {timeSlot || 'Not selected'}
                  </span>
                </p>
              </div>

              <button onClick={handleSubmit} disabled={submitting} className="btn btn-primary mt-6 hidden h-12 w-full lg:inline-flex">
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {submitting ? 'Submitting…' : 'Confirm booking request'}
              </button>
              <p className="mt-3 hidden text-center text-xs text-slate-500 lg:block">You can cancel free of charge while it is pending.</p>
            </div>
          </div>
        </aside>

        
        <div className="space-y-6">
          <Step n={1} title="Choose a date" done={Boolean(date)}>
            <div className="grid gap-4 md:grid-cols-[minmax(0,360px)_1fr] md:items-start lg:grid-cols-1 xl:grid-cols-[minmax(0,360px)_1fr]">
              <Calendar value={date} onChange={handleDate} minDate={minDate} maxDate={maxDate} />
              <div className="space-y-2 text-sm text-slate-400">
                <p>Bookings open up to {MAX_BOOKING_DAYS_AHEAD} days ahead.</p>
                <p>Today is marked with a green dot.</p>
                {errors.bookingDate && <p className="text-rose-300">{errors.bookingDate}</p>}
              </div>
            </div>
          </Step>

          <Step n={2} title="Pick a time slot" done={Boolean(timeSlot)}>
            <TimeSlotPicker slots={slots} value={timeSlot} loading={slotsLoading} onChange={slot => {
            setTimeSlot(slot);
            setErrors(e => ({
              ...e,
              timeSlot: undefined
            }));
          }} />
            {errors.timeSlot && <p className="mt-2 text-sm text-rose-300">{errors.timeSlot}</p>}
          </Step>

          <Step n={3} title="Anything we should know? (optional)" done={Boolean(notes.trim())}>
            <div className="relative">
              <StickyNote className="pointer-events-none absolute top-3.5 left-4 h-4 w-4 text-slate-500" />
              <textarea rows={3} maxLength={500} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Gate code, parking info, specific requirements…" className={`input resize-none pl-11 ${errors.notes ? 'input-error' : ''}`} />
            </div>
            <p className="mt-1.5 text-right text-xs text-slate-500">{notes.length}/500</p>
          </Step>
        </div>
      </div>

      
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-950/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg leading-tight font-bold text-white">{formatPrice(service.price)}</p>
            <p className="truncate text-xs text-slate-400">
              {date ? formatBookingDate(date, {
              year: undefined
            }) : 'Pick a date'}
              {' · '}
              {timeSlot || 'Pick a time'}
            </p>
          </div>
          <button onClick={handleSubmit} disabled={submitting} className="btn btn-primary h-12 shrink-0 px-5">
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {submitting ? 'Booking…' : 'Confirm'}
          </button>
        </div>
      </div>

      
      <Modal open={Boolean(confirmed)} onClose={resetForAnother} title="Booking requested" size="sm">
        {confirmed && <div className="text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-400/15 ring-8 ring-emerald-400/5">
              <CheckCircle2 className="h-10 w-10 text-emerald-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">You&apos;re all set!</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Your request for <strong className="text-slate-900">{confirmed.serviceSnapshot.name}</strong> on{' '}
              <strong className="text-slate-900">{formatBookingDate(confirmed.bookingDate)}</strong> at{' '}
              <strong className="text-slate-900">{confirmed.timeSlot}</strong> has been received. Its status is{' '}
              <strong className="text-amber-300">Pending</strong> until an admin confirms it.
            </p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <button onClick={resetForAnother} className="btn btn-ghost">
                Book another slot
              </button>
              <Link to="/my-bookings" className="btn btn-primary">
                View my bookings
              </Link>
            </div>
          </div>}
      </Modal>
    </PageTransition>;
}
