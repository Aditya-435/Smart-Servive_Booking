import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Loader2, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import AuthShell from '../components/auth/AuthShell';
import PasswordInput from '../components/auth/PasswordInput';
import FormField from '../components/ui/FormField';
const EMAIL_RE = /^\S+@\S+\.\S+$/;
const validate = ({
  name,
  email,
  password,
  confirm
}) => {
  const e = {};
  if (!name.trim()) e.name = 'Name is required';else if (name.trim().length < 2) e.name = 'Name must be at least 2 characters';
  if (!email.trim()) e.email = 'Email is required';else if (!EMAIL_RE.test(email.trim())) e.email = 'Please enter a valid email';
  if (!password) e.password = 'Password is required';else if (password.length < 6) e.password = 'Password must be at least 6 characters';else if (!/\d/.test(password)) e.password = 'Password must contain at least one number';
  if (confirm !== password) e.confirm = 'Passwords do not match';
  return e;
};
const strength = pw => [pw.length >= 6, /\d/.test(pw), /[A-Z]/.test(pw) && /[a-z]/.test(pw), /[^A-Za-z0-9]/.test(pw) || pw.length >= 12].filter(Boolean).length;
const STRENGTH = [{
  label: 'Too weak',
  color: 'bg-rose-400'
}, {
  label: 'Weak',
  color: 'bg-rose-400'
}, {
  label: 'Fair',
  color: 'bg-amber-400'
}, {
  label: 'Good',
  color: 'bg-sky-400'
}, {
  label: 'Strong',
  color: 'bg-emerald-400'
}];
export default function Register() {
  const {
    register
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    confirm: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const set = field => e => {
    setValues(v => ({
      ...v,
      [field]: e.target.value
    }));
    if (errors[field]) setErrors(er => ({
      ...er,
      [field]: undefined
    }));
  };
  const handleSubmit = async e => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSubmitting(true);
    try {
      const res = await register({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password
      });
      toast.success(res.message);
      navigate(location.state?.from?.pathname || '/', {
        replace: true
      });
    } catch (err) {
      setErrors(err.fieldErrors || {});
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };
  const score = strength(values.password);
  const cls = f => `input ${errors[f] ? 'input-error' : ''}`;
  return <AuthShell icon={UserPlus} title="Create your account" subtitle="Start booking trusted services in minutes" footer={<>
          Already have an account?{' '}
          <Link to="/login" state={location.state} className="font-semibold text-indigo-300 hover:text-indigo-200">
            Log in
          </Link>
        </>}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField label="Full name" htmlFor="name" error={errors.name}>
          <input id="name" autoComplete="name" className={cls('name')} placeholder="Aditya Rawat" value={values.name} onChange={set('name')} />
        </FormField>
        <FormField label="Email" htmlFor="email" error={errors.email}>
          <input id="email" type="email" autoComplete="email" className={cls('email')} placeholder="you@example.com" value={values.email} onChange={set('email')} />
        </FormField>
        <FormField label="Password" htmlFor="password" error={errors.password}>
          <PasswordInput id="password" autoComplete="new-password" className={cls('password')} placeholder="At least 6 characters, 1 number" value={values.password} onChange={set('password')} />
          {values.password && <div className="mt-2 flex items-center gap-3">
              <div className="flex flex-1 gap-1">
                {[0, 1, 2, 3].map(i => <span key={i} className={`h-1 flex-1 rounded-full transition-colors ${i < score ? STRENGTH[score].color : 'bg-white/10'}`} />)}
              </div>
              <span className="w-16 text-right text-[11px] text-slate-400">{STRENGTH[score].label}</span>
            </div>}
        </FormField>
        <FormField label="Confirm password" htmlFor="confirm" error={errors.confirm}>
          <PasswordInput id="confirm" autoComplete="new-password" className={cls('confirm')} placeholder="Repeat your password" value={values.confirm} onChange={set('confirm')} />
        </FormField>
        <button type="submit" className="btn btn-primary h-12 w-full" disabled={submitting}>
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
          {submitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>
    </AuthShell>;
}
