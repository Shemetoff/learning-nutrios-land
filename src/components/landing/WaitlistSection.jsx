import { useRef, useState } from 'react';
import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';
import { sectionIds, waitlist } from '../../data/landingContent.js';
import { siteConfig } from '../../config/siteConfig.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const REQUEST_TIMEOUT_MS = 15000;

function validate(email) {
  if (!email) return waitlist.errors.empty;
  if (!EMAIL_PATTERN.test(email)) return waitlist.errors.invalid;
  return null;
}

function WaitlistForm({ endpoint }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [fieldError, setFieldError] = useState(null);
  const inputRef = useRef(null);

  const onSubmit = async (event) => {
    event.preventDefault();
    const value = email.trim();
    const error = validate(value);

    if (error) {
      setFieldError(error);
      setStatus('idle');
      inputRef.current?.focus();
      return;
    }

    setFieldError(null);
    setStatus('loading');

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: value }),
        signal: controller.signal,
      });
      setStatus(response.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timer);
    }
  };

  const isLoading = status === 'loading';
  const describedBy = ['waitlist-hint', fieldError && 'waitlist-error'].filter(Boolean).join(' ');

  return (
    <>
      {status !== 'success' && (
        <form className="waitlist__form" onSubmit={onSubmit} noValidate aria-busy={isLoading}>
          <label className="waitlist__label" htmlFor="waitlist-email">
            {waitlist.emailLabel}
          </label>
          <div className="waitlist__row">
            <input
              ref={inputRef}
              id="waitlist-email"
              className="waitlist__input"
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              placeholder="name@example.ru"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={Boolean(fieldError)}
              aria-describedby={describedBy}
              disabled={isLoading}
            />
            <button className="btn btn--primary btn--lg" type="submit" disabled={isLoading}>
              {isLoading ? waitlist.submitting : waitlist.submit}
            </button>
          </div>
          <p id="waitlist-hint" className="waitlist__hint">
            {waitlist.emailHint}
          </p>
          {fieldError && (
            <p id="waitlist-error" className="waitlist__error">
              {fieldError}
            </p>
          )}
        </form>
      )}

      <div className="waitlist__status" aria-live="polite" role="status">
        {status === 'success' && <p className="waitlist__success">{waitlist.success}</p>}
        {status === 'error' && <p className="waitlist__error">{waitlist.errors.network}</p>}
      </div>
    </>
  );
}

function WaitlistFallback() {
  if (siteConfig.waitlistExternalUrl) {
    return (
      <div className="waitlist__fallback">
        <p>{waitlist.externalText}</p>
        <Button href={siteConfig.waitlistExternalUrl} size="lg" target="_blank">
          {waitlist.submit}
        </Button>
      </div>
    );
  }

  if (siteConfig.contactEmail) {
    return (
      <div className="waitlist__fallback">
        <p>{waitlist.contactText}</p>
        <Button href={`mailto:${siteConfig.contactEmail}`} size="lg">
          {siteConfig.contactEmail}
        </Button>
      </div>
    );
  }

  return <p className="waitlist__fallback">{waitlist.closedText}</p>;
}

export default function WaitlistSection() {
  return (
    <section id={sectionIds.waitlist} className="waitlist" aria-labelledby="waitlist-title">
      <Container className="waitlist__inner">
        <h2 id="waitlist-title" className="waitlist__title">
          {waitlist.title}
        </h2>
        <p className="section-lead waitlist__lead">{waitlist.text}</p>
        <div className="waitlist__action">
          {siteConfig.waitlistEndpoint ? <WaitlistForm endpoint={siteConfig.waitlistEndpoint} /> : <WaitlistFallback />}
        </div>
      </Container>
    </section>
  );
}
