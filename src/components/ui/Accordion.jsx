import { useId, useState } from 'react';
import Icon from './Icon.jsx';

export default function Accordion({ items, headingLevel = 3 }) {
  const [openId, setOpenId] = useState(null);
  const baseId = useId();
  const Heading = `h${headingLevel}`;

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;

        return (
          <div className={`accordion__item${isOpen ? ' is-open' : ''}`} key={item.id}>
            <Heading className="accordion__heading">
              <button
                id={buttonId}
                className="accordion__trigger"
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span>{item.question}</span>
                <span className="accordion__icon">
                  <Icon name="plus" size={20} />
                </span>
              </button>
            </Heading>
            <div
              id={panelId}
              className="accordion__panel"
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
            >
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
