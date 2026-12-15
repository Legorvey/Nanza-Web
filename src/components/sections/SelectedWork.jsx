import { useRef } from 'react';
import { Link } from 'react-router';
import { hasCaseStudy } from '../../lib/content.js';
import { supportsPageTransition } from '../../lib/navigation.js';
import {
  isCandidateMediaActive,
  isDraftPreviewActive,
  toggleCandidateMedia,
} from '../../lib/previewState.js';
import { getProjectArtDirection } from '../../lib/projectArtDirection.js';
import { ProjectVisual } from '../ui/ProjectVisual.jsx';
import './SelectedWork.css';
import { useSelectedWorkMotion } from './useSelectedWorkMotion.js';

export function SelectedWork({ projects = [] }) {
  const sectionRef = useRef(null);

  useSelectedWorkMotion(sectionRef);

  const visibleProjects = projects.filter(
    (project) => Boolean(project?.cover?.src) && !project.textLed,
  );
  const showDevMediaAuth =
    import.meta.env.DEV && isDraftPreviewActive() && !isCandidateMediaActive();

  if (!visibleProjects.length && !showDevMediaAuth) return null;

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

        {showDevMediaAuth ? (
          <div className="selected-work__media-auth">
            <p className="selected-work__media-auth-text">
              Local candidate photographs for Alfamart and IKOM Channel are held behind localhost authorization.
            </p>
            <button
              type="button"
              className="selected-work__media-auth-btn"
              onClick={toggleCandidateMedia}
            >
              Enable local review photos
            </button>
          </div>
        ) : null}

        <div className="selected-work__spreads">
          {visibleProjects.map((project, index) => {
            const art = getProjectArtDirection(project);
            const layout =
              art.homeLayout === 'visual-right' ? 'visual-right' : 'visual-left';
            const caseReady = hasCaseStudy(project);
            const caseUrl = `/work/${project.slug}`;
            const displayTitle = art.homeTitle || project.organization;
            const period = art.homePeriod || '';
            const paragraphs =
              Array.isArray(art.homeParagraphs) && art.homeParagraphs.length > 0
                ? art.homeParagraphs
                : [art.homeDescription || project.summary].filter(Boolean);
            const achievements = (art.homeAchievements || []).filter(
              (item) => item && item.value && item.label,
            );
            const achievementStyle = art.achievementStyle || 'pair';

            return (
              <article
                key={project.slug}
                className={`spread spread--${layout} spread--${project.slug} ${caseReady ? 'is-interactive' : ''}`}
              >
                <div className="spread__visual" aria-hidden={caseReady ? 'true' : undefined}>
                  <ProjectVisual
                    project={project}
                    aspect={art.aspect}
                    priority={index === 0}
                    eager
                    variant="spread"
                    frameless
                    preserveAspect={Boolean(art.preserveNaturalAspect)}
                  />
                </div>

                <div className="spread__copy" data-spread-copy>
                  <div className="spread__identity">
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
                    {period ? (
                      <p className="spread__period tabular-nums">{period}</p>
                    ) : null}
                  </div>

                  <div className="spread__contribution">
                    {paragraphs.map((text, pIdx) => (
                      <p key={pIdx} className="spread__desc">
                        {text}
                      </p>
                    ))}

                    {achievements.length > 0 ? (
                      <ul
                        className={`spread__achievements spread__achievements--${achievementStyle}`}
                      >
                        {achievements.map((item, aIdx) => (
                          <li key={`${item.value}-${aIdx}`} className="spread__achievement">
                            <span className="spread__achievement-value tabular-nums">
                              {item.value}
                            </span>
                            <span className="spread__achievement-label">{item.label}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  {caseReady ? (
                    <div className="spread__action-wrap">
                      <span className="home-action spread__cta" aria-hidden="true">
                        Explore project
                      </span>
                    </div>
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
