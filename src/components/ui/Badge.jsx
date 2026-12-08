export default function Badge({ tone = 'demo', className = '', children }) {
  return <span className={`badge badge--${tone} ${className}`.trim()}>{children}</span>;
}
