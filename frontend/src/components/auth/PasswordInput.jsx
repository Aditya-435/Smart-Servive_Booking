import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
export default function PasswordInput({
  className = '',
  ...props
}) {
  const [visible, setVisible] = useState(false);
  return <div className="relative">
      <input {...props} type={visible ? 'text' : 'password'} className={`${className} pr-11`} />
      <button type="button" onClick={() => setVisible(v => !v)} className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-slate-500 hover:text-slate-200" aria-label={visible ? 'Hide password' : 'Show password'}>
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>;
}
