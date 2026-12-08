import Section from '../layout/Section.jsx';
import { sectionIds, workflow } from '../../data/landingContent.js';

export default function WorkflowSection() {
  return (
    <Section id={sectionIds.workflow} labelledBy="workflow-title" tone="surface" className="workflow">
      <h2 id="workflow-title" className="section-title section-title--narrow">
        {workflow.title}
      </h2>
      <ol className="steps">
        {workflow.steps.map((step, index) => (
          <li key={step.title} className="step">
            <span className="step__number" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="step__title">{step.title}</h3>
            <p className="step__text">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
