import { Figure } from '../ui/Figure.jsx';
import './GalleryBlock.css';

export function GalleryBlock({ items = [], columns = 2 }) {
  if (!items || items.length === 0) return null;

  const colCount = columns === 3 ? 3 : 2;

  return (
    <div className={`block-gallery block-gallery--cols-${colCount}`}>
      {items.map((item, idx) => (
        <Figure
          key={`${item.alt || item.label || 'gallery'}-${idx}`}
          src={item.src}
          srcSet={item.srcSet}
          sizes={item.sizes}
          alt={item.alt || ''}
          ratio={item.ratio || '4:3'}
          caption={item.caption}
          label={item.label || `Gallery frame ${idx + 1}`}
          dimensions={item.dimensions}
        />
      ))}
    </div>
  );
}
