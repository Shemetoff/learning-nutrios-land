import Section from '../layout/Section.jsx';
import Accordion from '../ui/Accordion.jsx';
import { faq, sectionIds } from '../../data/landingContent.js';

export default function FaqSection() {
  return (
    <Section id={sectionIds.faq} labelledBy="faq-title" tone="white" className="faq">
      <div className="split">
        <div className="split__aside">
          <h2 id="faq-title" className="section-title">
            {faq.title}
          </h2>
        </div>
        <Accordion items={faq.items} />
      </div>
    </Section>
  );
}
