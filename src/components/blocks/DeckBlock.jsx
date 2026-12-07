import { TextLink } from '../ui/TextLink.jsx';
import './DeckBlock.css';

export function DeckBlock({ url, label = 'Campaign deck (PDF)', note }) {
  return (
    <div className="block-deck">
      <div className="block-deck__meta">
        <p className="label block-deck__kicker">Document</p>
        <p className="block-deck__title">{label}</p>
        {note ? <p className="block-deck__note">{note}</p> : null}
      </div>

      <div className="block-deck__action">
        {url ? (
          <TextLink href={url} external>
            Open document
          </TextLink>
        ) : (
          <span className="block-deck__pending">Document pending</span>
        )}
      </div>
    </div>
  );
}
