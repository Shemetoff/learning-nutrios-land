import { macroLabels, sumMacros } from '../../data/demoData.js';

export default function NutritionDiaryPreview({ meals, title }) {
  return (
    <div className="diary">
      {title && <h4 className="preview-heading">{title}</h4>}
      {meals.map((meal) => {
        const totals = sumMacros(meal.items);
        return (
          <div className="diary__meal" key={meal.type}>
            <div className="diary__meal-head">
              <p className="diary__meal-type">{meal.type}</p>
              <p className="diary__meal-total">≈ {totals.kcal} ккал</p>
            </div>
            <ul className="diary__items">
              {meal.items.map((item) => (
                <li className="diary__item" key={item.name}>
                  <span className="diary__item-name">
                    {item.name}
                    <span className="diary__portion">{item.portion}</span>
                  </span>
                  <span className="diary__item-macros">
                    {macroLabels.map(({ key, short, label }) => (
                      <abbr key={key} title={label} className="diary__macro">
                        {short} {item[key]}
                      </abbr>
                    ))}
                    <span className="diary__kcal">{item.kcal} ккал</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
