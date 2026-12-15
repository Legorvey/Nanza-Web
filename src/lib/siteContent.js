import { aboutContent as publicAbout } from '../content/about.js';
import { capabilities as publicCapabilities } from '../content/capabilities.js';
import { education as publicEducation } from '../content/education.js';
import { experience as publicExperience } from '../content/experience.js';

let activeAbout = publicAbout;
let activeCapabilities = publicCapabilities;
let activeEducation = publicEducation;
let activeExperience = publicExperience;

export function getAboutContent() {
  return activeAbout;
}

export function getCapabilities() {
  return activeCapabilities;
}

export function getEducation() {
  return activeEducation;
}

export function getExperience() {
  return activeExperience;
}

export function setDraftSiteContent({
  about,
  capabilities,
  education,
  experience,
} = {}) {
  if (about) activeAbout = about;
  if (capabilities) activeCapabilities = capabilities;
  if (education) activeEducation = education;
  if (experience) activeExperience = experience;
}
