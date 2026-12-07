import './Quote.css';

export function Quote({ text, attribution, className = '' }) {
  if (!text) return null;

  const classes = ['pull-quote', className].filter(Boolean).join(' ');

  return (
    <figure className={classes}>
      <blockquote className="pull-quote__text">
        <p>{text}</p>
      </blockquote>
      {attribution ? (
        <figcaption className="pull-quote__attribution">{attribution}</figcaption>
      ) : null}
    </figure>
  );
}
