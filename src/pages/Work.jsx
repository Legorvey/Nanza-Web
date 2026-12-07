import { Link, useSearchParams } from 'react-router';
import { Container } from '../components/layout/Container.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Figure } from '../components/ui/Figure.jsx';
import { SectionLabel } from '../components/ui/SectionLabel.jsx';
import { Tag } from '../components/ui/Tag.jsx';
import { TextLink } from '../components/ui/TextLink.jsx';
import { siteConfig } from '../content/site.config.js';
import { DISCIPLINES, DISCIPLINE_IDS, getDisciplineLabel } from '../lib/disciplines.js';
import { getAllProjects, getProjectYears } from '../lib/projects.js';
import './Work.css';

export default function Work() {
  const [searchParams, setSearchParams] = useSearchParams();
  const allProjects = getAllProjects();
  const years = getProjectYears();

  const rawDiscipline = searchParams.get('discipline') || 'all';
  const activeDiscipline = DISCIPLINE_IDS.includes(rawDiscipline) ? rawDiscipline : 'all';

  const rawYear = searchParams.get('year') || 'all';
  const activeYear = years.includes(rawYear) ? rawYear : 'all';

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filtered = allProjects.filter((project) => {
    const matchesDiscipline =
      activeDiscipline === 'all' || project.disciplines.includes(activeDiscipline);
    const matchesYear = activeYear === 'all' || String(project.year) === activeYear;
    return matchesDiscipline && matchesYear;
  });

  return (
    <>
      <title>{`Work | ${siteConfig.name}`}</title>
      <meta
        name="description"
        content="Filterable index of marketing, branding, and HR communications case studies by Nazwa Az Zahra."
      />

      <section className="work-header section-sm rule-bottom">
        <Container>
          <SectionLabel index="01">Index</SectionLabel>
          <h1 className="work-header__title">Selected &amp; archived work</h1>
          <p className="work-header__lead">
            Filter case studies by communications discipline or year.
          </p>

          <div className="work-filters">
            <fieldset className="work-filters__group">
              <legend className="sr-only">Filter by discipline</legend>
              <button
                type="button"
                className={activeDiscipline === 'all' ? 'work-filter is-active' : 'work-filter'}
                aria-pressed={activeDiscipline === 'all'}
                onClick={() => updateFilter('discipline', 'all')}
              >
                All
              </button>
              {DISCIPLINES.map((discipline) => {
                const isActive = activeDiscipline === discipline.id;
                return (
                  <button
                    key={discipline.id}
                    type="button"
                    className={isActive ? 'work-filter is-active' : 'work-filter'}
                    aria-pressed={isActive}
                    onClick={() => updateFilter('discipline', discipline.id)}
                  >
                    {discipline.label}
                  </button>
                );
              })}
            </fieldset>

            {years.length > 0 ? (
              <fieldset className="work-filters__group">
                <legend className="sr-only">Filter by year</legend>
                <button
                  type="button"
                  className={activeYear === 'all' ? 'work-filter is-active' : 'work-filter'}
                  aria-pressed={activeYear === 'all'}
                  onClick={() => updateFilter('year', 'all')}
                >
                  All years
                </button>
                {years.map((year) => {
                  const isActive = activeYear === year;
                  return (
                    <button
                      key={year}
                      type="button"
                      className={isActive ? 'work-filter is-active' : 'work-filter'}
                      aria-pressed={isActive}
                      onClick={() => updateFilter('year', year)}
                    >
                      <span className="tabular-nums">{year}</span>
                    </button>
                  );
                })}
              </fieldset>
            ) : null}
          </div>
        </Container>
      </section>

      <section className="section-sm">
        <Container>
          {filtered.length === 0 ? (
            <div className="work-empty">
              <p className="work-empty__text">
                No case studies match the selected filters.
              </p>
              <Button variant="secondary" onClick={clearFilters}>
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="work-grid">
              {filtered.map((project, idx) => {
                const description = project.outcomeLine || project.summary;
                return (
                  <article key={project.slug} className="work-card">
                    <Link
                      to={`/work/${project.slug}`}
                      className="work-card__media"
                      aria-label={`Read case study: ${project.title}`}
                    >
                      <Figure
                        src={project.cover?.src}
                        alt={project.cover?.alt || project.title}
                        ratio={project.cover?.ratio || '16:9'}
                        label={project.cover?.label || project.title}
                        dimensions={project.cover?.dimensions || '2400x1350'}
                        priority={idx < 2}
                      />
                    </Link>

                    <div className="work-card__meta">
                      <div className="work-card__tags">
                        {project.disciplines.map((discipline) => (
                          <Tag key={discipline}>{getDisciplineLabel(discipline)}</Tag>
                        ))}
                      </div>
                      {project.year ? (
                        <span className="label tabular-nums">{project.year}</span>
                      ) : null}
                    </div>

                    <h2 className="work-card__title">
                      <Link to={`/work/${project.slug}`} className="work-card__title-link">
                        {project.title}
                      </Link>
                    </h2>

                    <p className="work-card__role">{project.role}</p>
                    <p className="work-card__summary">{description}</p>

                    <div className="work-card__cta">
                      <TextLink to={`/work/${project.slug}`}>Read case study</TextLink>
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
