import { useRef } from 'react';
import { getAboutContent } from '../../lib/siteContent.js';
import { Container } from '../layout/Container.jsx';
import { TextLink } from '../ui/TextLink.jsx';
import { useMeetNazwaMotion } from './useMeetNazwaMotion.js';
import './MeetNazwa.css';

export function MeetNazwa() {
  const sectionRef = useRef(null);
  const { portrait, meet, teaser } = getAboutContent();

  const headingPrefix = meet?.headingPrefix || 'Hi, I’m';
  const headingEmphasis = meet?.headingEmphasis || 'Nazwa.';
  const paragraphs =
    Array.isArray(meet?.paragraphs) && meet.paragraphs.length > 0
      ? meet.paragraphs
      : [teaser].filter(Boolean);
  const ctaLabel = meet?.ctaLabel || 'More about me';

  useMeetNazwaMotion(sectionRef);

  return (
    <section
      id="meet-nazwa"
      ref={sectionRef}
      className="meet-nazwa"
      data-motion-scope="self"
      aria-labelledby="meet-nazwa-heading"
    >
      <Container>
        <div className="meet-nazwa__grid">
          <div className="meet-nazwa__header">
            <h2 id="meet-nazwa-heading" className="meet-nazwa__heading">
              {headingPrefix} <em>{headingEmphasis}</em>
            </h2>
          </div>

          <div className="meet-nazwa__media">
            <div className="meet-nazwa__plane" aria-hidden="true" />
            <div className="meet-nazwa__mask">
              <img
                src={portrait.src}
                alt={portrait.alt}
                width={portrait.width}
                height={portrait.height}
                loading="lazy"
                decoding="async"
                className="meet-nazwa__img"
              />
            </div>
          </div>

          <div className="meet-nazwa__copy">
            <div className="meet-nazwa__paragraphs">
              {paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0 ? 'meet-nazwa__lead' : 'meet-nazwa__sublead'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="meet-nazwa__action">
              <TextLink to="/about" className="meet-nazwa__link">
                {ctaLabel}
              </TextLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
