import { getCapabilities } from '../../lib/siteContent.js';
import { Container } from '../layout/Container.jsx';
import { SectionLabel } from '../ui/SectionLabel.jsx';
import './Capabilities.css';
import { layoutCopy } from '../../content/interface.js';

export function Capabilities() {
  const capabilities = getCapabilities();
  return (
    <section className="capabilities section rule-top">
      <Container>
        <div className="grid-12 capabilities__grid">
          <div className="capabilities__intro">
            <SectionLabel index="02">{layoutCopy.capabilities}</SectionLabel>
            <h2 className="capabilities__title">
              {layoutCopy.capabilitiesHeading}
            </h2>
          </div>

          <div className="capabilities__rows">
            {capabilities.map((cap) => (
              <div key={cap.id} className="capabilities__row">
                <div className="capabilities__row-head">
                  <span className="label tabular-nums capabilities__index">
                    {cap.index}
                  </span>
                  <h3 className="capabilities__name">{cap.title}</h3>
                  {cap.summary && (
                    <p className="capabilities__summary">{cap.summary}</p>
                  )}
                </div>

                <ul className="capabilities__items">
                  {cap.items.map((item) => (
                    <li key={item} className="capabilities__item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
