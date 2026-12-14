import { siteConfig } from '../../content/site.config.js';
import { useRef } from 'react';
import { CommunicationStillLife } from './artwork/CommunicationStillLife.jsx';
import { CreativeStillLife } from './artwork/CreativeStillLife.jsx';
import { useArtworkMotion } from './artwork/useArtworkMotion.js';
import './Hero.css';

export function Hero() {
  const [opening, closing] = siteConfig.home.headlinePhrases;
  const hero = useRef(null);
  useArtworkMotion(hero);
  return (
    <section className="hero" ref={hero}>
      <CreativeStillLife />
      <h1>{opening} <em>{closing}</em></h1>
      <CommunicationStillLife />
    </section>
  );
}
