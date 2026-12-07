import './VideoBlock.css';
import { mediaCopy } from '../../content/interface.js';

const RATIO_CSS = {
  '16:9': 'var(--ratio-16-9)',
  '4:3': 'var(--ratio-4-3)',
  '3:2': 'var(--ratio-3-2)',
  '1:1': 'var(--ratio-1-1)',
  '4:5': 'var(--ratio-4-5)',
};

function getEmbedUrl(rawUrl) {
  if (!rawUrl) return null;

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(rawUrl)) {
    return { kind: 'file', src: rawUrl };
  }

  try {
    const parsed = new URL(rawUrl);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '');
      return id
        ? { kind: 'iframe', src: `https://www.youtube.com/embed/${id}` }
        : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) {
        return { kind: 'iframe', src: rawUrl };
      }
      const id = parsed.searchParams.get('v');
      return id
        ? { kind: 'iframe', src: `https://www.youtube.com/embed/${id}` }
        : null;
    }
    if (parsed.hostname.includes('vimeo.com')) {
      const id = parsed.pathname.split('/').filter(Boolean).pop();
      return id
        ? { kind: 'iframe', src: `https://player.vimeo.com/video/${id}` }
        : null;
    }
  } catch {
    return null;
  }

  return null;
}

export function VideoBlock({
  url,
  title = mediaCopy.video,
  caption,
  ratio = '16:9',
}) {
  const aspectRatio = RATIO_CSS[ratio] || RATIO_CSS['16:9'];
  const media = getEmbedUrl(url);
  if (!media) return null;

  return (
    <figure className="block-video">
      <div className="block-video__frame" style={{ aspectRatio }}>
        {media?.kind === 'file' ? (
          <video className="block-video__media" controls preload="metadata">
            <source src={media.src} />
            <track kind="captions" />
          </video>
        ) : media?.kind === 'iframe' ? (
          <iframe
            className="block-video__media"
            src={media.src}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="block-video__placeholder">
            <div className="block-video__placeholder-inner">
              <span className="block-video__tag label">VIDEO {ratio}</span>
              <span className="block-video__title">{title}</span>
              <span className="block-video__hint">Pending embed URL</span>
            </div>
          </div>
        )}
      </div>
      {caption ? (
        <figcaption className="block-video__caption">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
