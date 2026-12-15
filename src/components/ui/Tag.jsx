import './Tag.css';

export function Tag({ variant = 'default', className = '', children }) {
  const classes = ['tag', `tag--${variant}`, className].filter(Boolean).join(' ');
  return <span className={classes}>{children}</span>;
}
