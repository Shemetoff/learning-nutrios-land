import { useRef, useState } from 'react';
import Section from '../layout/Section.jsx';
import Badge from '../ui/Badge.jsx';
import WeeklyMenuPreview from './WeeklyMenuPreview.jsx';
import NutritionDiaryPreview from './NutritionDiaryPreview.jsx';
import ShoppingListPreview from './ShoppingListPreview.jsx';
import MacroSummaryCard from './MacroSummaryCard.jsx';
import { appPreview, sectionIds } from '../../data/landingContent.js';
import { getDayTotals, weekMenu } from '../../data/demoData.js';

const { tabs } = appPreview;

export default function AppPreviewSection() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const [selectedDayId, setSelectedDayId] = useState(weekMenu[0].id);
  const [checked, setChecked] = useState({});
  const tabRefs = useRef({});

  const selectedDay = weekMenu.find((day) => day.id === selectedDayId) ?? weekMenu[0];
  const dayTotals = getDayTotals(selectedDay);
  const dayName = selectedDay.label.toLowerCase();

  const activate = (id, focus = false) => {
    setActiveTab(id);
    if (focus) tabRefs.current[id]?.focus();
  };

  const onTabKeyDown = (event, index) => {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];

    if (next === undefined) return;
    event.preventDefault();
    activate(tabs[next].id, true);
  };

  const toggleItem = (id) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <Section id={sectionIds.demo} labelledBy="demo-title" tone="dark" className="demo">
      <div className="demo__intro">
        <h2 id="demo-title" className="section-title">
          {appPreview.title}
        </h2>
        <p className="section-lead">{appPreview.text}</p>
      </div>

      <div className="app-shell">
        <div className="app-shell__bar">
          <Badge tone="strong">{appPreview.label}</Badge>
          <div className="tabs" role="tablist" aria-label="Экраны демонстрации">
            {tabs.map((tab, index) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  ref={(node) => {
                    tabRefs.current[tab.id] = node;
                  }}
                  id={`demo-tab-${tab.id}`}
                  className={`tabs__tab${isActive ? ' is-active' : ''}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`demo-panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => activate(tab.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="app-shell__body">
          <div className="app-shell__main">
            <div
              id="demo-panel-menu"
              role="tabpanel"
              aria-labelledby="demo-tab-menu"
              tabIndex={0}
              hidden={activeTab !== 'menu'}
              className="tab-panel"
            >
              <WeeklyMenuPreview
                selectedDayId={selectedDayId}
                onSelectDay={setSelectedDayId}
                onOpenDiary={() => activate('diary', true)}
              />
            </div>

            <div
              id="demo-panel-diary"
              role="tabpanel"
              aria-labelledby="demo-tab-diary"
              tabIndex={0}
              hidden={activeTab !== 'diary'}
              className="tab-panel"
            >
              <NutritionDiaryPreview meals={selectedDay.meals} title={`Дневник: ${dayName}`} />
              <MacroSummaryCard totals={dayTotals} className="macro-card--inline app-shell__mobile-summary" />
            </div>

            <div
              id="demo-panel-shopping"
              role="tabpanel"
              aria-labelledby="demo-tab-shopping"
              tabIndex={0}
              hidden={activeTab !== 'shopping'}
              className="tab-panel"
            >
              <ShoppingListPreview checked={checked} onToggle={toggleItem} note={appPreview.localStateNote} />
            </div>
          </div>

          <aside className="app-shell__aside" aria-label="Сводка дня в демонстрации">
            <MacroSummaryCard title={`Сводка: ${dayName}`} totals={dayTotals} />
            <p className="preview-note">Пример данных. Значения ориентировочные.</p>
          </aside>
        </div>
      </div>
    </Section>
  );
}
