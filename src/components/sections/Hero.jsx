import { siteConfig } from '../../content/site.config.js';
import './Hero.css';

export function Hero() {
  const [opening, closing] = siteConfig.home.headlinePhrases;
  return (
    <section className="hero">
      <h1>{opening} <em>{closing}</em></h1>
    </section>
  );
}
