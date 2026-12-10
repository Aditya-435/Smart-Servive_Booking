import { Link } from 'react-router-dom';
export default function Logo({
  to = '/'
}) {
  return <Link to={to} className="text-lg font-semibold text-slate-900" aria-label="Service booking home">
      Service Booking
    </Link>;
}
