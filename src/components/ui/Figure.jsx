import { useEffect, useState } from 'react';
import './Figure.css';
import { mediaCopy } from '../../content/interface.js';

const RATIO_META = {
  '16:9': { css: 'var(--ratio-16-9)', width: 1600, height: 900 },
  '4:3': { css: 'var(--ratio-4-3)', width: 1200, height: 900 },
  '3:2': { css: 'var(--ratio-3-2)', width: 1500, height: 1000 },
  '1:1': { css: 'var(--ratio-1-1)', width: 1200, height: 1200 },
  '4:5': { css: 'var(--ratio-4-5)', width: 1200, height: 1500 },
};

export function Figure({
  src,
  srcSet,
  sizes,
  alt = '',
  decorative = false,
  ratio = '16:9',
  caption,
  priority = false,
  label = mediaCopy.slot,
  dimensions,
  width,
  height,
  objectPosition = 'center',
  className = '',
}) {
  const [loadedSrc, setLoadedSrc] = useState(null);
  const [failedSrc, setFailedSrc] = useState(null);

  const meta = RATIO_META[ratio] || RATIO_META['16:9'];
  const effectiveWidth = width || meta.width;
  const effectiveHeight = height || meta.height;

  useEffect(() => {
    if (import.meta.env.DEV && src && !alt && !decorative) {
      console.warn(`[Figure] Missing alt text for image: ${src}`);
    }
  }, [src, alt, decorative]);

  const hasError = Boolean(src && failedSrc === src);
  const isLoaded = Boolean(src && loadedSrc === src);
  const showPlaceholder = !src || hasError;
  const classes = ['figure', className].filter(Boolean).join(' ');
  const sizeHint = dimensions || `${effectiveWidth}x${effectiveHeight}`;

  return (
    <figure className={classes}>
      <div className="figure__frame" style={{ aspectRatio: meta.css }}>
        {showPlaceholder ? (
          <div className="figure__placeholder">
            <div className="figure__placeholder-inner">
              <span className="figure__placeholder-tag label">
                {mediaCopy.image} {ratio}
              </span>
              <span className="figure__placeholder-label">{label}</span>
              <span className="figure__placeholder-dims tabular-nums">
                {sizeHint}
              </span>
              {alt ? <span className="sr-only">{alt}</span> : null}
            </div>
          </div>
        ) : (
          <img
            src={src}
            srcSet={srcSet}
            sizes={sizes}
            alt={decorative ? '' : alt}
            width={effectiveWidth}
            height={effectiveHeight}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            onLoad={() => setLoadedSrc(src)}
            onError={() => setFailedSrc(src)}
            style={{ objectPosition }}
            className={
              isLoaded || priority ? 'figure__img is-loaded' : 'figure__img'
            }
          />
        )}
      </div>

      {caption ? (
        <figcaption className="figure__caption">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
