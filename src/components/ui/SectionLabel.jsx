import './SectionLabel.css';

export function SectionLabel({ index, children, as: Component = 'p', className = '' }) {
  const classes = ['section-label', 'label', className].filter(Boolean).join(' ');

  return (
    <Component className={classes}>
      {index ? (
        <>
          <span className="section-label__index tabular-nums">{index}</span>
          <span className="section-label__sep" aria-hidden="true">
            /
          </span>
          <span>{children}</span>
        </>
      ) : (
        children
      )}
    </Component>
  );
}
