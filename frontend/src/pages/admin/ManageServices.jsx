import { useEffect, useMemo, useState } from 'react';
import { Clock, Eye, EyeOff, PackagePlus, Pencil, Plus, RefreshCw, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { serviceApi } from '../../api/endpoints';
import ServiceForm from '../../components/admin/ServiceForm';
import SearchBar from '../../components/services/SearchBar';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import SmartImage from '../../components/ui/SmartImage';
import EmptyState from '../../components/ui/EmptyState';
import PageTransition from '../../components/ui/PageTransition';
import { RowSkeleton } from '../../components/ui/Skeleton';
import { formatDuration, formatPrice } from '../../utils/format';
function ActiveBadge({
  active
}) {
  return active ? <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/30 ring-inset">
      <Eye className="h-3 w-3" /> Active
    </span> : <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-white/10 ring-inset">
      <EyeOff className="h-3 w-3" /> Hidden
    </span>;
}
export default function ManageServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [togglingId, setTogglingId] = useState(null);
  const load = () => {
    setLoading(true);
    setError(null);
    serviceApi.list({
      includeInactive: true,
      sort: 'newest'
    }).then(res => setServices(res.data)).catch(err => setError(err.message)).finally(() => setLoading(false));
  };
  useEffect(load, []);
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return services;
    return services.filter(s => [s.name, s.category, s.description].some(f => f.toLowerCase().includes(q)));
  }, [services, search]);
  const handleSave = async payload => {
    const isEdit = Boolean(editing?._id);
    const res = isEdit ? await serviceApi.update(editing._id, payload) : await serviceApi.create(payload);
    setServices(list => isEdit ? list.map(s => s._id === res.data._id ? res.data : s) : [res.data, ...list]);
    toast.success(res.message);
    setEditing(null);
  };
  const submitWithToast = async payload => {
    try {
      await handleSave(payload);
    } catch (err) {
      toast.error(err.message);
      throw err;
    }
  };
  const toggleActive = async service => {
    setTogglingId(service._id);
    try {
      const res = await serviceApi.update(service._id, {
        isActive: !service.isActive
      });
      setServices(list => list.map(s => s._id === res.data._id ? res.data : s));
      toast.success(res.data.isActive ? 'Service is now visible to customers' : 'Service hidden from customers');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setTogglingId(null);
    }
  };
  const confirmDelete = async () => {
    setDeleting(true);
    try {
      const res = await serviceApi.remove(toDelete._id);
      setServices(list => list.filter(s => s._id !== toDelete._id));
      toast.success(res.message);
      setToDelete(null);
    } catch (err) {
      toast.error(err.message, {
        duration: 6000
      });
    } finally {
      setDeleting(false);
    }
  };
  const Actions = ({
    s
  }) => <div className="flex items-center justify-end gap-1.5">
      <button onClick={() => toggleActive(s)} disabled={togglingId === s._id} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 hover:bg-white/10 hover:text-slate-900 disabled:opacity-40" title={s.isActive ? 'Hide from customers' : 'Show to customers'} aria-label={s.isActive ? 'Deactivate service' : 'Activate service'}>
        {s.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
      <button onClick={() => setEditing(s)} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 hover:bg-indigo-500/15 hover:text-indigo-300" title="Edit" aria-label="Edit service">
        <Pencil className="h-4 w-4" />
      </button>
      <button onClick={() => setToDelete(s)} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 hover:bg-rose-500/15 hover:text-rose-300" title="Delete" aria-label="Delete service">
        <Trash2 className="h-4 w-4" />
      </button>
    </div>;
  return <PageTransition>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Services</h1>
          <p className="mt-1 text-sm text-slate-600">
            {services.length} total · {services.filter(s => s.isActive).length} visible to customers
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={load} className="btn btn-ghost" disabled={loading} aria-label="Refresh">
            <RefreshCw className={`h-4 w-4 ${loading ? '' : ''}`} />
          </button>
          <button onClick={() => setEditing({})} className="btn btn-primary">
            <Plus className="h-4 w-4" /> Add service
          </button>
        </div>
      </div>

      <SearchBar value={search} onChange={setSearch} placeholder="Filter services…" className="mt-6 max-w-md" />

      <div className="mt-6">
        {loading && !services.length ? <RowSkeleton rows={5} /> : error ? <EmptyState icon={RefreshCw} title="Couldn't load services" message={error} action={<button className="btn btn-primary" onClick={load}>Try again</button>} /> : filtered.length === 0 ? <EmptyState icon={PackagePlus} title={services.length ? 'No services match' : 'No services yet'} message={services.length ? 'Try a different filter.' : 'Create your first service to start taking bookings.'} action={!services.length && <button className="btn btn-primary" onClick={() => setEditing({})}><Plus className="h-4 w-4" /> Add service</button>} /> : <>
            
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 text-xs tracking-wider text-slate-500 uppercase">
                  <tr>
                    <th className="px-5 py-3.5 font-medium">Service</th>
                    <th className="px-5 py-3.5 font-medium">Category</th>
                    <th className="px-5 py-3.5 font-medium">Price</th>
                    <th className="px-5 py-3.5 font-medium">Duration</th>
                    <th className="px-5 py-3.5 font-medium">Status</th>
                    <th className="px-5 py-3.5 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map(s => <tr key={s._id} className="hover:bg-slate-50">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <SmartImage src={s.imageUrl} alt={s.name} className="h-11 w-14 shrink-0 rounded-lg" sizes="56px" />
                            <div className="min-w-0">
                              <p className="truncate font-medium text-slate-900">{s.name}</p>
                              <p className="max-w-xs truncate text-xs text-slate-500">{s.description}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-slate-700">{s.category}</td>
                        <td className="px-5 py-3 font-medium text-slate-900 tabular-nums">{formatPrice(s.price)}</td>
                        <td className="px-5 py-3 text-slate-700">{formatDuration(s.duration)}</td>
                        <td className="px-5 py-3">
                          <ActiveBadge active={s.isActive} />
                        </td>
                        <td className="px-5 py-3">
                          <Actions s={s} />
                        </td>
                      </tr>)}
                </tbody>
              </table>
            </div>

            
            <div className="grid gap-3 sm:grid-cols-2 lg:hidden">
              {filtered.map(s => <div key={s._id} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3">
                  <SmartImage src={s.imageUrl} alt={s.name} className="h-20 w-20 shrink-0 rounded-xl" sizes="80px" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="truncate font-medium text-slate-900">{s.name}</p>
                      <ActiveBadge active={s.isActive} />
                    </div>
                    <p className="text-xs text-slate-500">{s.category}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="flex items-center gap-2 text-sm text-slate-700">
                        <strong className="text-slate-900">{formatPrice(s.price)}</strong>
                        <Clock className="h-3.5 w-3.5" /> {formatDuration(s.duration)}
                      </span>
                      <Actions s={s} />
                    </div>
                  </div>
                </div>)}
            </div>
          </>}
      </div>

      <Modal open={editing !== null} onClose={() => setEditing(null)} title={editing?._id ? 'Edit service' : 'Add a new service'} subtitle={editing?._id ? editing.name : 'It will be visible to customers once active.'} size="lg">
        {editing !== null && <ServiceForm key={editing._id || 'new'} initial={editing} onSubmit={submitWithToast} onCancel={() => setEditing(null)} />}
      </Modal>

      <ConfirmDialog open={Boolean(toDelete)} onClose={() => setToDelete(null)} onConfirm={confirmDelete} loading={deleting} title="Delete service?" confirmLabel="Delete" message={toDelete && `"${toDelete.name}" will be permanently removed. Past bookings keep their details. Services with pending or confirmed bookings cannot be deleted; hide them instead.`} />
    </PageTransition>;
}
