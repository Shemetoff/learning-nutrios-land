export default function Button({ href, variant = 'primary', size = 'md', className = '', children, ...rest }) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();
  const isExternal = typeof href === 'string' && /^https?:\/\//.test(href);

  if (href) {
    return (
      <a className={classes} href={href} {...(isExternal ? { rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} type="button" {...rest}>
      {children}
    </button>
  );
}
