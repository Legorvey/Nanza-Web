import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { capabilities as baseCapabilities } from '../../content/capabilities.js';
import { hasCaseStudy } from '../../lib/content.js';
import { supportsPageTransition } from '../../lib/navigation.js';
import { getProjectArtDirection } from '../../lib/projectArtDirection.js';
import { getAllProjects } from '../../lib/projects.js';
import { getCapabilities } from '../../lib/siteContent.js';
import './Capabilities.css';
import { DisciplineIllustration } from './DisciplineIllustration.jsx';
import { useDisciplinesMotion } from './useDisciplinesMotion.js';

const PRIMARY_ORDER = ['branding', 'content', 'marketing', 'campaign'];

function resolvePrimaryDisciplines(activeCaps, baseCaps) {
  const byId = new Map();
  baseCaps.forEach((item) => byId.set(item.id, item));
  activeCaps.forEach((item) => byId.set(item.id, item));
  return PRIMARY_ORDER.map((id) => byId.get(id)).filter(Boolean);
}

function buildSpotlights(items, projects) {
  const used = new Set();
  const map = new Map();
  items.forEach((item) => {
    const matching = projects
      .filter((p) => p.disciplines.includes(item.id))
      .sort((a, b) => {
        if (Boolean(a.featured) !== Boolean(b.featured)) {
          return a.featured ? -1 : 1;
        }
        return a.disciplines.length - b.disciplines.length;
      });
    const pick =
      matching.find((p) => !used.has(p.slug)) || matching[0] || null;
    if (pick) used.add(pick.slug);
    map.set(item.id, pick);
  });
  return map;
}

function formatSummary(item) {
  if (item.summary) return item.summary;
  const list = Array.isArray(item.items) ? item.items : [];
  if (list.length === 0) return '';
  if (list.length === 1) return `${list[0]}.`;
  const formatted = list.map((entry, idx) => {
    if (idx === 0 || entry.startsWith('Instagram')) return entry;
    return `${entry.charAt(0).toLowerCase()}${entry.slice(1)}`;
  });
  if (formatted.length === 2) return `${formatted[0]} and ${formatted[1]}.`;
  return `${formatted.slice(0, -1).join(', ')}, and ${formatted[formatted.length - 1]}.`;
}

export function Capabilities() {
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const items = resolvePrimaryDisciplines(getCapabilities(), baseCapabilities);
  const projects = getAllProjects();
  const [activeId, setActiveId] = useState(items[0]?.id || 'branding');

  useDisciplinesMotion(sectionRef, panelRef, activeId);

  const active = items.find((item) => item.id === activeId) || items[0];
  if (!active) return null;

  const summaryLine = formatSummary(active);
  const spotlights = buildSpotlights(items, projects);
  const spotlight = spotlights.get(active.id) || null;
  const spotlightArt = getProjectArtDirection(spotlight);
  const spotlightTitle = spotlightArt.homeTitle || spotlight?.organization || '';
  const spotlightCaseReady = hasCaseStudy(spotlight);

  return (
    <section
      id="disciplines"
      ref={sectionRef}
      className="focus-section"
      data-motion-scope="self"
      aria-labelledby="disciplines-heading"
    >
      <div className="focus-section__shell">
        <h2 id="disciplines-heading" className="focus-section__heading">
          Explore by <em>focus</em>
        </h2>

        <div className="focus-section__grid">
          <ul className="focus-list" aria-label="Creative disciplines">
            {items.map((item) => {
              const isActive = item.id === active.id;
              return (
                <li key={item.id} className="focus-list__item">
                  <button
                    type="button"
                    className={`focus-list__btn ${isActive ? 'is-active' : ''}`}
                    aria-pressed={isActive}
                    onPointerEnter={(event) => {
                      if (event.pointerType === 'mouse') setActiveId(item.id);
                    }}
                    onFocus={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                  >
                    <span className="focus-list__label">{item.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div
            ref={panelRef}
            className="focus-panel"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="focus-panel__stage">
              <div className="focus-panel__illustration-wrap">
                <DisciplineIllustration id={active.id} />
              </div>
            </div>

            <div className="focus-panel__body">
              <p className="focus-panel__description">{summaryLine}</p>

              {spotlight ? (
                <p className="focus-panel__spotlight">
                  In practice:{' '}
                  {spotlightCaseReady ? (
                    <Link
                      to={`/work/${spotlight.slug}`}
                      viewTransition={supportsPageTransition()}
                      className="focus-panel__project-link"
                    >
                      {spotlightTitle}
                    </Link>
                  ) : (
                    <span className="focus-panel__project-name">{spotlightTitle}</span>
                  )}
                </p>
              ) : null}

              <Link
                to={`/work?discipline=${active.id}`}
                viewTransition={supportsPageTransition()}
                className="home-action focus-panel__action"
              >
                Explore {active.title.toLowerCase()} projects
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
