export default function AnimatedNumber({
  value = 0,
  format = n => n.toLocaleString('en-IN')
}) {
  return <>{format(value)}</>;
}
