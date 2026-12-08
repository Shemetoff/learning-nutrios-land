const env = import.meta.env;

const read = (value) => (typeof value === 'string' && value.trim() ? value.trim() : null);

export const siteConfig = {
  appUrl: read(env.VITE_APP_URL),
  waitlistEndpoint: read(env.VITE_WAITLIST_ENDPOINT),
  waitlistExternalUrl: read(env.VITE_WAITLIST_URL),
  contactEmail: read(env.VITE_CONTACT_EMAIL),
  privacyUrl: read(env.VITE_PRIVACY_URL),
  termsUrl: read(env.VITE_TERMS_URL),
};

export const primaryCtaHref = siteConfig.appUrl ?? '#waitlist';
