import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { CalendarRange, ExternalLink, LayoutDashboard, LogOut, Menu, Package, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
const NAV = [{
  to: '/admin',
  label: 'Dashboard',
  icon: LayoutDashboard,
  end: true
}, {
  to: '/admin/services',
  label: 'Services',
  icon: Package
}, {
  to: '/admin/bookings',
  label: 'Bookings',
  icon: CalendarRange
}];
function SidebarContent({
  onNavigate
}) {
  const {
    user,
    logout
  } = useAuth();
  const navigate = useNavigate();
  return <div className="flex h-full flex-col bg-white">
      <div className="border-b border-slate-200 px-5 py-5">
        <p className="text-lg font-semibold text-slate-900">Admin Panel</p>
        <p className="mt-1 text-xs text-slate-500">Service booking management</p>
      </div>
      <p className="px-5 pb-2 pt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">Menu</p>
      <nav className="flex flex-col gap-1 px-3">
        {NAV.map(({
        to,
        label,
        icon: Icon,
        end
      }) => <NavLink key={to} to={to} end={end} onClick={onNavigate} className={({
        isActive
      }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </NavLink>)}
        <Link to="/" onClick={onNavigate} className="mt-2 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50">
          <ExternalLink className="h-4 w-4" /> View customer site
        </Link>
      </nav>

      <div className="mt-auto border-t border-slate-200 p-4">
        <p className="truncate text-sm font-medium text-slate-900">{user?.name}</p>
        <p className="truncate text-xs text-slate-500">{user?.email}</p>
        <button onClick={() => {
        logout();
        navigate('/login');
      }} className="mt-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
          <LogOut className="h-4 w-4" /> Log out
        </button>
      </div>
    </div>;
}
export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return <div className="min-h-screen bg-slate-50 lg:pl-64">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-200 bg-white lg:block">
        <SidebarContent />
      </aside>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden">
        <p className="text-base font-semibold text-slate-900">Admin Panel</p>
        <button onClick={() => setOpen(true)} className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {open && <>
          <button className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu overlay" />
          <aside className="fixed inset-y-0 left-0 z-50 w-72 border-r border-slate-200 bg-white lg:hidden">
            <button onClick={() => setOpen(false)} className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100" aria-label="Close menu">
              <X className="h-4 w-4" />
            </button>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </aside>
        </>}

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>;
}
