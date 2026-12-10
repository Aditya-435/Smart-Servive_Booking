export default function PageTransition({
  children,
  className = ''
}) {
  return <div className={className}>{children}</div>;
}
