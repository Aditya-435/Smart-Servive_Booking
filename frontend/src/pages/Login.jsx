import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Loader2, LogIn } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import AuthShell from '../components/auth/AuthShell';
import PasswordInput from '../components/auth/PasswordInput';
import FormField from '../components/ui/FormField';
const EMAIL_RE = /^\S+@\S+\.\S+$/;
const validate = ({
  email,
  password
}) => {
  const e = {};
  if (!email.trim()) e.email = 'Email is required';else if (!EMAIL_RE.test(email.trim())) e.email = 'Please enter a valid email';
  if (!password) e.password = 'Password is required';
  return e;
};
export default function Login() {
  const {
    login
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({
    email: '',
    password: ''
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
      const res = await login({
        email: values.email.trim(),
        password: values.password
      });
      toast.success(res.message);
      const {
        user
      } = res.data;
      const from = location.state?.from?.pathname;
      navigate(user.role === 'admin' ? '/admin' : from || '/', {
        replace: true
      });
    } catch (err) {
      setErrors(err.fieldErrors || {});
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };
  return <AuthShell icon={LogIn} title="Welcome back" subtitle="Log in to book and manage your services" footer={<>
          New here?{' '}
          <Link to="/register" state={location.state} className="font-semibold text-indigo-300 hover:text-indigo-200">
            Create an account
          </Link>
        </>}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField label="Email" htmlFor="email" error={errors.email}>
          <input id="email" type="email" autoComplete="email" className={`input ${errors.email ? 'input-error' : ''}`} placeholder="you@example.com" value={values.email} onChange={set('email')} />
        </FormField>
        <FormField label="Password" htmlFor="password" error={errors.password}>
          <PasswordInput id="password" autoComplete="current-password" className={`input ${errors.password ? 'input-error' : ''}`} placeholder="••••••••" value={values.password} onChange={set('password')} />
        </FormField>
        <button type="submit" className="btn btn-primary h-12 w-full" disabled={submitting}>
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
          {submitting ? 'Signing in…' : 'Log in'}
        </button>
      </form>
    </AuthShell>;
}
