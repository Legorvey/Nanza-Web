import { siteConfig } from '../content/site.config.js';
import { STORY_STAGES, validateProject } from './validateProject.js';

const projectModules = import.meta.glob('../content/projects/[!_]*.js', {
  eager: true,
});

function sortProjects(a, b) {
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
  .filter((project) => siteConfig.showPlaceholders || project.placeholder !== true)
  .sort(sortProjects);

export { STORY_STAGES };

export function getAllProjects() {
  return loadedProjects;
}

export function getFeaturedProjects(limit = 4) {
  const featured = loadedProjects.filter((project) => project.featured);
  return featured.slice(0, limit);
}

export function getProjectBySlug(slug) {
  return loadedProjects.find((project) => project.slug === slug) || null;
}

export function getAdjacentProjects(slug) {
  const index = loadedProjects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? loadedProjects[index - 1] : null,
    next: index < loadedProjects.length - 1 ? loadedProjects[index + 1] : null,
  };
}

export function getProjectYears() {
  const years = new Set();
  loadedProjects.forEach((project) => {
    if (project.year) years.add(String(project.year));
  });
  return Array.from(years).sort((a, b) => Number(b) - Number(a));
}
