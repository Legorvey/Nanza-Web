import { setDraftProjects } from './projects.js';
import { setDraftSiteContent } from './siteContent.js';
import { validateProject } from './validateProject.js';

const STORAGE_KEY = 'nanza_drafts';

const draftProjectModules = import.meta.glob(
  '../content/projects/_drafts/*.js',
  { eager: true },
);

const validatedDraftProjects = Object.entries(draftProjectModules)
  .map(([filePath, mod]) => {
    const project = mod?.default;
    validateProject(project, filePath);
    return project;
  })
  .filter(Boolean);

export async function initDraftPreview() {
  if (!import.meta.env.DEV) return;

  const params = new URLSearchParams(window.location.search);
  const flag = params.get('drafts');
  if (flag === '1') {
    window.sessionStorage.setItem(STORAGE_KEY, '1');
  } else if (flag === '0') {
    window.sessionStorage.removeItem(STORAGE_KEY);
  }

  const enabled =
    flag === '1' || window.sessionStorage.getItem(STORAGE_KEY) === '1';
  if (!enabled) return;

  const [aboutMod, capabilitiesMod, educationMod, experienceMod] =
    await Promise.all([
      import('../content/_drafts/about.js'),
      import('../content/_drafts/capabilities.js'),
      import('../content/_drafts/education.js'),
      import('../content/_drafts/experience.js'),
    ]);

  setDraftProjects(validatedDraftProjects);
  setDraftSiteContent({
    about: aboutMod.aboutContent,
    capabilities: capabilitiesMod.capabilities,
    education: educationMod.education,
    experience: experienceMod.experience,
  });
}
