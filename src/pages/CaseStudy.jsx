import { Link, useParams } from 'react-router';
import { BlockRenderer } from '../components/blocks/BlockRenderer.jsx';
import { Container } from '../components/layout/Container.jsx';
import { Figure } from '../components/ui/Figure.jsx';
import { MetricRow } from '../components/ui/Metric.jsx';
import { SectionLabel } from '../components/ui/SectionLabel.jsx';
import { Tag } from '../components/ui/Tag.jsx';
import { TextLink } from '../components/ui/TextLink.jsx';
import { siteConfig } from '../content/site.config.js';
import { getDisciplineLabel } from '../lib/disciplines.js';
import {
  STORY_STAGES,
  getAdjacentProjects,
  getProjectBySlug,
} from '../lib/projects.js';
import NotFound from './NotFound.jsx';
import { hasCaseStudy } from '../lib/content.js';
import './CaseStudy.css';
import { useRef } from 'react';
import { usePageMotion } from '../lib/usePageMotion.js';

export default function CaseStudy() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const openingRef = useRef(null);
  usePageMotion(openingRef, slug);

  if (!project || !hasCaseStudy(project)) {
    return <NotFound />;
  }

  const { previous, next } = getAdjacentProjects(slug);
  const validLinks = (project.links || []).filter(
    (item) => item?.href && item?.label,
  );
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
    const hasBlocks = Array.isArray(blocks) && blocks.length > 0;
    const hasMetricsHere =
      stage.key === 'outcome' &&
      Array.isArray(project.metrics) &&
      project.metrics.length > 0;
    return hasBlocks || hasMetricsHere;
  });

  return (
    <>
      <title>{`${project.title} | ${siteConfig.name}`}</title>
      <meta name="description" content={project.summary} />

      <article className="case-study">
        <header ref={openingRef} className="case-study__header section-sm">
          <Container>
            <div className="case-study__back">
              <TextLink to="/work">Back to all work</TextLink>
            </div>

            <div className="case-study__tags">
              {project.disciplines.map((discipline) => (
                <Tag key={discipline}>{getDisciplineLabel(discipline)}</Tag>
              ))}
            </div>

            <h1 className="case-study__title">{project.title}</h1>
            <p className="case-study__summary" data-page-lead>{project.summary}</p>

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

            {!project.textLed || project.cover?.src ? (
              <div className="case-study__cover">
                <Figure
                  src={project.cover?.src}
                  alt={project.cover?.alt || project.title}
                  ratio={project.cover?.ratio || '16:9'}
                  label={project.cover?.label || 'Project cover'}
                  dimensions={project.cover?.dimensions || '2400x1350'}
                  priority
                />
              </div>
            ) : null}
          </Container>
        </header>

        {visibleStages.map((stage, idx) => {
          const stageIndex = String(idx + 1).padStart(2, '0');
          const blocks = project.story?.[stage.key] || [];
          const showMetrics =
            stage.key === 'outcome' &&
            Array.isArray(project.metrics) &&
            project.metrics.length > 0;

          return (
            <section
              key={stage.key}
              className="case-study__stage section-sm rule-top"
            >
              <Container>
                <div className="grid-12 case-study__stage-grid">
                  <div className="case-study__stage-aside">
                    <SectionLabel index={stageIndex}>Stage</SectionLabel>
                    <h2 className="case-study__stage-title">{stage.label}</h2>
                  </div>

                  <div className="case-study__stage-body">
                    {showMetrics ? <MetricRow items={project.metrics} /> : null}
                    {blocks.length > 0 ? (
                      <BlockRenderer blocks={blocks} />
                    ) : null}
                  </div>
                </div>
              </Container>
            </section>
          );
        })}

        {validLinks.length > 0 ? (
          <section className="case-study__links section-sm rule-top">
            <Container>
              <div className="grid-12 case-study__stage-grid">
                <div className="case-study__stage-aside">
                  <SectionLabel>References</SectionLabel>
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

        {previous || next ? (
          <nav
            className="case-study__pager section-sm rule-top"
            aria-label="Adjacent case studies"
          >
            <Container>
              <div className="case-study__pager-grid">
                <div className="case-study__pager-slot">
                  {previous ? (
                    <Link
                      to={`/work/${previous.slug}`}
                      className="case-study__pager-link"
                    >
                      <span className="label">Previous project</span>
                      <span className="case-study__pager-title">
                        {previous.title}
                      </span>
                    </Link>
                  ) : null}
                </div>

                <div className="case-study__pager-slot case-study__pager-slot--next">
                  {next ? (
                    <Link
                      to={`/work/${next.slug}`}
                      className="case-study__pager-link"
                    >
                      <span className="label">Next project</span>
                      <span className="case-study__pager-title">
                        {next.title}
                      </span>
                    </Link>
                  ) : null}
                </div>
              </div>
            </Container>
          </nav>
        ) : null}
      </article>
    </>
  );
}
