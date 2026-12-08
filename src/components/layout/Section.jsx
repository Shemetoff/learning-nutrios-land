import Container from './Container.jsx';

export default function Section({ id, labelledBy, tone = 'default', className = '', children }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`section section--${tone} ${className}`.trim()}>
      <Container>{children}</Container>
    </section>
  );
}
