import Section from '../layout/Section.jsx';
import { problem, sectionIds } from '../../data/landingContent.js';

export default function ProblemSection() {
  return (
    <Section id={sectionIds.problem} labelledBy="problem-title" tone="white" className="problem">
      <div className="split">
        <div className="split__aside">
          <h2 id="problem-title" className="section-title">
            {problem.title}
          </h2>
          <p className="section-lead">{problem.intro}</p>
        </div>
        <ul className="problem__list">
          {problem.points.map((point) => (
            <li key={point} className="problem__item">
              {point}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
