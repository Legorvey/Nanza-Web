import { useRef } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Container } from '../components/layout/Container.jsx';
import { Button } from '../components/ui/Button.jsx';
import { ProjectVisual } from '../components/ui/ProjectVisual.jsx';
import { TextLink } from '../components/ui/TextLink.jsx';
import { workCopy } from '../content/interface.js';
import { siteConfig } from '../content/site.config.js';
import { hasCaseStudy, publicText } from '../lib/content.js';
import { DISCIPLINES, getDisciplineLabel } from '../lib/disciplines.js';
import { supportsPageTransition } from '../lib/navigation.js';
import { getLeadMetrics, getProjectArtDirection } from '../lib/projectArtDirection.js';
import { getAllProjects } from '../lib/projects.js';
import { useArchiveMotion } from '../lib/useArchiveMotion.js';
import { usePageMotion } from '../lib/usePageMotion.js';
import './Work.css';

export default function Work() {
  const [params, setParams] = useSearchParams();
  const projects = getAllProjects();
  const disciplines = DISCIPLINES.filter((d) =>
    projects.some((p) => p.disciplines.includes(d.id)),
  );
  const selected = params.get('discipline');
  const active = disciplines.some((d) => d.id === selected) ? selected : 'all';
  const gridRef = useRef(null);
  const openingRef = useRef(null);

  usePageMotion(openingRef);
  const captureLayout = useArchiveMotion(gridRef, active);

  const filtered =
    active === 'all'
      ? projects
      : projects.filter((p) => p.disciplines.includes(active));

  const filter = (id) => {
    if (id === active) return;
    captureLayout();
    const nextParams = new URLSearchParams(params);
    if (id === 'all') {
      nextParams.delete('discipline');
    } else {
      nextParams.set('discipline', id);
    }
    setParams(nextParams, { replace: true });
  };

  return (
    <>
      <title>{`${workCopy.title} | ${siteConfig.name}`}</title>
      <meta name="description" content={workCopy.description} />

      <section
        ref={openingRef}
        className="work-header"
        data-motion-scope="self"
      >
        <Container>
          <div className="work-header__top">
            <h1 className="work-header__title">{workCopy.title}</h1>
            <p className="work-header__lead" data-page-lead>
              {workCopy.lead}
            </p>
          </div>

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

      <section
        className="work-archive"
        data-motion-scope="self"
        aria-label={workCopy.title}
      >
        <Container>
          {filtered.length === 0 ? (
            <div className="work-empty">
              <p>{workCopy.empty(getDisciplineLabel(active))}</p>
              <Button variant="secondary" onClick={() => filter('all')}>
                {workCopy.reset}
              </Button>
            </div>
          ) : (
            <div ref={gridRef} className="work-grid">
              {filtered.map((project, index) => {
                const art = getProjectArtDirection(project);
                const caseReady = hasCaseStudy(project);
                const caseUrl = `/work/${project.slug}`;
                const disciplinesText = project.disciplines
                  .map(getDisciplineLabel)
                  .join(' · ');
                const note = publicText(project.note);
                const isLeadSplit =
                  !project.textLed && (project.featured || filtered.length <= 2);
                const isReversed = isLeadSplit && index % 2 === 1;
                const leadMetrics = getLeadMetrics(project, 2);

                if (project.textLed) {
                  return (
                    <article
                      key={project.slug}
                      className={`work-entry work-entry--folio work-entry--tone-${art.tone} ${caseReady ? 'is-interactive' : ''}`}
                      data-flip-id={project.slug}
                    >
                      <div className="work-folio__head">
                        <p className="label work-entry__meta">
                          {project.organization} <span aria-hidden="true">/</span>{' '}
                          {disciplinesText}
                        </p>
                        <h2 className="work-entry__title">
                          {caseReady ? (
                            <Link
                              to={caseUrl}
                              viewTransition={supportsPageTransition()}
                              className="work-entry__title-link"
                            >
                              {project.title}
                            </Link>
                          ) : (
                            project.title
                          )}
                        </h2>
                        <p className="work-entry__role">{project.role}</p>
                      </div>

                      <div className="work-folio__body">
                        <p className="work-entry__summary">{project.summary}</p>
                        <dl className="work-entry__facts">
                          <div>
                            <dt className="label">{workCopy.objective}</dt>
                            <dd>{project.objective}</dd>
                          </div>
                          <div>
                            <dt className="label">{workCopy.impact}</dt>
                            <dd>{project.impact}</dd>
                          </div>
                        </dl>

                        {leadMetrics.length > 0 ? (
                          <div className="work-folio__metrics">
                            {leadMetrics.map((metric, mIdx) => (
                              <div key={`${metric.label}-${mIdx}`} className="work-folio__metric">
                                <span className="work-folio__value tabular-nums">
                                  {metric.value}
                                </span>
                                <span className="work-folio__label">
                                  {metric.label}
                                </span>
                                {metric.note ? (
                                  <span className="work-folio__note">
                                    {metric.note}
                                  </span>
                                ) : null}
                              </div>
                            ))}
                          </div>
                        ) : null}

                        {note ? <p className="project-note">{note}</p> : null}

                        {caseReady ? (
                          <TextLink to={caseUrl} className="work-entry__action">
                            {workCopy.caseAction(project.title)}
                          </TextLink>
                        ) : null}
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={project.slug}
                    className={[
                      'work-entry',
                      isLeadSplit ? 'work-entry--wide' : 'work-entry--half',
                      isReversed ? 'work-entry--reversed' : '',
                      caseReady ? 'is-interactive' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    data-flip-id={project.slug}
                  >
                    <div className="work-entry__visual">
                      {caseReady ? (
                        <Link
                          to={caseUrl}
                          viewTransition={supportsPageTransition()}
                          className="work-entry__visual-link"
                          aria-label={workCopy.caseAction(project.title)}
                        >
                          <ProjectVisual
                            project={project}
                            aspect={project.slug === 'mimu' ? '16 / 9' : isLeadSplit ? '3 / 2' : '3 / 2'}
                            variant={isLeadSplit ? 'spread' : 'compact'}
                            priority={index === 0}
                          />
                        </Link>
                      ) : (
                        <ProjectVisual
                          project={project}
                          aspect={project.slug === 'mimu' ? '16 / 9' : '3 / 2'}
                          variant={isLeadSplit ? 'spread' : 'compact'}
                          priority={index === 0}
                        />
                      )}
                    </div>

                    <div className="work-entry__body">
                      <p className="label work-entry__meta">
                        {project.organization} <span aria-hidden="true">/</span>{' '}
                        {disciplinesText}
                      </p>
                      <h2 className="work-entry__title">
                        {caseReady ? (
                          <Link
                            to={caseUrl}
                            viewTransition={supportsPageTransition()}
                            className="work-entry__title-link"
                          >
                            {project.title}
                          </Link>
                        ) : (
                          project.title
                        )}
                      </h2>
                      <p className="work-entry__role">{project.role}</p>

                      <dl className="work-entry__facts">
                        <div>
                          <dt className="label">{workCopy.objective}</dt>
                          <dd>{project.objective}</dd>
                        </div>
                        <div>
                          <dt className="label">{workCopy.impact}</dt>
                          <dd>{project.impact}</dd>
                        </div>
                      </dl>

                      {note ? <p className="project-note">{note}</p> : null}

                      {caseReady ? (
                        <TextLink to={caseUrl} className="work-entry__action">
                          {workCopy.caseAction(project.title)}
                        </TextLink>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
