import { Link } from 'react-router';
import { getDisciplineLabel } from '../../lib/disciplines.js';
import { Container } from '../layout/Container.jsx';
import { Figure } from '../ui/Figure.jsx';
import { SectionLabel } from '../ui/SectionLabel.jsx';
import { Tag } from '../ui/Tag.jsx';
import { TextLink } from '../ui/TextLink.jsx';
import './SelectedWork.css';

export function SelectedWork({ projects = [] }) {
  return (
    <section className="selected-work section rule-top">
      <Container>
        <div className="selected-work__header">
          <div>
            <SectionLabel index="01">Selected Work</SectionLabel>
            <h2 className="selected-work__title">Projects and campaigns</h2>
          </div>
          <TextLink to="/work">View all work</TextLink>
        </div>

        {projects.length === 0 ? (
          <p className="selected-work__empty">
            No published case studies are available yet.
          </p>
        ) : (
          <div className="selected-work__list">
            {projects.map((project, idx) => {
              const rowIndex = String(idx + 1).padStart(2, '0');
              const description = project.outcomeLine || project.summary;

              return (
                <article key={project.slug} className="selected-work__item grid-12">
                  <div className="selected-work__media">
                    <Link
                      to={`/work/${project.slug}`}
                      className="selected-work__media-link"
                      aria-label={`Read case study: ${project.title}`}
                    >
                      <Figure
                        src={project.cover?.src}
                        alt={project.cover?.alt || project.title}
                        ratio={project.cover?.ratio || '16:9'}
                        label={project.cover?.label || project.title}
                        dimensions={project.cover?.dimensions || '2400x1350'}
                        priority={idx === 0}
                      />
                    </Link>
                  </div>

                  <div className="selected-work__body">
                    <div className="selected-work__meta">
                      <span className="selected-work__index label tabular-nums">
                        {rowIndex}
                      </span>
                      {project.year ? (
                        <span className="selected-work__year label tabular-nums">
                          {project.year}
                        </span>
                      ) : null}
                    </div>

                    <div className="selected-work__tags">
                      {project.disciplines.map((discipline) => (
                        <Tag key={discipline}>{getDisciplineLabel(discipline)}</Tag>
                      ))}
                    </div>

                    <h3 className="selected-work__heading">
                      <Link
                        to={`/work/${project.slug}`}
                        className="selected-work__heading-link"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="selected-work__role">{project.role}</p>
                    <p className="selected-work__summary">{description}</p>

                    <div className="selected-work__cta">
                      <TextLink to={`/work/${project.slug}`}>Read case study</TextLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
