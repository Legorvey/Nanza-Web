import { Container } from '../components/layout/Container.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Figure } from '../components/ui/Figure.jsx';
import { SectionLabel } from '../components/ui/SectionLabel.jsx';
import {
  getAboutContent,
  getEducation,
  getExperience,
} from '../lib/siteContent.js';
import { siteConfig } from '../content/site.config.js';
import './About.css';
import { publicText } from '../lib/content.js';
import { aboutCopy } from '../content/interface.js';
// Stashed for later development: import { ContactBlock } from '../components/sections/ContactBlock.jsx';
import { useRef } from 'react';
import { useEditorialMotion } from '../lib/useEditorialMotion.js';
import { usePageMotion } from '../lib/usePageMotion.js';

export default function About() {
  const rootRef = useRef(null);
  useEditorialMotion(rootRef);
  usePageMotion(rootRef);
  const { portrait, intro, howIWork, strengths, tools } = getAboutContent();
  const experience = getExperience();
  const education = getEducation();

  const visibleExperience = experience.filter(
    (item) => siteConfig.showPlaceholders || !item.placeholder,
  );
  const visibleHowIWork = howIWork.filter(
    (item) => siteConfig.showPlaceholders || !item.placeholder,
  );

  return (
    <>
      <title>{`About | ${siteConfig.name}`}</title>
      <meta name="description" content={aboutCopy.description} />

      <section ref={rootRef} className="about-intro section-sm">
        <Container>
          <div className="grid-12 about-intro__grid">
            <div className="about-intro__content">
              <SectionLabel index="01">{aboutCopy.profile}</SectionLabel>
              <h1 className="about-intro__title">{aboutCopy.title}</h1>
              <p className="about-intro__role" data-page-lead>{siteConfig.role}</p>

              <div className="about-intro__prose">
                {intro
                  .map(publicText)
                  .filter(Boolean)
                  .map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
              </div>

              <div className="about-intro__actions">
                <Button href={siteConfig.resume.href} external>
                  {siteConfig.home.ctaSecondary}
                </Button>
                <Button variant="secondary" to="/work">
                  {siteConfig.home.ctaPrimary}
                </Button>
              </div>
            </div>

            <div className="about-intro__media" data-motion="portrait">
              <Figure
                src={portrait.src}
                alt={portrait.alt}
                ratio={portrait.ratio}
                width={portrait.width}
                height={portrait.height}
                objectPosition={portrait.objectPosition}
                label={portrait.label}
                dimensions={portrait.dimensions}
                priority
              />
            </div>
          </div>
        </Container>
      </section>

      {visibleHowIWork.length > 0 ? (
        <section className="section-sm rule-top">
          <Container>
            <div className="grid-12 about-band__grid">
              <div className="about-band__aside">
                <SectionLabel index="02">{aboutCopy.process}</SectionLabel>
                <h2 className="about-band__title">
                  {aboutCopy.processHeading}
                </h2>
              </div>

              <div className="about-band__main">
                <div className="about-process">
                  {visibleHowIWork.map((step) => (
                    <div key={step.index} className="about-process__item">
                      <span className="label tabular-nums about-process__index">
                        {step.index}
                      </span>
                      <h3 className="about-process__title">{step.title}</h3>
                      <p className="about-process__body">{step.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      {visibleExperience.length > 0 ? (
        <section className="section-sm rule-top">
          <Container>
            <div className="grid-12 about-band__grid">
              <div className="about-band__aside">
                <SectionLabel index="03">{aboutCopy.experience}</SectionLabel>
                <h2 className="about-band__title">
                  {aboutCopy.experienceHeading}
                </h2>
              </div>

              <div className="about-band__main">
                <ul className="about-timeline">
                  {visibleExperience.map((item, idx) => (
                    <li
                      key={`${item.role}-${idx}`}
                      className="about-timeline__item"
                    >
                      <div className="about-timeline__head">
                        <h3 className="about-timeline__role">{item.role}</h3>
                        {item.period ? (
                          <span className="label tabular-nums">
                            {item.period}
                          </span>
                        ) : null}
                      </div>
                      <p className="about-timeline__org">{item.organization}</p>
                      {item.summary ? (
                        <p className="about-timeline__summary">
                          {item.summary}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      {education.length > 0 ? (
        <section className="section-sm rule-top">
          <Container>
            <div className="grid-12 about-band__grid">
              <div className="about-band__aside">
                <SectionLabel index="04">{aboutCopy.education}</SectionLabel>
                <h2 className="about-band__title">
                  {aboutCopy.educationHeading}
                </h2>
              </div>

              <div className="about-band__main">
                <ul className="about-timeline">
                  {education.map((item) => (
                    <li key={item.institution} className="about-timeline__item">
                      <div className="about-timeline__head">
                        <h3 className="about-timeline__role">
                          {item.institution}
                        </h3>
                        {item.period ? (
                          <span className="label tabular-nums">
                            {item.period}
                          </span>
                        ) : null}
                      </div>
                      <p className="about-timeline__org">{item.program}</p>
                      {item.notes ? (
                        <p className="about-timeline__summary">{item.notes}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      <section className="section-sm rule-top">
        <Container>
          <div className="grid-12 about-band__grid">
            <div className="about-band__aside">
              <SectionLabel index="05">{aboutCopy.practice}</SectionLabel>
              <h2 className="about-band__title">{aboutCopy.practiceHeading}</h2>
            </div>

            <div className="about-band__main">
              <div className="about-lists">
                <div>
                  <h3 className="about-lists__heading">
                    {aboutCopy.strengths}
                  </h3>
                  <ul className="about-lists__items">
                    {strengths.map((strength) => (
                      <li key={strength}>{strength}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="about-lists__heading">{aboutCopy.tools}</h3>
                  <ul className="about-lists__items">
                    {tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
      {/* Stashed for later development: <ContactBlock /> */}
    </>
  );
}
