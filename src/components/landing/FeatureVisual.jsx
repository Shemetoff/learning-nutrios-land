import Icon from '../ui/Icon.jsx';
import MacroSummaryCard from './MacroSummaryCard.jsx';
import { getDayTotals, shoppingList, weekMenu } from '../../data/demoData.js';

const weekDays = weekMenu.slice(0, 3);
const mondayTotals = getDayTotals(weekMenu[0]);
const shoppingSample = shoppingList[0].items.slice(0, 3);
const checkedCount = 2;

export default function FeatureVisual({ type }) {
  if (type === 'week') {
    return (
      <div className="feature-visual feature-visual--week" aria-hidden="true">
        {weekDays.map((day, index) => (
          <div key={day.id} className={`feature-visual__day${index === 0 ? ' is-active' : ''}`}>
            <span className="feature-visual__day-name">{day.short}</span>
            <ul className="feature-visual__dishes">
              {day.meals.map((meal) => (
                <li key={meal.type}>{meal.dish}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'macros') {
    return (
      <div className="feature-visual" aria-hidden="true">
        <MacroSummaryCard totals={mondayTotals} />
      </div>
    );
  }

  if (type === 'shopping') {
    return (
      <ul className="feature-visual feature-visual--shopping" aria-hidden="true">
        {shoppingSample.map((item, index) => (
          <li key={item.id} className={`feature-visual__check${index < checkedCount ? ' is-checked' : ''}`}>
            <span className="feature-visual__box">
              <Icon name="check" size={16} />
            </span>
            <span className="feature-visual__check-name">{item.name}</span>
            <span className="feature-visual__check-qty">{item.qty}</span>
          </li>
        ))}
      </ul>
    );
  }

  return null;
}
