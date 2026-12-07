import { aboutContent } from '../../content/about.js';
import { Container } from '../layout/Container.jsx';
import { Button } from '../ui/Button.jsx';
import { Figure } from '../ui/Figure.jsx';
import { SectionLabel } from '../ui/SectionLabel.jsx';
import './AboutTeaser.css';

export function AboutTeaser() {
  const { portrait, teaser, tools } = aboutContent;

  return (
    <section className="about-teaser section rule-top">
      <Container>
        <div className="grid-12 about-teaser__grid">
          <div className="about-teaser__media">
            <Figure
              src={portrait.src}
              alt={portrait.alt}
              ratio={portrait.ratio}
              width={portrait.width}
              height={portrait.height}
              objectPosition={portrait.objectPosition}
              label={portrait.label}
              dimensions={portrait.dimensions}
            />
          </div>

          <div className="about-teaser__content">
            <SectionLabel index="03">About</SectionLabel>
            <h2 className="about-teaser__title">Background and working focus</h2>
            <p className="about-teaser__copy">{teaser}</p>
            <p className="about-teaser__tools">
              <span className="label">Tools:</span> {tools.join(', ')}
            </p>
            <div className="about-teaser__action">
              <Button variant="secondary" to="/about">
                Read full profile
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
