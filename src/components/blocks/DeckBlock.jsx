import { TextLink } from '../ui/TextLink.jsx';
import './DeckBlock.css';
import { mediaCopy } from '../../content/interface.js';

export function DeckBlock({ url, label = mediaCopy.deck, note }) {
  if (!url) return null;
  return (
    <div className="block-deck">
      <div className="block-deck__meta">
        <p className="label block-deck__kicker">{mediaCopy.document}</p>
        <p className="block-deck__title">{label}</p>
        {note ? <p className="block-deck__note">{note}</p> : null}
      </div>

      <div className="block-deck__action">
        {url ? (
          <TextLink href={url} external>
            {mediaCopy.openDocument}
          </TextLink>
        ) : (
          <span className="block-deck__pending">Document pending</span>
        )}
      </div>
    </div>
  );
}
