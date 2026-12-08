import { weekMenu } from '../../data/demoData.js';

export default function WeeklyMenuPreview({ selectedDayId, onSelectDay, onOpenDiary }) {
  const selectedDay = weekMenu.find((day) => day.id === selectedDayId) ?? weekMenu[0];

  return (
    <div className="week-preview">
      <div className="week-preview__days" role="group" aria-label="Дни недели">
        {weekMenu.map((day) => {
          const isSelected = day.id === selectedDay.id;
          return (
            <button
              key={day.id}
              type="button"
              className={`day-chip${isSelected ? ' is-selected' : ''}`}
              aria-pressed={isSelected}
              aria-label={day.label}
              onClick={() => onSelectDay(day.id)}
            >
              {day.short}
            </button>
          );
        })}
      </div>

      <div className="week-preview__day">
        <h4 className="preview-heading">{selectedDay.label}</h4>
        <ul className="meal-list">
          {selectedDay.meals.map((meal) => (
            <li className="meal-list__item" key={meal.type}>
              <span className="meal-list__type">{meal.type}</span>
              <span className="meal-list__dish">{meal.dish}</span>
            </li>
          ))}
        </ul>
        <button type="button" className="text-button" onClick={onOpenDiary}>
          Открыть дневник за {selectedDay.accusative}
        </button>
      </div>
    </div>
  );
}
