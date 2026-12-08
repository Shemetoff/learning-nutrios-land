import Container from '../layout/Container.jsx';
import { safety, sectionIds } from '../../data/landingContent.js';

export default function SafetySection() {
  return (
    <section id={sectionIds.safety} className="safety" aria-labelledby="safety-title">
      <Container>
        <div className="safety__panel">
          <h2 id="safety-title" className="safety__title">
            {safety.title}
          </h2>
          <p className="safety__text">{safety.text}</p>
        </div>
      </Container>
    </section>
  );
}
