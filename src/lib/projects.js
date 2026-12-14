import { siteConfig } from '../content/site.config.js';
import { STORY_STAGES, validateProject } from './validateProject.js';
import { hasCaseStudy, publicContent } from './content.js';

const projectModules = import.meta.glob('../content/projects/[!_]*.js', {
  eager: true,
});

export function sortProjects(a, b) {
  const orderA = typeof a.order === 'number' ? a.order : 999;
  const orderB = typeof b.order === 'number' ? b.order : 999;
  if (orderA !== orderB) return orderA - orderB;

  const yearA = Number(a.year) || 0;
  const yearB = Number(b.year) || 0;
  if (yearA !== yearB) return yearB - yearA;

  return (a.title || '').localeCompare(b.title || '');
}

const loadedProjects = Object.entries(projectModules)
  .map(([filePath, mod]) => {
    const project = mod?.default;
    validateProject(project, filePath);
    return project;
  })
  .filter(Boolean)
  .filter((project) => project.published === true)
  .filter(
    (project) => siteConfig.showPlaceholders || project.placeholder !== true,
  )
  .map((project) => publicContent(project))
  .sort(sortProjects);

let activeProjects = loadedProjects;

export function setDraftProjects(draftList) {
  if (Array.isArray(draftList) && draftList.length > 0) {
    activeProjects = [...draftList]
      .map((project) => publicContent(project))
      .sort(sortProjects);
  }
}

export { STORY_STAGES };

export function getAllProjects() {
  return activeProjects;
}

export function getFeaturedProjects(limit = 4) {
  const featured = activeProjects.filter((project) => project.featured);
  return featured.slice(0, limit);
}

export function getProjectBySlug(slug) {
  return activeProjects.find((project) => project.slug === slug) || null;
}

export function getAdjacentProjects(slug) {
  const caseStudies = activeProjects.filter(hasCaseStudy);
  const index = caseStudies.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? caseStudies[index - 1] : null,
    next: index < caseStudies.length - 1 ? caseStudies[index + 1] : null,
  };
}

export function getProjectYears() {
  const years = new Set();
  activeProjects.forEach((project) => {
    if (project.year) years.add(String(project.year));
  });
  return Array.from(years).sort((a, b) => Number(b) - Number(a));
}
