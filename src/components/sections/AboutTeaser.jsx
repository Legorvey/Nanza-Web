import { getAboutContent } from '../../lib/siteContent.js';
import { Container } from '../layout/Container.jsx';
import { Button } from '../ui/Button.jsx';
import { Figure } from '../ui/Figure.jsx';
import { SectionLabel } from '../ui/SectionLabel.jsx';
import './AboutTeaser.css';
import { aboutCopy } from '../../content/interface.js';

export function AboutTeaser() {
  const { portrait, teaser, strengths } = getAboutContent();

  return (
    <section className="about-teaser section rule-top">
      <Container>
        <div className="grid-12 about-teaser__grid">
          <div className="about-teaser__media" data-motion="portrait">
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
            <SectionLabel index="03">{aboutCopy.title}</SectionLabel>
            <h2 className="about-teaser__title">{aboutCopy.teaserHeading}</h2>
            <p className="about-teaser__copy">{teaser}</p>
            <p className="about-teaser__tools">
              <span className="label">{aboutCopy.strengths}: </span>
              {strengths.join(' / ')}
            </p>
            <div className="about-teaser__action">
              <Button variant="secondary" to="/about">
                {aboutCopy.action}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
