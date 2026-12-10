import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { CalendarCheck, LayoutDashboard, LogIn, LogOut, Menu, Sparkles, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Logo from '../ui/Logo';
const linkClass = ({
  isActive
}) => `relative rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? 'text-white' : 'text-slate-400 hover:text-white'}`;
function NavItems({
  onNavigate
}) {
  const {
    user,
    isAdmin
  } = useAuth();
  const items = [{
    to: '/',
    label: 'Services',
    icon: Sparkles,
    end: true
  }];
  if (user && !isAdmin) items.push({
    to: '/my-bookings',
    label: 'My Bookings',
    icon: CalendarCheck
  });
  if (isAdmin) items.push({
    to: '/admin',
    label: 'Admin Dashboard',
    icon: LayoutDashboard
  });
  return items.map(({
    to,
    label,
    icon: Icon,
    end
  }) => <NavLink key={to} to={to} end={end} className={linkClass} onClick={onNavigate}>
      {({
      isActive
    }) => <span className="flex items-center gap-2">
          <Icon className="h-4 w-4" />
          {label}
          {isActive && <span className="absolute inset-0 -z-10 rounded-lg bg-white/[0.07] ring-1 ring-white/10" />}
        </span>}
    </NavLink>);
}
export default function Navbar() {
  const {
    user,
    logout
  } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  return <header className={`sticky top-0 z-50  ${scrolled ? 'border-b border-white/5 bg-white' : 'bg-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <div className="hidden items-center gap-1 lg:flex">
          <NavItems />
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? <>
              <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 py-1 pr-3 pl-1">
                <span className="max-w-[120px] truncate xl:max-w-[160px] text-sm text-slate-200">{user.name}</span>
                {user.role === 'admin' && <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-[10px] font-bold tracking-wider text-indigo-200 uppercase">
                    Admin
                  </span>}
              </div>
              <button onClick={handleLogout} className="btn btn-ghost btn-sm" aria-label="Log out">
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </> : <>
              <Link to="/login" className="btn btn-ghost btn-sm">
                <LogIn className="h-4 w-4" /> Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Get started
              </Link>
            </>}
        </div>

        <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 lg:hidden" onClick={() => setOpen(v => !v)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <>
        {open && <div className="glass-strong overflow-hidden border-x-0 lg:hidden">
            <div className="flex flex-col gap-1 px-4 py-4">
              <NavItems onNavigate={() => setOpen(false)} />
              <div className="mt-3 border-t border-white/5 pt-3">
                {user ? <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">
                      Signed in as <strong className="text-white">{user.name}</strong>
                    </span>
                    <button onClick={handleLogout} className="btn btn-ghost btn-sm">
                      <LogOut className="h-4 w-4" /> Logout
                    </button>
                  </div> : <div className="grid grid-cols-2 gap-2">
                    <Link to="/login" className="btn btn-ghost">
                      Login
                    </Link>
                    <Link to="/register" className="btn btn-primary">
                      Get started
                    </Link>
                  </div>}
              </div>
            </div>
          </div>}
      </>
    </header>;
}
