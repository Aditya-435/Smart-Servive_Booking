import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, CalendarCheck, RefreshCw, SearchX, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import toast from 'react-hot-toast';
import { serviceApi } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import useDebounce from '../hooks/useDebounce';
import ServiceCard from '../components/services/ServiceCard';
import SearchBar from '../components/services/SearchBar';
import CategoryPills from '../components/services/CategoryPills';
import SortSelect from '../components/services/SortSelect';
import { ServiceCardSkeleton } from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import PageTransition from '../components/ui/PageTransition';
const FEATURES = [{
  icon: Zap,
  title: 'Book in seconds',
  text: 'Pick a service, a date and a slot. That is it.',
  accent: 'text-amber-300 bg-amber-400/10'
}, {
  icon: ShieldCheck,
  title: 'Verified pros',
  text: 'Every booking is reviewed and confirmed by our team.',
  accent: 'text-emerald-300 bg-emerald-400/10'
}, {
  icon: CalendarCheck,
  title: 'Track everything',
  text: 'Live status for every booking, from pending to done.',
  accent: 'text-sky-300 bg-sky-400/10'
}];
const SORT_OPTIONS = [{
  value: 'newest',
  label: 'Newest'
}, {
  value: 'price_asc',
  label: 'Price: low to high'
}, {
  value: 'price_desc',
  label: 'Price: high to low'
}, {
  value: 'duration',
  label: 'Shortest first'
}];
export default function Home() {
  const {
    user,
    isAdmin
  } = useAuth();
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const debouncedSearch = useDebounce(search, 300);
  const requestId = useRef(0);
  const firstLoad = useRef(true);
  useEffect(() => {
    serviceApi.categories().then(res => setCategories(['All', ...res.data.inUse])).catch(() => {});
  }, []);
  useEffect(() => {
    const id = ++requestId.current;
    setLoading(true);
    setError(null);
    serviceApi.list({
      search: debouncedSearch || undefined,
      category,
      sort
    }).then(res => id === requestId.current && setServices(res.data)).catch(err => {
      if (id !== requestId.current) return;
      setError(err.message);
      if (!firstLoad.current) toast.error(err.message);
    }).finally(() => {
      if (id === requestId.current) {
        setLoading(false);
        firstLoad.current = false;
      }
    });
  }, [debouncedSearch, category, sort, reloadKey]);
  const clearFilters = () => {
    setSearch('');
    setCategory('All');
  };
  return <PageTransition>
      
      <section className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pt-10 pb-16 sm:px-6 lg:grid-cols-1 lg:px-8 lg:pt-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-200">
            <Sparkles className="h-3.5 w-3.5" /> Smart service booking, reimagined
          </span>
          <h1 className="mt-5 text-[2.1rem] leading-[1.08] font-bold sm:text-5xl lg:text-6xl">
            Trusted home services, <span className="text-gradient">booked in a tap.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Cleaning, repairs, wellness and more. Browse verified services, choose a time that suits you, and follow
            every booking from request to completion.
          </p>
          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
            <a href="#services" className="btn btn-primary h-12 px-6">
              Explore services <ArrowDown className="h-4 w-4" />
            </a>
            {user ? <Link to={isAdmin ? '/admin' : '/my-bookings'} className="btn btn-ghost h-12 px-6">
                {isAdmin ? 'Open dashboard' : 'My bookings'}
              </Link> : <Link to="/register" className="btn btn-ghost h-12 px-6">
                Create free account
              </Link>}
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
            {[['8', 'Categories'], ['10', 'Daily slots'], ['Live', 'Status tracking']].map(([value, label]) => <div key={label}>
                <dt className="font-display text-2xl font-bold text-slate-900">{value}</dt>
                <dd className="text-xs text-slate-500">{label}</dd>
              </div>)}
          </dl>
        </div>

        <div>
        </div>
      </section>

      
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({
          icon: Icon,
          title,
          text,
          accent
        }, i) => <div key={title} className="glass flex items-start gap-4 rounded-3xl p-5">
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${accent}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-slate-400">{text}</p>
              </div>
            </div>)}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-wider text-emerald-300 uppercase">Browse</p>
            <h2 className="mt-1 text-3xl font-bold sm:text-4xl">Available services</h2>
          </div>
          {!loading && !error && <p className="hidden text-sm text-slate-500 sm:block">
              Showing {services.length} service{services.length === 1 ? '' : 's'}
            </p>}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:gap-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <SearchBar value={search} onChange={setSearch} placeholder="Search services…" loading={loading && Boolean(search)} className="flex-1" />
            
            <SortSelect value={sort} onChange={setSort} options={SORT_OPTIONS} className="hidden sm:block sm:w-60" />
          </div>

          
          <div className="flex items-center justify-between gap-3 sm:hidden">
            <p className="text-sm text-slate-500">
              {!loading && !error && `${services.length} service${services.length === 1 ? '' : 's'}`}
            </p>
            <SortSelect value={sort} onChange={setSort} options={SORT_OPTIONS} className="w-[190px]" />
          </div>

          <CategoryPills options={categories} value={category} onChange={setCategory} layoutId="home-cat" />
        </div>

        <div className="mt-8">
          {loading && !services.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({
            length: 6
          }).map((_, i) => <ServiceCardSkeleton key={i} />)}
            </div> : error ? <EmptyState icon={RefreshCw} title="Couldn't load services" message={error} action={<button className="btn btn-primary" onClick={() => setReloadKey(k => k + 1)}>
                  <RefreshCw className="h-4 w-4" /> Try again
                </button>} /> : services.length === 0 ? <EmptyState icon={SearchX} title="No services match your search" message="Try a different keyword or clear the filters." action={<button className="btn btn-ghost" onClick={clearFilters}>
                  Clear filters
                </button>} /> : <div key={`${category}-${sort}-${debouncedSearch}`} className={`grid gap-6 transition-opacity sm:grid-cols-2 lg:grid-cols-3 ${loading ? 'opacity-60' : ''}`}>
              <>
                {services.map(service => <ServiceCard key={service._id} service={service} />)}
              </>
            </div>}
        </div>
      </section>
    </PageTransition>;
}
