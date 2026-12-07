import { Figure } from '../ui/Figure.jsx';
import './ImageBlock.css';

export function ImageBlock({
  src,
  srcSet,
  sizes,
  alt = '',
  ratio = '16:9',
  caption,
  layout = 'contained',
  label,
  dimensions,
  priority = false,
}) {
  const classes = ['block-image', `block-image--${layout}`].join(' ');

  return (
    <div className={classes}>
      <Figure
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        ratio={ratio}
        caption={caption}
        label={label || (layout === 'full' ? 'Full-width visual' : 'Case study figure')}
        dimensions={dimensions}
        priority={priority}
      />
    </div>
  );
}
