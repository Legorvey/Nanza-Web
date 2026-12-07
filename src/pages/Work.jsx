import { useSearchParams } from 'react-router';
import { Container } from '../components/layout/Container.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Figure } from '../components/ui/Figure.jsx';
import { TextLink } from '../components/ui/TextLink.jsx';
import { siteConfig } from '../content/site.config.js';
import { workCopy } from '../content/interface.js';
import { DISCIPLINES, getDisciplineLabel } from '../lib/disciplines.js';
import { getAllProjects } from '../lib/projects.js';
import { hasCaseStudy, publicText } from '../lib/content.js';
import './Work.css';
import { useRef } from 'react';
import { useArchiveMotion } from '../lib/useArchiveMotion.js';
import { usePageMotion } from '../lib/usePageMotion.js';

export default function Work() {
  const [params, setParams] = useSearchParams();
  const projects = getAllProjects();
  const disciplines = DISCIPLINES.filter((d) =>
    projects.some((p) => p.disciplines.includes(d.id)),
  );
  const selected = params.get('discipline');
  const active = disciplines.some((d) => d.id === selected) ? selected : 'all';
  const listRef = useRef(null);
  const openingRef = useRef(null);
  usePageMotion(openingRef);
  const captureLayout = useArchiveMotion(listRef, active);
  const filtered =
    active === 'all'
      ? projects
      : projects.filter((p) => p.disciplines.includes(active));
  const filter = (id) => {
    if (id === active) return;
    captureLayout();
    setParams(id === 'all' ? {} : { discipline: id }, { replace: true });
  };
  return (
    <>
      <title>{`${workCopy.title} | ${siteConfig.name}`}</title>
      <meta name="description" content={workCopy.description} />
      <section ref={openingRef} className="work-header section-sm rule-bottom">
        <Container>
          <h1>{workCopy.title}</h1>
          <p className="work-header__lead" data-page-lead>{workCopy.lead}</p>
          <div className="work-filters">
            <fieldset className="work-filters__group">
              <legend className="sr-only">{workCopy.filters}</legend>
              {[{ id: 'all', label: workCopy.all }, ...disciplines].map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className="work-filter"
                  aria-pressed={active === d.id}
                  onClick={() => filter(d.id)}
                >
                  {d.label}
                </button>
              ))}
            </fieldset>
            <output className="work-count label tabular-nums">
              {workCopy.count(filtered.length)}
            </output>
          </div>
        </Container>
      </section>
      <section className="section-sm" aria-label={workCopy.title}>
        <Container>
          {filtered.length === 0 ? (
            <div className="work-empty">
              <p>{workCopy.empty(getDisciplineLabel(active))}</p>
              <Button variant="secondary" onClick={() => filter('all')}>
                {workCopy.reset}
              </Button>
            </div>
          ) : (
            <div ref={listRef} className="work-list">
              {filtered.map((project) => (
                <article
                  key={project.slug}
                  className="work-row editorial-project"
                  data-flip-id={project.slug}
                >
                  <div className="work-row__media">
                    <span className="label tabular-nums">
                      {String(project.order).padStart(2, '0')} /{' '}
                      {project.organization}
                    </span>
                    <Figure
                      src={project.cover?.src}
                      alt={project.cover?.alt || ''}
                      ratio="4:3"
                      width={project.cover?.width}
                      height={project.cover?.height}
                      label={project.organization}
                      dimensions="1600x1200"
                    />
                  </div>
                  <div className="work-row__body" data-project-copy>
                    <p className="label">
                      {project.disciplines.map(getDisciplineLabel).join(' / ')}
                    </p>
                    <h2>{project.title}</h2>
                    <p className="work-row__role">{project.role}</p>
                    <dl className="work-row__facts">
                      <div>
                        <dt className="label">{workCopy.objective}</dt>
                        <dd>{project.objective}</dd>
                      </div>
                      <div>
                        <dt className="label">{workCopy.impact}</dt>
                        <dd>{project.impact}</dd>
                      </div>
                    </dl>
                    {publicText(project.note) && (
                      <p className="project-note">{publicText(project.note)}</p>
                    )}
                    {hasCaseStudy(project) && (
                      <TextLink to={`/work/${project.slug}`}>
                        {workCopy.caseAction(project.title)}
                      </TextLink>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
