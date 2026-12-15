import './VideoBlock.css';
import { mediaCopy } from '../../content/interface.js';

const RATIO_CSS = {
  '16:9': 'var(--ratio-16-9)',
  '4:3': 'var(--ratio-4-3)',
  '3:2': 'var(--ratio-3-2)',
  '1:1': 'var(--ratio-1-1)',
  '4:5': 'var(--ratio-4-5)',
};

const YOUTUBE_HOSTS = new Set([
  'youtu.be',
  'www.youtu.be',
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtube-nocookie.com',
  'www.youtube-nocookie.com',
]);
const VIMEO_HOSTS = new Set(['vimeo.com', 'www.vimeo.com', 'player.vimeo.com']);
const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{6,32}$/;
const VIMEO_ID_RE = /^\d{1,16}$/;

function getEmbedUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
      return { kind: 'file', src: trimmed };
    }
    try {
      const parsedFile = new URL(trimmed);
      if (parsedFile.protocol === 'https:') {
        return { kind: 'file', src: trimmed };
      }
    } catch {
      return null;
    }
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();

    if (host === 'youtu.be' || host === 'www.youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0] || '';
      return YOUTUBE_ID_RE.test(id)
        ? { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${id}` }
        : null;
    }

    if (YOUTUBE_HOSTS.has(host)) {
      const id = parsed.pathname.startsWith('/embed/')
        ? parsed.pathname.split('/').filter(Boolean)[1] || ''
        : parsed.searchParams.get('v') || '';
      return YOUTUBE_ID_RE.test(id)
        ? { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${id}` }
        : null;
    }

    if (VIMEO_HOSTS.has(host)) {
      const id = parsed.pathname.split('/').filter(Boolean).pop() || '';
      return VIMEO_ID_RE.test(id)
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
            referrerPolicy="strict-origin-when-cross-origin"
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
