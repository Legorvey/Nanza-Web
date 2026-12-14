import { siteConfig } from '../../content/site.config.js';
import './Hero.css';

export function Hero() {
  const [opening, closing] = siteConfig.home.headlinePhrases;
  return (
    <section className="hero">
      <div className="hero-swatches" aria-hidden="true">
        <i /><i /><i />
      </div>
      <h1>{opening} <em>{closing}</em></h1>
      <div className="hero-film" aria-hidden="true">
        <i /><i /><i />
      </div>
    </section>
  );
}
