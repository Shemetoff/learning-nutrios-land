import Section from '../layout/Section.jsx';
import Badge from '../ui/Badge.jsx';
import NutritionDiaryPreview from './NutritionDiaryPreview.jsx';
import MacroSummaryCard from './MacroSummaryCard.jsx';
import { demoLabel, nutrition, sectionIds } from '../../data/landingContent.js';
import { sumMacros, weekMenu } from '../../data/demoData.js';

const sampleMeals = weekMenu[0].meals.slice(0, 2);
const sampleTotals = sumMacros(sampleMeals.flatMap((meal) => meal.items));

export default function NutritionTrackingSection() {
  return (
    <Section id={sectionIds.nutrition} labelledBy="nutrition-title" tone="white" className="nutrition">
      <div className="split split--reverse">
        <div className="split__aside">
          <h2 id="nutrition-title" className="section-title">
            {nutrition.title}
          </h2>
          <p className="section-lead">{nutrition.text}</p>
          <p className="nutrition__carbs">{nutrition.carbsNote}</p>
          <p className="fine-print">{nutrition.disclaimer}</p>
        </div>

        <figure className="panel nutrition__preview" aria-labelledby="nutrition-preview-caption">
          <figcaption id="nutrition-preview-caption" className="panel__caption">
            <Badge>{demoLabel}</Badge>
          </figcaption>
          <NutritionDiaryPreview meals={sampleMeals} />
          <MacroSummaryCard title="Итого за два приёма пищи" totals={sampleTotals} className="macro-card--inline" />
        </figure>
      </div>
    </Section>
  );
}
