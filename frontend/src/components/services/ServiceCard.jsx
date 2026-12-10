import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import TiltCard from '../ui/TiltCard';
import SmartImage from '../ui/SmartImage';
import { formatDuration, formatPrice } from '../../utils/format';
export const cardVariants = {
  hidden: {
    opacity: 0,
    y: 24,
    scale: 0.97
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 220,
      damping: 24
    }
  }
};
export default function ServiceCard({
  service
}) {
  return <div>
      <TiltCard className="glass flex h-full flex-col overflow-hidden rounded-3xl shadow-xl shadow-black/20">
        <div className="relative" style={{
        transform: 'translateZ(30px)'
      }}>
          <SmartImage src={service.imageUrl} alt={service.name} className="h-44 w-full" sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" imgClassName="transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-linear-to-t from-ink-950/90 via-ink-950/10 to-transparent" />
          <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
            {service.category}
          </span>
          <span className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
            <Clock className="h-3.5 w-3.5 text-emerald-300" />
            {formatDuration(service.duration)}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5" style={{
        transform: 'translateZ(40px)'
      }}>
          <h3 className="text-lg leading-snug font-semibold">{service.name}</h3>
          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-400">{service.description}</p>

          <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Starting at
            </p>
            <p className="mt-1 text-xl font-bold text-slate-900">
              ₹{service.price}
            </p>
          </div>
            <Link to={`/book/${service._id}`} className="btn btn-primary group/btn">
              Book now
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </TiltCard>
    </div>;
}
