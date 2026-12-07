import { Container } from '../components/layout/Container.jsx';
import { Button } from '../components/ui/Button.jsx';
import { SectionLabel } from '../components/ui/SectionLabel.jsx';
import { siteConfig } from '../content/site.config.js';
import './NotFound.css';

export default function NotFound() {
  return (
    <>
      <title>{`Page Not Found | ${siteConfig.name}`}</title>
      <meta name="description" content="The requested page could not be found." />

      <section className="not-found section">
        <Container>
          <div className="not-found__inner">
            <SectionLabel index="404">Not Found</SectionLabel>
            <h1 className="not-found__title">Page not found</h1>
            <p className="not-found__copy">
              The page you requested does not exist, or the link may have moved.
            </p>
            <div className="not-found__actions">
              <Button to="/">Return home</Button>
              <Button variant="secondary" to="/work">
                Browse work
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
