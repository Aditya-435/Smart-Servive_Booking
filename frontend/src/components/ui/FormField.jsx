export default function FormField({
  label,
  htmlFor,
  error,
  hint,
  children,
  className = ''
}) {
  return <div className={className}>
      {label && <label htmlFor={htmlFor} className="label">
          {label}
        </label>}
      {children}
      <>
        {error ? <p key="err" className="mt-1.5 text-xs text-rose-300" role="alert">
            {error}
          </p> : hint && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>}
      </>
    </div>;
}
