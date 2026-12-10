import { useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import FormField from '../ui/FormField';
import SmartImage from '../ui/SmartImage';
import { SERVICE_CATEGORIES } from '../../utils/constants';
const EMPTY = {
  name: '',
  description: '',
  price: '',
  duration: '',
  category: 'Cleaning',
  imageUrl: '',
  isActive: true
};
export const validateService = v => {
  const e = {};
  if (!v.name.trim()) e.name = 'Service name is required';else if (v.name.trim().length < 3) e.name = 'Name must be at least 3 characters';
  if (!v.description.trim()) e.description = 'Description is required';else if (v.description.trim().length < 10) e.description = 'Description must be at least 10 characters';
  if (v.price === '' || v.price === null) e.price = 'Price is required';else if (Number.isNaN(Number(v.price)) || Number(v.price) < 0) e.price = 'Price must be a positive number';
  if (v.duration === '' || v.duration === null) e.duration = 'Duration is required';else if (!Number.isInteger(Number(v.duration)) || Number(v.duration) < 5 || Number(v.duration) > 1440) e.duration = 'Duration must be a whole number between 5 and 1440 minutes';
  if (v.imageUrl && !/^https?:\/\/\S+$/i.test(v.imageUrl.trim())) e.imageUrl = 'Must be a valid http(s) URL';
  return e;
};
export default function ServiceForm({
  initial,
  onSubmit,
  onCancel
}) {
  const [values, setValues] = useState(() => ({
    ...EMPTY,
    ...initial
  }));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const set = field => e => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues(v => ({
      ...v,
      [field]: value
    }));
    if (errors[field]) setErrors(er => ({
      ...er,
      [field]: undefined
    }));
  };
  const handleSubmit = async e => {
    e.preventDefault();
    const found = validateService(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSubmitting(true);
    try {
      await onSubmit({
        name: values.name.trim(),
        description: values.description.trim(),
        price: Number(values.price),
        duration: Number(values.duration),
        category: values.category,
        imageUrl: values.imageUrl.trim(),
        isActive: values.isActive
      });
    } catch (err) {
      setErrors(err.fieldErrors || {});
    } finally {
      setSubmitting(false);
    }
  };
  const inputClass = field => `input ${errors[field] ? 'input-error' : ''}`;
  return <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <FormField label="Service name" htmlFor="name" error={errors.name}>
        <input id="name" className={inputClass('name')} value={values.name} onChange={set('name')} placeholder="e.g. Deep Home Cleaning" />
      </FormField>

      <FormField label="Description" htmlFor="description" error={errors.description} hint={`${values.description.length}/1000`}>
        <textarea id="description" rows={3} maxLength={1000} className={`${inputClass('description')} resize-none`} value={values.description} onChange={set('description')} placeholder="What is included in this service?" />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-3">
        <FormField label="Price (₹)" htmlFor="price" error={errors.price}>
          <input id="price" type="number" min="0" step="1" className={inputClass('price')} value={values.price} onChange={set('price')} placeholder="999" />
        </FormField>
        <FormField label="Duration (min)" htmlFor="duration" error={errors.duration}>
          <input id="duration" type="number" min="5" max="1440" step="5" className={inputClass('duration')} value={values.duration} onChange={set('duration')} placeholder="60" />
        </FormField>
        <FormField label="Category" htmlFor="category" error={errors.category}>
          <select id="category" className={inputClass('category')} value={values.category} onChange={set('category')}>
            {SERVICE_CATEGORIES.map(c => <option key={c} value={c}>
                {c}
              </option>)}
          </select>
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_120px]">
        <FormField label="Image URL" htmlFor="imageUrl" error={errors.imageUrl} hint="Optional. A gradient placeholder is generated if empty or broken.">
          <input id="imageUrl" className={inputClass('imageUrl')} value={values.imageUrl} onChange={set('imageUrl')} placeholder="https://images.unsplash.com/…" />
        </FormField>
        <div>
          <span className="label">Preview</span>
          <SmartImage src={values.imageUrl.trim()} alt={values.name || 'Service'} className="h-[74px] w-full rounded-xl" sizes="120px" priority />
        </div>
      </div>


<label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4">
  <span>
    <span className="block text-sm font-medium text-slate-900">
      Active
    </span>
    <span className="text-xs text-slate-500">
      Inactive services are hidden from customers.
    </span>
  </span>

  <span className="relative inline-flex items-center">
    <input type="checkbox" className="peer sr-only" checked={values.isActive} onChange={set('isActive')} />

    <span className="h-6 w-11 rounded-full bg-slate-300 peer-checked:bg-emerald-600 peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-500 peer-focus-visible:ring-offset-2" />
    <span className="absolute left-0.5 h-5 w-5 rounded-full border border-slate-200 bg-white shadow-sm peer-checked:translate-x-5" />
  </span>
</label>


      <div className="flex justify-end gap-2 pt-2">
        <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? <Loader2 className="h-4 w-4 " /> : <Save className="h-4 w-4" />}
          {initial?._id ? 'Save changes' : 'Create service'}
        </button>
      </div>
    </form>;
}
