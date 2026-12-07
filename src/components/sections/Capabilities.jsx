import { capabilities } from '../../content/capabilities.js';
import { Container } from '../layout/Container.jsx';
import { SectionLabel } from '../ui/SectionLabel.jsx';
import './Capabilities.css';

export function Capabilities() {
  return (
    <section className="capabilities section rule-top">
      <Container>
        <div className="grid-12 capabilities__grid">
          <div className="capabilities__intro">
            <SectionLabel index="02">Capabilities</SectionLabel>
            <h2 className="capabilities__title">What I do</h2>
          </div>

          <div className="capabilities__rows">
            {capabilities.map((cap) => (
              <div key={cap.id} className="capabilities__row">
                <div className="capabilities__row-head">
                  <span className="label tabular-nums capabilities__index">
                    {cap.index}
                  </span>
                  <h3 className="capabilities__name">{cap.title}</h3>
                  <p className="capabilities__summary">{cap.summary}</p>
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
