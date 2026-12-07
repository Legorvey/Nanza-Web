import { Container } from '../components/layout/Container.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Figure } from '../components/ui/Figure.jsx';
import { SectionLabel } from '../components/ui/SectionLabel.jsx';
import { aboutContent } from '../content/about.js';
import { education } from '../content/education.js';
import { experience } from '../content/experience.js';
import { siteConfig } from '../content/site.config.js';
import './About.css';

export default function About() {
  const { portrait, intro, howIWork, strengths, tools } = aboutContent;

  const visibleExperience = experience.filter(
    (item) => siteConfig.showPlaceholders || !item.placeholder,
  );
  const visibleHowIWork = howIWork.filter(
    (item) => siteConfig.showPlaceholders || !item.placeholder,
  );

  return (
    <>
      <title>{`About | ${siteConfig.name}`}</title>
      <meta
        name="description"
        content="Background, education, working approach, and tools used by Nazwa Az Zahra."
      />

      <section className="about-intro section-sm">
        <Container>
          <div className="grid-12 about-intro__grid">
            <div className="about-intro__content">
              <SectionLabel index="01">Profile</SectionLabel>
              <h1 className="about-intro__title">{siteConfig.name}</h1>
              <p className="about-intro__role">{siteConfig.role}</p>

              <div className="about-intro__prose">
                {intro.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="about-intro__actions">
                <Button href={siteConfig.resume.href} external>
                  Download resume (PDF)
                </Button>
                <Button variant="secondary" to="/work">
                  See selected work
                </Button>
              </div>
            </div>

            <div className="about-intro__media">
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
                <SectionLabel index="02">Process</SectionLabel>
                <h2 className="about-band__title">How I work</h2>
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
                <SectionLabel index="03">Experience</SectionLabel>
                <h2 className="about-band__title">Roles and teams</h2>
              </div>

              <div className="about-band__main">
                <ul className="about-timeline">
                  {visibleExperience.map((item, idx) => (
                    <li key={`${item.role}-${idx}`} className="about-timeline__item">
                      <div className="about-timeline__head">
                        <h3 className="about-timeline__role">{item.role}</h3>
                        {item.period ? (
                          <span className="label tabular-nums">{item.period}</span>
                        ) : null}
                      </div>
                      <p className="about-timeline__org">{item.organization}</p>
                      {item.summary ? (
                        <p className="about-timeline__summary">{item.summary}</p>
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
                <SectionLabel index="04">Education</SectionLabel>
                <h2 className="about-band__title">Academic background</h2>
              </div>

              <div className="about-band__main">
                <ul className="about-timeline">
                  {education.map((item) => (
                    <li key={item.institution} className="about-timeline__item">
                      <div className="about-timeline__head">
                        <h3 className="about-timeline__role">{item.institution}</h3>
                        {item.period ? (
                          <span className="label tabular-nums">{item.period}</span>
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
              <SectionLabel index="05">Practice</SectionLabel>
              <h2 className="about-band__title">Strengths and tools</h2>
            </div>

            <div className="about-band__main">
              <div className="about-lists">
                <div>
                  <h3 className="about-lists__heading">Core strengths</h3>
                  <ul className="about-lists__items">
                    {strengths.map((strength) => (
                      <li key={strength}>{strength}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="about-lists__heading">Production tools</h3>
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
    </>
  );
}
