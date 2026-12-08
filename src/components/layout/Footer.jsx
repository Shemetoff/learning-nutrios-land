import Container from './Container.jsx';
import { brand, footer, safety } from '../../data/landingContent.js';
import { siteConfig } from '../../config/siteConfig.js';

export default function Footer() {
  const links = [
    siteConfig.privacyUrl && { label: footer.privacy, href: siteConfig.privacyUrl },
    siteConfig.termsUrl && { label: footer.terms, href: siteConfig.termsUrl },
    siteConfig.contactEmail && { label: footer.contact, href: `mailto:${siteConfig.contactEmail}` },
  ].filter(Boolean);

  return (
    <footer className="site-footer">
      <Container className="site-footer__inner">
        <div className="site-footer__brand">
          <p className="logo logo--footer">
            <span className="logo__name">{brand.name}</span>
            <span className="logo__tagline">{brand.tagline}</span>
          </p>
          <p className="site-footer__safety">{safety.required}</p>
        </div>

        {links.length > 0 && (
          <nav aria-label="Документы и контакты">
            <ul className="site-footer__links">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <p className="site-footer__copy">© {new Date().getFullYear()} {brand.name}</p>
      </Container>
    </footer>
  );
}
