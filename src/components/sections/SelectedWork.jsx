import { getDisciplineLabel } from '../../lib/disciplines.js';
import { hasCaseStudy, publicText } from '../../lib/content.js';
import { Container } from '../layout/Container.jsx';
import { Figure } from '../ui/Figure.jsx';
import { SectionLabel } from '../ui/SectionLabel.jsx';
import { TextLink } from '../ui/TextLink.jsx';
import './SelectedWork.css';
import { workCopy } from '../../content/interface.js';

export function SelectedWork({ projects = [] }) {
  if (!projects.length) return null;
  return (
    <section id="selected-work" tabIndex={-1} className="selected-work section rule-top">
      <Container>
        <div className="selected-work__header">
          <div>
            <SectionLabel index="01">{workCopy.selectedLabel}</SectionLabel>
            <h2 className="selected-work__title">{workCopy.selectedHeading}</h2>
          </div>
          <TextLink to="/work">{workCopy.allAction}</TextLink>
        </div>
        <div className="selected-work__list">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className="selected-work__item editorial-project"
              data-motion="project"
            >
              <span className="selected-work__index label tabular-nums">
                {String(index + 1).padStart(2, '0')}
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
              <div className="selected-work__body" data-project-copy>
                <p className="label">
                  {project.disciplines.map(getDisciplineLabel).join(' / ')}
                </p>
                <h3>{project.title}</h3>
                <p className="selected-work__role">{project.role}</p>
                <p className="selected-work__summary">{project.impact}</p>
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
        <div className="selected-work__footer">
          <TextLink to="/work">{workCopy.allAction}</TextLink>
        </div>
      </Container>
    </section>
  );
}
