import { useState } from 'react';
import { getDisciplineLabel } from '../../lib/disciplines.js';
import { getLeadMetrics, getProjectArtDirection } from '../../lib/projectArtDirection.js';
import './ProjectVisual.css';

export function ProjectVisual({
  project,
  aspect,
  priority = false,
  eager = false,
  variant = 'spread',
  frameless = false,
  minimal = false,
  preserveAspect = false,
  className = '',
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const art = getProjectArtDirection(project);
  const src = project?.cover?.src || '';
  const hasImage = Boolean(src && failedSrc !== src);
  const leadMetrics = getLeadMetrics(project, variant === 'compact' ? 1 : 2);
  const naturalAspect =
    preserveAspect && project?.cover?.width && project?.cover?.height
      ? `${project.cover.width} / ${project.cover.height}`
      : null;
  const effectiveAspect = naturalAspect || aspect || art.aspect || '4 / 3';
  const disciplines = (project?.disciplines || []).map(getDisciplineLabel).join(' / ');

  const rootClasses = [
    'project-visual',
    `project-visual--tone-${art.tone}`,
    `project-visual--${variant}`,
    hasImage ? 'project-visual--image' : 'project-visual--folio',
    frameless ? 'project-visual--frameless' : '',
    minimal ? 'project-visual--minimal' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (hasImage) {
    const imgWidth = project.cover?.width || 1600;
    const imgHeight = project.cover?.height || 1000;
    return (
      <div
        className={rootClasses}
        style={{ aspectRatio: effectiveAspect }}
        data-visual-frame
      >
        <div className="project-visual__mask">
          <div className="project-visual__media" data-visual-parallax>
            <img
              src={src}
              alt={project.cover?.alt || project.title}
              width={imgWidth}
              height={imgHeight}
              loading={priority || eager ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : undefined}
              decoding="async"
              onError={() => setFailedSrc(src)}
              className="project-visual__img"
              data-visual-zoom
            />
          </div>
        </div>
      </div>
    );
  }

  if (minimal) {
    const focalValue = art.homeFocalMetric || leadMetrics[0]?.value || '';
    const focalLabel = art.homeFocalQualifier || leadMetrics[0]?.label || '';
    const displayLabel = art.homeTitle || project.organization;

    return (
      <div
        className={rootClasses}
        style={{ aspectRatio: effectiveAspect }}
        data-visual-frame
      >
        <div className="project-visual__mask">
          <div className="project-visual__minimal-inner" data-visual-parallax>
            <div className="project-visual__folio-center" data-visual-zoom>
              {focalValue ? (
                <div className="project-visual__minimal-stat">
                  <span className="project-visual__minimal-value tabular-nums">
                    {focalValue}
                  </span>
                  <span className="project-visual__minimal-label">{focalLabel}</span>
                </div>
              ) : (
                <p className="project-visual__minimal-title">{displayLabel}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={rootClasses}
      style={{ aspectRatio: effectiveAspect }}
      data-visual-frame
    >
      <div className="project-visual__mask">
        <div className="project-visual__folio-inner" data-visual-parallax>
          <div className="project-visual__folio-top">
            <span className="project-visual__folio-org">{project.organization}</span>
            <span className="project-visual__folio-disc">{disciplines}</span>
          </div>

          <div className="project-visual__folio-center" data-visual-zoom>
            {leadMetrics.length > 0 ? (
              <div
                className={
                  leadMetrics.length === 1
                    ? 'project-visual__metrics project-visual__metrics--single'
                    : 'project-visual__metrics'
                }
              >
                {leadMetrics.map((metric, idx) => (
                  <div key={`${metric.label}-${idx}`} className="project-visual__metric">
                    <span className="project-visual__metric-value tabular-nums">
                      {metric.value}
                    </span>
                    <span className="project-visual__metric-label">{metric.label}</span>
                    {metric.note ? (
                      <span className="project-visual__metric-note">{metric.note}</span>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : (
              <div className="project-visual__specimen">
                <p className="project-visual__specimen-kicker">{art.kicker}</p>
                <p className="project-visual__specimen-title">
                  {project.organization}
                </p>
                {variant === 'spread' ? (
                  <p className="project-visual__specimen-objective">
                    {project.summary}
                  </p>
                ) : null}
              </div>
            )}
          </div>

          <div className="project-visual__folio-foot">
            <span className="project-visual__folio-role">{project.role}</span>
            <span className="project-visual__folio-kicker">{art.kicker}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
