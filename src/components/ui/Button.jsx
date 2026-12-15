import { Link } from 'react-router';
import './Button.css';
import { layoutCopy } from '../../content/interface.js';
import { supportsPageTransition } from '../../lib/navigation.js';
import { getSafeHref } from '../../lib/safeUrl.js';

export function Button({
  variant = 'primary',
  to,
  href,
  external = false,
  type = 'button',
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const classes = ['btn', `btn--${variant}`, className]
    .filter(Boolean)
    .join(' ');

  if (to) {
    return (
      <Link to={to} viewTransition={supportsPageTransition()} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  const safeHref = getSafeHref(href);
  if (safeHref) {
    return (
      <a
        href={safeHref}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...props}
      >
        {children}
        {external && <span className="sr-only">{layoutCopy.newTab}</span>}
      </a>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
