import { siteConfig } from '../../content/site.config.js';
import { Container } from '../layout/Container.jsx';
import { Button } from '../ui/Button.jsx';
import './Hero.css';
import { heroCopy } from '../../content/interface.js';
import { useRef } from 'react';
import { DisciplineIndex } from '../ui/DisciplineIndex.jsx';
import { useHeroMotion } from '../../lib/useHeroMotion.js';

export function Hero() {
  const rootRef = useRef(null);
  useHeroMotion(rootRef);
  const showAvailability =
    siteConfig.availability?.enabled && Boolean(siteConfig.availability?.text);

  return (
    <section ref={rootRef} className="hero section-sm">
      <Container>
        <div className="grid-12 hero__grid">
          <div className="hero__main">
            <h1
              className="hero__headline"
              aria-label={siteConfig.home.headline}
            >
              {siteConfig.home.headlinePhrases.map((phrase, index) => (
                <span
                  key={phrase}
                  className="hero__phrase-frame"
                  aria-hidden="true"
                >
                  <span className="hero__phrase">
                    {index > 0 && ' '}
                    {phrase}
                  </span>
                </span>
              ))}
            </h1>
            <p className="hero__subheadline">{siteConfig.home.subheadline}</p>
            <div className="hero__actions">
              <Button to="/work">{siteConfig.home.ctaPrimary}</Button>
              <Button
                variant="secondary"
                href={siteConfig.resume.href}
                external
              >
                {siteConfig.home.ctaSecondary}
              </Button>
            </div>
          </div>

          <aside className="hero__aside" aria-label={heroCopy.metadata}>
            <div className="hero__meta-group">
              <p className="label">{heroCopy.university}</p>
              <p className="hero__meta-value">
                {heroCopy.institution}
                <br />
                {heroCopy.degree}
              </p>
            </div>
            <div className="hero__meta-group hero__focus">
              <p className="label">{heroCopy.focus}</p>
              <DisciplineIndex />
            </div>

            {showAvailability ? (
              <div className="hero__meta-group">
                <p className="label">{heroCopy.availability}</p>
                <p className="hero__meta-value">
                  {siteConfig.availability.text}
                </p>
              </div>
            ) : null}
          </aside>
        </div>
      </Container>
    </section>
  );
}
