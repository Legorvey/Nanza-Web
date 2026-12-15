import { Figure } from '../ui/Figure.jsx';
import './ImageBlock.css';
import { mediaCopy } from '../../content/interface.js';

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
        label={label || (layout === 'full' ? mediaCopy.full : mediaCopy.figure)}
        dimensions={dimensions}
        priority={priority}
      />
    </div>
  );
}
