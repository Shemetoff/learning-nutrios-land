import Section from '../layout/Section.jsx';
import { audience, sectionIds } from '../../data/landingContent.js';

export default function AudienceSection() {
  return (
    <Section id={sectionIds.audience} labelledBy="audience-title" className="audience">
      <div className="split">
        <div className="split__aside">
          <h2 id="audience-title" className="section-title">
            {audience.title}
          </h2>
        </div>
        <ul className="audience__list">
          {audience.items.map((item) => (
            <li key={item.title} className="audience__item">
              <h3 className="audience__title">{item.title}</h3>
              <p className="audience__text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
