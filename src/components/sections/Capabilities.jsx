import { useRef } from 'react';
import { Link } from 'react-router';
import { capabilities as baseCapabilities } from '../../content/capabilities.js';
import { layoutCopy, workCopy } from '../../content/interface.js';
import { supportsPageTransition } from '../../lib/navigation.js';
import { getAllProjects } from '../../lib/projects.js';
import { getCapabilities } from '../../lib/siteContent.js';
import { Container } from '../layout/Container.jsx';
import './Capabilities.css';
import { useDisciplinesMotion } from './useDisciplinesMotion.js';

const PRIMARY_ORDER = ['branding', 'content', 'marketing', 'campaign'];

function resolvePrimaryDisciplines(activeCaps, baseCaps) {
  const byId = new Map();
  baseCaps.forEach((item) => byId.set(item.id, item));
  activeCaps.forEach((item) => byId.set(item.id, item));

  return PRIMARY_ORDER.map((id) => byId.get(id)).filter(Boolean);
}

export function Capabilities() {
  const sectionRef = useRef(null);
  const items = resolvePrimaryDisciplines(getCapabilities(), baseCapabilities);
  const projects = getAllProjects();

  useDisciplinesMotion(sectionRef);

  return (
    <section
      id="disciplines"
      ref={sectionRef}
      className="disciplines"
      data-motion-scope="self"
      aria-labelledby="disciplines-heading"
    >
      <Container>
        <div className="disciplines__header">
          <p className="label">{layoutCopy.capabilities}</p>
          <h2 id="disciplines-heading" className="disciplines__heading">
            {layoutCopy.capabilitiesHeading}
          </h2>
        </div>

        <ul className="disciplines__list">
          {items.map((item) => {
            const count = projects.filter((p) => p.disciplines.includes(item.id)).length;
            const summaryLine = item.summary || item.items.join(' · ');

            return (
              <li key={item.id} className="disciplines__item">
                <Link
                  to={`/work?discipline=${item.id}`}
                  viewTransition={supportsPageTransition()}
                  className="disciplines__row"
                >
                  <span className="disciplines__name">{item.title}</span>
                  <span className="disciplines__detail">
                    <span className="disciplines__summary">{summaryLine}</span>
                    {count > 0 ? (
                      <span className="disciplines__count label tabular-nums">
                        {workCopy.count(count)}
                      </span>
                    ) : null}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
