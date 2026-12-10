const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
});
export const formatPrice = value => currency.format(Number(value) || 0);
export const formatDuration = minutes => {
  const m = Number(minutes) || 0;
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const rest = m % 60;
  return rest ? `${h}h ${rest}m` : `${h} hr${h > 1 ? 's' : ''}`;
};
export const formatBookingDate = (value, opts = {}) => new Date(value).toLocaleDateString('en-IN', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
  ...opts
});
export const formatDateTime = value => new Date(value).toLocaleString('en-IN', {
  day: 'numeric',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit'
});
export const toDateKey = date => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};
export const initials = (text = '') => text.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
export const hashString = (text = '') => {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) h = h * 31 + text.charCodeAt(i) >>> 0;
  return h;
};
