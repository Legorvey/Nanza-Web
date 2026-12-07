import { Link } from 'react-router';
import './TextLink.css';
import { layoutCopy } from '../../content/interface.js';
import { supportsPageTransition } from '../../lib/navigation.js';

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

  return (
    <a
      href={href}
      className={classes}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      {...props}
    >
      {children}
      {external && <span className="sr-only">{layoutCopy.newTab}</span>}
    </a>
  );
}
