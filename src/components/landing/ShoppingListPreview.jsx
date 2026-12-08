import { shoppingList } from '../../data/demoData.js';
import Icon from '../ui/Icon.jsx';

export default function ShoppingListPreview({ checked, onToggle, note }) {
  const total = shoppingList.reduce((sum, group) => sum + group.items.length, 0);
  const done = Object.values(checked).filter(Boolean).length;

  return (
    <div className="shopping">
      <div className="shopping__head">
        <h4 className="preview-heading">Продукты на неделю</h4>
        <p className="shopping__progress">
          Куплено {done} из {total}
        </p>
      </div>
      <div className="shopping__groups">
        {shoppingList.map((group) => (
          <fieldset className="shopping__group" key={group.id}>
            <legend className="shopping__group-name">{group.name}</legend>
            <ul className="shopping__items">
              {group.items.map((item) => {
                const isChecked = Boolean(checked[item.id]);
                return (
                  <li key={item.id}>
                    <label className={`shopping__item${isChecked ? ' is-checked' : ''}`}>
                      <input
                        type="checkbox"
                        className="shopping__checkbox"
                        checked={isChecked}
                        onChange={() => onToggle(item.id)}
                      />
                      <span className="shopping__box" aria-hidden="true">
                        <Icon name="check" size={16} />
                      </span>
                      <span className="shopping__name">{item.name}</span>
                      <span className="shopping__qty">{item.qty}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}
      </div>
      <p className="preview-note">{note}</p>
    </div>
  );
}
