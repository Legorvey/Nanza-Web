import { useEffect } from 'react';
import { DeckBlock } from './DeckBlock.jsx';
import { GalleryBlock } from './GalleryBlock.jsx';
import { ImageBlock } from './ImageBlock.jsx';
import { QuoteBlock } from './QuoteBlock.jsx';
import { TextBlock } from './TextBlock.jsx';
import { VideoBlock } from './VideoBlock.jsx';

export function BlockRenderer({ blocks = [] }) {
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const validTypes = new Set(['text', 'image', 'gallery', 'video', 'deck', 'quote']);
    blocks.forEach((block) => {
      if (block && !validTypes.has(block.type)) {
        console.warn(`[BlockRenderer] Unknown block type: "${block.type}"`);
      }
    });
  }, [blocks]);

  if (!blocks || blocks.length === 0) return null;

  return blocks.map((block, idx) => {
    if (!block) return null;
    const key = `${block.type}-${idx}`;

    switch (block.type) {
      case 'text':
        return <TextBlock key={key} heading={block.heading} body={block.body} />;
      case 'image':
        return (
          <ImageBlock
            key={key}
            src={block.src}
            srcSet={block.srcSet}
            sizes={block.sizes}
            alt={block.alt}
            ratio={block.ratio}
            caption={block.caption}
            layout={block.layout}
            label={block.label}
            dimensions={block.dimensions}
            priority={block.priority}
          />
        );
      case 'gallery':
        return <GalleryBlock key={key} items={block.items} columns={block.columns} />;
      case 'video':
        return (
          <VideoBlock
            key={key}
            url={block.url}
            title={block.title}
            caption={block.caption}
            ratio={block.ratio}
          />
        );
      case 'deck':
        return <DeckBlock key={key} url={block.url} label={block.label} note={block.note} />;
      case 'quote':
        return <QuoteBlock key={key} text={block.text} attribution={block.attribution} />;
      default:
        return null;
    }
  });
}
