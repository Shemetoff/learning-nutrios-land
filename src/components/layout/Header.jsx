import { useEffect, useRef, useState } from 'react';
import Container from './Container.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import { brand, ctaLabels, navigation, sectionIds } from '../../data/landingContent.js';
import { primaryCtaHref } from '../../config/siteConfig.js';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 960px)');
    const onBreakpoint = (event) => event.matches && setIsOpen(false);

    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onBreakpoint);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onBreakpoint);
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <header className={`site-header${isOpen ? ' is-open' : ''}`}>
      <Container className="site-header__inner">
        <a className="logo" href={`#${sectionIds.hero}`} onClick={close}>
          <span className="logo__name">{brand.name}</span>
          <span className="logo__tagline">{brand.tagline}</span>
        </a>

        <button
          ref={toggleRef}
          className="site-header__toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="site-nav"
          aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setIsOpen((open) => !open)}
        >
          <Icon name={isOpen ? 'close' : 'menu'} />
        </button>

        <div id="site-nav" className="site-header__panel">
          <nav aria-label="Основная навигация">
            <ul className="site-nav">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a className="site-nav__link" href={item.href} onClick={close}>
                    <span className="site-nav__label">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <Button href={primaryCtaHref} size="sm" onClick={close}>
            {ctaLabels.primary}
          </Button>
        </div>
      </Container>
    </header>
  );
}
