import { Link } from 'react-router';
import './TextLink.css';
import { layoutCopy } from '../../content/interface.js';
import { supportsPageTransition } from '../../lib/navigation.js';
import { getSafeHref } from '../../lib/safeUrl.js';

export function TextLink({
  to,
  href,
  external = false,
  className = '',
  children,
  ...props
}) {
  const classes = ['text-link', className].filter(Boolean).join(' ');

  if (to) {
    return (
      <Link to={to} viewTransition={supportsPageTransition()} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  const safeHref = getSafeHref(href);
  if (!safeHref) return null;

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
