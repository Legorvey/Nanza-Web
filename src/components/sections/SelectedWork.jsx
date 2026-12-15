import { useRef } from 'react';
import { Link } from 'react-router';
import { hasCaseStudy } from '../../lib/content.js';
import { supportsPageTransition } from '../../lib/navigation.js';
import { getProjectArtDirection } from '../../lib/projectArtDirection.js';
import { ProjectVisual } from '../ui/ProjectVisual.jsx';
import './SelectedWork.css';
import { useSelectedWorkMotion } from './useSelectedWorkMotion.js';

function getSpreadLayout(project, index) {
  if (project.textLed) return 'statement';
  if (index === 0) return 'lead';
  if (index === 1) return 'feature';
  if (index === 2) return 'lead';
  return 'reversed';
}

export function SelectedWork({ projects = [] }) {
  const sectionRef = useRef(null);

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
      <div className="selected-work__shell">
        <header className="selected-work__header">
          <h2 id="selected-work-heading" className="selected-work__title">
            Selected <em>work</em>
          </h2>
          <Link
            to="/work"
            viewTransition={supportsPageTransition()}
            className="home-action selected-work__archive-link"
          >
            Explore all projects
          </Link>
        </header>

        <div className="selected-work__spreads">
          {projects.map((project, index) => {
            const layout = getSpreadLayout(project, index);
            const art = getProjectArtDirection(project);
            const caseReady = hasCaseStudy(project);
            const caseUrl = `/work/${project.slug}`;
            const displayTitle = art.homeTitle || project.organization;
            const displayDescription = art.homeDescription || project.summary;
            const isStatement = layout === 'statement';

            if (isStatement) {
              const focalValue = art.homeFocalMetric || project.metrics?.[0]?.value || '';
              const focalQualifier =
                art.homeFocalQualifier || project.metrics?.[0]?.label || '';

              return (
                <article
                  key={project.slug}
                  className={`spread spread--statement ${caseReady ? 'is-interactive' : ''}`}
                >
                  <div className="spread__statement-focal">
                    {focalValue ? (
                      <>
                        <p className="spread__stat-value tabular-nums">{focalValue}</p>
                        {focalQualifier ? (
                          <p className="spread__stat-qualifier">{focalQualifier}</p>
                        ) : null}
                      </>
                    ) : null}
                  </div>

                  <div className="spread__copy" data-spread-copy>
                    <h3 className="spread__title">
                      {caseReady ? (
                        <Link
                          to={caseUrl}
                          viewTransition={supportsPageTransition()}
                          className="spread__link"
                          aria-label={`Explore ${displayTitle} project`}
                        >
                          {displayTitle}
                        </Link>
                      ) : (
                        displayTitle
                      )}
                    </h3>
                    <p className="spread__role">{project.role}</p>
                    <p className="spread__desc">{displayDescription}</p>
                    {caseReady ? (
                      <span className="home-action spread__cta" aria-hidden="true">
                        Explore project
                      </span>
                    ) : null}
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.slug}
                className={`spread spread--${layout} ${caseReady ? 'is-interactive' : ''}`}
              >
                <div className="spread__visual" aria-hidden={caseReady ? 'true' : undefined}>
                  <ProjectVisual
                    project={project}
                    aspect={layout === 'feature' ? '16 / 9' : art.aspect}
                    priority={index === 0}
                    variant={layout === 'feature' ? 'feature' : 'spread'}
                    frameless
                    minimal
                    preserveAspect={Boolean(art.preserveNaturalAspect)}
                  />
                </div>

                <div className="spread__copy" data-spread-copy>
                  <h3 className="spread__title">
                    {caseReady ? (
                      <Link
                        to={caseUrl}
                        viewTransition={supportsPageTransition()}
                        className="spread__link"
                        aria-label={`Explore ${displayTitle} project`}
                      >
                        {displayTitle}
                      </Link>
                    ) : (
                      displayTitle
                    )}
                  </h3>
                  <p className="spread__role">{project.role}</p>
                  <p className="spread__desc">{displayDescription}</p>
                  {caseReady ? (
                    <span className="home-action spread__cta" aria-hidden="true">
                      Explore project
                    </span>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
