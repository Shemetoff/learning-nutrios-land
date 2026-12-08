import { macroLabels } from '../../data/demoData.js';

const kcalPerGram = { protein: 4, fat: 9, carbs: 4 };

export default function MacroSummaryCard({ title = 'Сводка за день', totals, className = '' }) {
  const energy = macroLabels.map(({ key }) => totals[key] * kcalPerGram[key]);
  const energySum = energy.reduce((a, b) => a + b, 0) || 1;

  return (
    <div className={`macro-card ${className}`.trim()}>
      <p className="macro-card__title">{title}</p>
      <p className="macro-card__kcal">
        <span className="macro-card__value">≈ {totals.kcal.toLocaleString('ru-RU')}</span>
        <span className="macro-card__unit">ккал</span>
      </p>
      <div className="macro-bar" aria-hidden="true">
        {macroLabels.map(({ key }, index) => (
          <span
            key={key}
            className={`macro-bar__part macro-bar__part--${key}`}
            style={{ flexGrow: energy[index] / energySum }}
          />
        ))}
      </div>
      <dl className="macro-card__list">
        {macroLabels.map(({ key, label }) => (
          <div className="macro-card__row" key={key}>
            <dt>
              <span className={`macro-dot macro-dot--${key}`} aria-hidden="true" />
              {label}
            </dt>
            <dd>{totals[key]} г</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
