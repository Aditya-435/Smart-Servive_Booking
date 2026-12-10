export default function TiltCard({
  children,
  className = '',
  ...rest
}) {
  return <div className={className} {...rest}>{children}</div>;
}
