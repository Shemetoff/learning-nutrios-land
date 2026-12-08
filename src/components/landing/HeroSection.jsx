import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';
import Badge from '../ui/Badge.jsx';
import MacroSummaryCard from './MacroSummaryCard.jsx';
import { ctaLabels, demoLabel, hero, sectionIds } from '../../data/landingContent.js';
import { getDayTotals, macroLabels, weekMenu } from '../../data/demoData.js';
import { primaryCtaHref } from '../../config/siteConfig.js';

const today = weekMenu[0];
const todayTotals = getDayTotals(today);
const lunch = today.meals[1];
const [featuredDish] = lunch.items;

export default function HeroSection() {
  return (
    <section id={sectionIds.hero} className="hero" aria-labelledby="hero-title">
      <Container className="hero__inner">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title">
            {hero.titleLines.map((line) => (
              <span key={line} className="hero__title-line">
                {line}{' '}
              </span>
            ))}
          </h1>
          <p className="hero__lead">{hero.description}</p>
          <div className="hero__actions">
            <Button href={primaryCtaHref} size="lg">
              {ctaLabels.primary}
            </Button>
            <Button href={`#${sectionIds.demo}`} variant="secondary" size="lg">
              {ctaLabels.secondary}
            </Button>
          </div>
          <p className="hero__note">{hero.note}</p>
        </div>

        <figure className="board" aria-labelledby="hero-board-caption">
          <figcaption id="hero-board-caption" className="board__caption">
            <Badge>{demoLabel}</Badge>
          </figcaption>

          <div className="board__week">
            <p className="board__label" id="hero-week-label">
              Неделя
            </p>
            <ol className="board__days" aria-labelledby="hero-week-label">
              {weekMenu.map((day) => (
                <li key={day.id} className={`board__day${day.id === today.id ? ' is-today' : ''}`}>
                  <span className="board__day-name">{day.short}</span>
                  <span className="board__day-meals" aria-hidden="true">
                    {day.meals.map((meal) => (
                      <span key={meal.type} />
                    ))}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="board__grid">
            <div className="board__plan">
              <p className="board__label">{today.label}</p>
              <ul className="board__meals">
                {today.meals.map((meal) => (
                  <li key={meal.type}>
                    <span className="board__meal-type">{meal.type}</span>
                    <span className="board__meal-dish">{meal.dish}</span>
                  </li>
                ))}
              </ul>
            </div>
            <MacroSummaryCard totals={todayTotals} className="board__summary" />
          </div>

          <div className="board__meal-card">
            <p className="board__label">{lunch.type}</p>
            <p className="board__meal-name">{featuredDish.name}</p>
            <p className="board__meal-meta">
              {featuredDish.portion}, ≈ {featuredDish.kcal} ккал
            </p>
            <ul className="board__chips">
              {macroLabels.map(({ key, short, label }) => (
                <li key={key} className={`chip chip--${key}`}>
                  <abbr title={label}>{short}</abbr> {featuredDish[key]} г
                </li>
              ))}
            </ul>
          </div>
        </figure>
      </Container>
    </section>
  );
}
