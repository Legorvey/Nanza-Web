import { useRef } from 'react';
import { Link } from 'react-router';
import { hasCaseStudy } from '../../lib/content.js';
import { supportsPageTransition } from '../../lib/navigation.js';
import { getProjectArtDirection } from '../../lib/projectArtDirection.js';
import { ProjectVisual } from '../ui/ProjectVisual.jsx';
import './SelectedWork.css';
import { useSelectedWorkMotion } from './useSelectedWorkMotion.js';

function getSpreadLayout(project, art, index) {
  if (art.homeLayout) return art.homeLayout;
  if (project.textLed) return 'statement';
  return index % 2 === 0 ? 'visual-left' : 'visual-right';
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
            const art = getProjectArtDirection(project);
            const layout = getSpreadLayout(project, art, index);
            const caseReady = hasCaseStudy(project);
            const caseUrl = `/work/${project.slug}`;
            const displayTitle = art.homeTitle || project.organization;
            const period = art.homePeriod || '';
            const paragraphs =
              Array.isArray(art.homeParagraphs) && art.homeParagraphs.length > 0
                ? art.homeParagraphs
                : [art.homeDescription || project.summary].filter(Boolean);
            const hasImage = Boolean(project.cover?.src);
            const achievements = (art.homeAchievements || []).filter(
              (item) => item && item.value && item.label && !(item.hideWhenFolio && !hasImage),
            );
            const isStatement = layout === 'statement';
            const focalValue = art.homeFocalMetric || project.metrics?.[0]?.value || '';
            const focalQualifier =
              art.homeFocalQualifier || project.metrics?.[0]?.label || '';
            const visualAspect = hasImage ? art.aspect : art.folioAspect || art.aspect;

            const copyGroups = (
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
                    <ul className="spread__achievements">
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
            );

            if (isStatement) {
              return (
                <article
                  key={project.slug}
                  className={`spread spread--statement spread--${project.slug} ${caseReady ? 'is-interactive' : ''}`}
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

                  {copyGroups}
                </article>
              );
            }

            return (
              <article
                key={project.slug}
                className={`spread spread--${layout} spread--${project.slug} ${caseReady ? 'is-interactive' : ''}`}
              >
                <div className="spread__visual" aria-hidden={caseReady ? 'true' : undefined}>
                  <ProjectVisual
                    project={project}
                    aspect={visualAspect}
                    priority={index === 0}
                    variant="spread"
                    frameless
                    minimal
                    preserveAspect={Boolean(art.preserveNaturalAspect)}
                  />
                </div>

                {copyGroups}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
