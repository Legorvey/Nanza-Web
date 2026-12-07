import { siteConfig } from '../../content/site.config.js';
import { Container } from '../layout/Container.jsx';
import { Button } from '../ui/Button.jsx';
import './Hero.css';

export function Hero() {
  const showAvailability =
    siteConfig.availability?.enabled && Boolean(siteConfig.availability?.text);

  return (
    <section className="hero section-sm">
      <Container>
        <div className="grid-12 hero__grid">
          <div className="hero__main">
            <h1 className="hero__headline">{siteConfig.home.headline}</h1>
            <p className="hero__subheadline">{siteConfig.home.subheadline}</p>
            <div className="hero__actions">
              <Button to="/work">{siteConfig.home.ctaPrimary}</Button>
              <Button variant="secondary" to="/about">
                {siteConfig.home.ctaSecondary}
              </Button>
            </div>
          </div>

          <aside className="hero__aside" aria-label="Role and availability">
            <div className="hero__meta-group">
              <p className="label">Focus</p>
              <p className="hero__meta-value">{siteConfig.role}</p>
            </div>

            {showAvailability ? (
              <div className="hero__meta-group">
                <p className="label">Availability</p>
                <p className="hero__meta-value">{siteConfig.availability.text}</p>
              </div>
            ) : null}
          </aside>
        </div>
      </Container>
    </section>
  );
}
