import Section from '../layout/Section.jsx';
import Card from '../ui/Card.jsx';
import Badge from '../ui/Badge.jsx';
import Icon from '../ui/Icon.jsx';
import FeatureVisual from './FeatureVisual.jsx';
import { demoLabel, features, sectionIds } from '../../data/landingContent.js';

export default function FeaturesSection() {
  return (
    <Section id={sectionIds.features} labelledBy="features-title" className="features">
      <div className="features__head">
        <h2 id="features-title" className="section-title section-title--narrow">
          {features.title}
        </h2>
        <Badge>{demoLabel}</Badge>
      </div>
      <ul className="features__grid">
        {features.items.map((item) => (
          <Card as="li" key={item.id} className={`feature feature--${item.id}`}>
            <div className="feature__head">
              <span className="feature__icon">
                <Icon name={item.icon} size={26} />
              </span>
              {item.planned && <span className="feature__status">{features.plannedLabel}</span>}
            </div>
            <h3 className="feature__title">{item.title}</h3>
            <p className="feature__text">{item.text}</p>
            {item.visual && <FeatureVisual type={item.visual} />}
          </Card>
        ))}
      </ul>
    </Section>
  );
}
