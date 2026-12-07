import './TextBlock.css';

export function TextBlock({ heading, body }) {
  if (!body || (Array.isArray(body) && body.length === 0)) return null;

  const paragraphs = Array.isArray(body) ? body : [body];

  return (
    <div className="block-text">
      {heading ? <h3 className="block-text__heading">{heading}</h3> : null}
      <div className="block-text__body">
        {paragraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
