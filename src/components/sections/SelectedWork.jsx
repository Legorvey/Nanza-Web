import { useRef } from 'react';
import { Link } from 'react-router';
import { workCopy } from '../../content/interface.js';
import { hasCaseStudy, publicText } from '../../lib/content.js';
import { getDisciplineLabel } from '../../lib/disciplines.js';
import { supportsPageTransition } from '../../lib/navigation.js';
import { getLeadMetrics, getProjectArtDirection } from '../../lib/projectArtDirection.js';
import { getAllProjects } from '../../lib/projects.js';
import { Container } from '../layout/Container.jsx';
import { ProjectVisual } from '../ui/ProjectVisual.jsx';
import { TextLink } from '../ui/TextLink.jsx';
import './SelectedWork.css';
import { useSelectedWorkMotion } from './useSelectedWorkMotion.js';

function getSpreadLayout(project, index) {
  if (project.textLed) return 'broadsheet';
  if (index === 0) return 'lead';
  if (index === 1) return 'feature';
  if (index === 2) return 'lead';
  return 'reversed';
}

export function SelectedWork({ projects = [] }) {
  const sectionRef = useRef(null);
  const totalCount = getAllProjects().length;

  useSelectedWorkMotion(sectionRef);

  if (!projects.length) return null;

  return (
    <section
      id="selected-work"
      ref={sectionRef}
      tabIndex={-1}
      className="selected-work"
      data-motion-scope="self"
      aria-labelledby="selected-work-heading"
    >
      <Container>
        <header className="selected-work__header">
          <div className="selected-work__heading-wrap">
            <h2 id="selected-work-heading" className="selected-work__title">
              Selected <em>work</em>
            </h2>
          </div>
          <div className="selected-work__intro">
            <p className="selected-work__standfirst">{workCopy.selectedHeading}</p>
            <TextLink to="/work" className="selected-work__all">
              {workCopy.allAction}{' '}
              <span className="selected-work__count tabular-nums">({totalCount})</span>
            </TextLink>
          </div>
        </header>

        <div className="selected-work__spreads">
          {projects.map((project, index) => {
            const layout = getSpreadLayout(project, index);
            const art = getProjectArtDirection(project);
            const caseReady = hasCaseStudy(project);
            const caseUrl = `/work/${project.slug}`;
            const note = publicText(project.note);
            const disciplines = project.disciplines.map(getDisciplineLabel).join(' · ');
            const isBroadsheet = layout === 'broadsheet';
            const leadMetrics = getLeadMetrics(project, isBroadsheet ? 3 : 2);

            if (isBroadsheet) {
              return (
                <article
                  key={project.slug}
                  className={`selected-work__spread selected-work__spread--broadsheet ${caseReady ? 'is-interactive' : ''}`}
                >
                  <div className="spread-broadsheet__inner">
                    <div className="spread-broadsheet__copy" data-spread-copy>
                      <p className="label spread__meta">
                        {project.organization} <span aria-hidden="true">/</span> {disciplines}
                      </p>
                      <h3 className="spread__title spread__title--broadsheet">
                        {caseReady ? (
                          <Link
                            to={caseUrl}
                            viewTransition={supportsPageTransition()}
                            className="spread__title-link"
                          >
                            {project.title}
                          </Link>
                        ) : (
                          project.title
                        )}
                      </h3>
                      <p className="spread__role">{project.role}</p>
                      <p className="spread__summary">{project.summary || project.impact}</p>
                      {project.impact && project.summary && project.impact !== project.summary ? (
                        <p className="spread__impact">{project.impact}</p>
                      ) : null}
                      {note ? <p className="spread__note">{note}</p> : null}
                      {caseReady ? (
                        <TextLink to={caseUrl} className="spread__action">
                          {workCopy.caseAction(project.title)}
                        </TextLink>
                      ) : null}
                    </div>

                    {leadMetrics.length > 0 ? (
                      <div className="spread-broadsheet__metrics">
                        {leadMetrics.map((metric, mIdx) => (
                          <div key={`${metric.label}-${mIdx}`} className="spread-broadsheet__metric">
                            <p className="spread-broadsheet__value tabular-nums">{metric.value}</p>
                            <p className="spread-broadsheet__label">{metric.label}</p>
                            {metric.note ? (
                              <p className="spread-broadsheet__note">{metric.note}</p>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.slug}
                className={`selected-work__spread selected-work__spread--${layout} ${caseReady ? 'is-interactive' : ''}`}
              >
                <div className="spread__visual-col">
                  {caseReady ? (
                    <Link
                      to={caseUrl}
                      viewTransition={supportsPageTransition()}
                      className="spread__visual-link"
                      aria-label={workCopy.caseAction(project.title)}
                    >
                      <ProjectVisual
                        project={project}
                        aspect={layout === 'feature' ? '16 / 9' : art.aspect}
                        priority={index === 0}
                        variant={layout === 'feature' ? 'feature' : 'spread'}
                      />
                    </Link>
                  ) : (
                    <ProjectVisual
                      project={project}
                      aspect={layout === 'feature' ? '16 / 9' : art.aspect}
                      priority={index === 0}
                      variant={layout === 'feature' ? 'feature' : 'spread'}
                    />
                  )}
                </div>

                <div className="spread__copy" data-spread-copy>
                  <div className="spread__copy-head">
                    <p className="label spread__meta">
                      {project.organization} <span aria-hidden="true">/</span> {disciplines}
                    </p>
                    <h3 className="spread__title">
                      {caseReady ? (
                        <Link
                          to={caseUrl}
                          viewTransition={supportsPageTransition()}
                          className="spread__title-link"
                        >
                          {project.title}
                        </Link>
                      ) : (
                        project.title
                      )}
                    </h3>
                    <p className="spread__role">{project.role}</p>
                  </div>

                  <div className="spread__copy-body">
                    <p className="spread__summary">{project.summary}</p>
                    <p className="spread__impact">{project.impact}</p>
                    {note ? <p className="spread__note">{note}</p> : null}
                    {caseReady ? (
                      <TextLink to={caseUrl} className="spread__action">
                        {workCopy.caseAction(project.title)}
                      </TextLink>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <footer className="selected-work__footer">
          <TextLink to="/work" className="selected-work__footer-link">
            {workCopy.allAction} ({totalCount})
          </TextLink>
        </footer>
      </Container>
    </section>
  );
}
