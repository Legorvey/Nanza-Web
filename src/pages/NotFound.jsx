import { Container } from '../components/layout/Container.jsx';
import { Button } from '../components/ui/Button.jsx';
import { SectionLabel } from '../components/ui/SectionLabel.jsx';
import { siteConfig } from '../content/site.config.js';
import './NotFound.css';
import { notFoundCopy } from '../content/interface.js';
import { useRef } from 'react';
import { usePageMotion } from '../lib/usePageMotion.js';

export default function NotFound() {
  const openingRef = useRef(null);
  usePageMotion(openingRef);
  return (
    <>
      <title>{`${notFoundCopy.title} | ${siteConfig.name}`}</title>
      <meta name="description" content={notFoundCopy.description} />

      <section ref={openingRef} className="not-found section">
        <Container>
          <div className="not-found__inner">
            <SectionLabel index="404">{notFoundCopy.label}</SectionLabel>
            <h1 className="not-found__title">{notFoundCopy.title}</h1>
            <p className="not-found__copy" data-page-lead>{notFoundCopy.text}</p>
            <div className="not-found__actions">
              <Button to="/">{notFoundCopy.home}</Button>
              <Button variant="secondary" to="/work">
                {notFoundCopy.work}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
