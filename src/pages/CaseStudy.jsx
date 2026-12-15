import { useRef } from 'react';
import { Link, useParams } from 'react-router';
import { BlockRenderer } from '../components/blocks/BlockRenderer.jsx';
import { GalleryBlock } from '../components/blocks/GalleryBlock.jsx';
import { Container } from '../components/layout/Container.jsx';
import { MetricRow } from '../components/ui/Metric.jsx';
import { ProjectVisual } from '../components/ui/ProjectVisual.jsx';
import { TextLink } from '../components/ui/TextLink.jsx';
import { siteConfig } from '../content/site.config.js';
import { hasCaseStudy } from '../lib/content.js';
import { getDisciplineLabel } from '../lib/disciplines.js';
import { supportsPageTransition } from '../lib/navigation.js';
import { getProjectArtDirection } from '../lib/projectArtDirection.js';
import { isSafeHref } from '../lib/safeUrl.js';
import {
  STORY_STAGES,
  getAdjacentProjects,
  getProjectBySlug,
} from '../lib/projects.js';
import './CaseStudy.css';
import NotFound from './NotFound.jsx';
import { useCaseStudyMotion } from './useCaseStudyMotion.js';

function isContextDuplicateOfSummary(blocks, summary) {
  if (!Array.isArray(blocks) || blocks.length !== 1) return false;
  const first = blocks[0];
  if (first?.type !== 'text' || typeof first.body !== 'string') return false;
  return first.body.trim() === (summary || '').trim();
}

export default function CaseStudy() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const articleRef = useRef(null);

  useCaseStudyMotion(articleRef, slug);

  if (!project || !hasCaseStudy(project)) {
    return <NotFound />;
  }

  const art = getProjectArtDirection(project);
  const { previous, next } = getAdjacentProjects(slug);
  const hasCoverImage = Boolean(project.cover?.src);
  const hasMetrics = Array.isArray(project.metrics) && project.metrics.length > 0;
  const promoteMetricsToHero = !hasCoverImage && hasMetrics;
  const validLinks = (project.links || []).filter(
    (item) => item?.label && isSafeHref(item?.href),
  );
  const galleryItems = Array.isArray(project.gallery) ? project.gallery : [];

  const metaItems = [
    { label: 'Organization', value: project.organization },
    { label: 'Role', value: project.role },
    { label: 'Year', value: project.year ? String(project.year) : '' },
    { label: 'Duration', value: project.meta?.duration },
    { label: 'Team', value: project.meta?.team },
    {
      label: 'Tools',
      value:
        Array.isArray(project.meta?.tools) && project.meta.tools.length > 0
          ? project.meta.tools.join(', ')
          : '',
    },
  ].filter((item) => Boolean(item.value));

  const visibleStages = STORY_STAGES.filter((stage) => {
    const blocks = project.story?.[stage.key];
    if (
      stage.key === 'context' &&
      isContextDuplicateOfSummary(blocks, project.summary)
    ) {
      return false;
    }
    const hasBlocks = Array.isArray(blocks) && blocks.length > 0;
    const hasMetricsInOutcome =
      stage.key === 'outcome' && !promoteMetricsToHero && hasMetrics;
    return hasBlocks || hasMetricsInOutcome;
  });

  return (
    <>
      <title>{`${project.title} | ${siteConfig.name}`}</title>
      <meta name="description" content={project.summary} />

      <article
        ref={articleRef}
        className={`case-study case-study--tone-${art.tone}`}
        data-motion-scope="self"
      >
        <header className="case-study__header">
          <Container>
            <div className="case-study__topbar">
              <TextLink to="/work">Back to all work</TextLink>
              <p className="label case-study__disciplines">
                {project.disciplines.map(getDisciplineLabel).join(' · ')}
              </p>
            </div>

            <div className="case-study__intro">
              <p className="label case-study__org">{project.organization}</p>
              <h1 className="case-study__title">{project.title}</h1>
              <p className="case-study__summary" data-page-lead>
                {project.summary}
              </p>
            </div>

            {metaItems.length > 0 ? (
              <dl className="case-study__meta rule-top">
                {metaItems.map((item) => (
                  <div key={item.label} className="case-study__meta-item">
                    <dt className="label">{item.label}</dt>
                    <dd className="case-study__meta-value tabular-nums">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}

            {hasCoverImage ? (
              <div className="case-study__hero-visual">
                <ProjectVisual
                  project={project}
                  aspect={project.slug === 'mimu' ? '16 / 9' : '16 / 10'}
                  variant="feature"
                  priority
                />
              </div>
            ) : promoteMetricsToHero ? (
              <div className="case-study__hero-results">
                <p className="label case-study__results-label">Reported figures</p>
                <MetricRow items={project.metrics} />
              </div>
            ) : (
              <div className="case-study__hero-objective">
                <p className="label">Objective</p>
                <p className="case-study__objective-text">{project.objective}</p>
              </div>
            )}
          </Container>
        </header>

        <div className="case-study__stages">
          {visibleStages.map((stage) => {
            const blocks = project.story?.[stage.key] || [];
            const showOutcomeMetrics =
              stage.key === 'outcome' && !promoteMetricsToHero && hasMetrics;

            return (
              <section key={stage.key} className="case-study__stage rule-top">
                <Container>
                  <div className="grid-12 case-study__stage-grid">
                    <div className="case-study__stage-aside">
                      <h2 className="case-study__stage-title">{stage.label}</h2>
                    </div>

                    <div className="case-study__stage-body">
                      {showOutcomeMetrics ? <MetricRow items={project.metrics} /> : null}
                      {blocks.length > 0 ? <BlockRenderer blocks={blocks} /> : null}
                    </div>
                  </div>
                </Container>
              </section>
            );
          })}

          {galleryItems.length > 0 ? (
            <section className="case-study__stage rule-top">
              <Container>
                <div className="grid-12 case-study__stage-grid">
                  <div className="case-study__stage-aside">
                    <h2 className="case-study__stage-title">Documentation</h2>
                  </div>
                  <div className="case-study__stage-body">
                    <GalleryBlock
                      items={galleryItems}
                      columns={galleryItems.length === 3 ? 3 : 2}
                    />
                  </div>
                </div>
              </Container>
            </section>
          ) : null}

          {validLinks.length > 0 ? (
            <section className="case-study__stage rule-top">
              <Container>
                <div className="grid-12 case-study__stage-grid">
                  <div className="case-study__stage-aside">
                    <h2 className="case-study__stage-title">Project links</h2>
                  </div>
                  <ul className="case-study__links-list">
                    {validLinks.map((item) => (
                      <li key={item.href}>
                        <TextLink href={item.href} external>
                          {item.label}
                        </TextLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </Container>
            </section>
          ) : null}
        </div>

        <nav
          className="case-study__pager rule-top"
          aria-label="Adjacent case studies"
        >
          <Container>
            <div className="case-study__pager-grid">
              <div className="case-study__pager-slot">
                {previous ? (
                  <Link
                    to={`/work/${previous.slug}`}
                    viewTransition={supportsPageTransition()}
                    className="case-study__pager-link"
                  >
                    <span className="label">
                      Previous · {previous.organization}
                    </span>
                    <span className="case-study__pager-title">
                      {previous.title}
                    </span>
                  </Link>
                ) : (
                  <Link
                    to="/work"
                    viewTransition={supportsPageTransition()}
                    className="case-study__pager-link"
                  >
                    <span className="label">Archive</span>
                    <span className="case-study__pager-title">Back to all work</span>
                  </Link>
                )}
              </div>

              <div className="case-study__pager-slot case-study__pager-slot--next">
                {next ? (
                  <Link
                    to={`/work/${next.slug}`}
                    viewTransition={supportsPageTransition()}
                    className="case-study__pager-link"
                  >
                    <span className="label">Next · {next.organization}</span>
                    <span className="case-study__pager-title">{next.title}</span>
                  </Link>
                ) : (
                  <Link
                    to="/work"
                    viewTransition={supportsPageTransition()}
                    className="case-study__pager-link"
                  >
                    <span className="label">Archive</span>
                    <span className="case-study__pager-title">View all work</span>
                  </Link>
                )}
              </div>
            </div>
          </Container>
        </nav>
      </article>
    </>
  );
}
