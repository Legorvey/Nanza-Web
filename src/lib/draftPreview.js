import { registerPreviewHandlers, setPreviewState } from './previewState.js';
import { registerDraftArtDirection } from './projectArtDirection.js';
import { setDraftProjects } from './projects.js';
import { setDraftSiteContent } from './siteContent.js';
import { validateProject } from './validateProject.js';

const STORAGE_KEY = 'nanza_drafts';
const MEDIA_STORAGE_KEY = 'nanza_draft_media';

const CANDIDATE_MEDIA_ATTACHMENTS = {
  alfamart: {
    cover: {
      src: '/__local-review-media/alfamart/published-content-feed',
      alt: 'Alfakarir published Instagram recruitment content feed',
      ratio: '4:3',
      width: 1800,
      height: 1431,
    },
    gallery: [
      {
        src: '/__local-review-media/alfamart/recruitment-on-camera',
        alt: 'On-camera recruitment storytelling for Alfakarir',
        ratio: '4:5',
        caption: 'MagangHub recruitment video production.',
      },
      {
        src: '/__local-review-media/alfamart/alfability-interview',
        alt: 'Alfability participant interview recording',
        ratio: '4:5',
        caption: 'Alfability participant interview coverage.',
      },
      {
        src: '/__local-review-media/alfamart/seminar-coverage',
        alt: 'Recruitment seminar coverage',
        ratio: '3:4',
        caption: 'Campus seminar documentation.',
      },
      {
        src: '/__local-review-media/alfamart/corporate-event',
        alt: 'Alfamart corporate event coverage',
        ratio: '3:4',
        caption: 'Corporate recruitment event coverage.',
      },
    ],
  },
  mimu: {
    gallery: [
      {
        src: '/__local-review-media/mimu/product-packaging',
        alt: 'Matchachie Matchachu branded cup packaging',
        ratio: '4:5',
        caption: 'Cup packaging and brand mark application.',
      },
      {
        src: '/__local-review-media/mimu/popup-promotion',
        alt: 'MiMu pop-up booth promotion',
        ratio: '4:5',
        caption: 'University Market Day pop-up booth.',
      },
      {
        src: '/__local-review-media/mimu/customer-interaction',
        alt: 'Serving customers at a MiMu pop-up stand',
        ratio: '4:5',
        caption: 'Direct customer engagement at campus events.',
      },
      {
        src: '/__local-review-media/mimu/team-activation',
        alt: 'MiMu founding team during event activation',
        ratio: '4:5',
        caption: 'Event activation with the MiMu team.',
      },
    ],
  },
  'ikom-channel': {
    cover: {
      src: '/__local-review-media/ikom-channel/on-camera-reporting',
      alt: 'On-camera reporting for IKOM Channel',
      ratio: '16:9',
      width: 723,
      height: 379,
    },
    gallery: [
      {
        src: '/__local-review-media/ikom-channel/studio-production',
        alt: 'IKOM Channel studio news production',
        ratio: '4:3',
        caption: 'Studio production and editorial coordination.',
      },
      {
        src: '/__local-review-media/ikom-channel/campus-coverage',
        alt: 'Campus event reporting for IKOM Channel',
        ratio: '4:5',
        caption: 'Field coverage on campus.',
      },
    ],
  },
  'opsy-store': {
    cover: {
      src: '/__local-review-media/opsy-store/social-promotion',
      alt: 'OPSY Store promotional content and retail campaign',
      ratio: '4:3',
      width: 738,
      height: 540,
    },
    gallery: [
      {
        src: '/__local-review-media/opsy-store/footwear-assortment',
        alt: 'OPSY Store footwear assortment display',
        ratio: '16:9',
        caption: 'Retail footwear assortment at Mayasari Plaza.',
      },
    ],
  },
  'mealth-wellness': {
    cover: {
      src: '/__local-review-media/mealth-wellness/content-direction',
      alt: 'Mealth Wellness social media content direction',
      ratio: '4:5',
      width: 274,
      height: 419,
    },
    gallery: [
      {
        src: '/__local-review-media/mealth-wellness/team-consultation',
        alt: 'Marketing consultation session with the Mealth Wellness team',
        ratio: '4:5',
        caption: 'Workflow review and positioning consultation.',
      },
      {
        src: '/__local-review-media/mealth-wellness/yoga-activities',
        alt: 'Mealth Wellness community yoga session',
        ratio: '4:5',
        caption: 'Yoga community activity documentation.',
      },
    ],
  },
  'kpm-telkom': {
    cover: {
      src: '/__local-review-media/kpm-telkom/gemastik',
      alt: 'KPM Telkom University digital communication for GEMASTIK',
      ratio: '3:2',
      width: 681,
      height: 421,
    },
    gallery: [
      {
        src: '/__local-review-media/kpm-telkom/event-coverage',
        alt: 'Institutional event coverage with KPM Telkom',
        ratio: '1:1',
        caption: 'University ceremony coverage.',
      },
      {
        src: '/__local-review-media/kpm-telkom/protocol-team',
        alt: 'KPM Telkom protocol and communication team',
        ratio: '4:5',
        caption: 'Protocol and committee coordination.',
      },
    ],
  },
  'sdgs-renewable-energy': {
    cover: {
      src: '/__local-review-media/sdgs-renewable-energy/community-team',
      alt: 'SDGs 7 renewable energy community outreach team',
      ratio: '4:3',
      width: 572,
      height: 434,
    },
  },
};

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

function withCandidateMedia(projects, includeMedia) {
  if (!includeMedia) return projects;
  return projects.map((project) => {
    if (project.textLed) return project;
    const attachment = CANDIDATE_MEDIA_ATTACHMENTS[project.slug];
    if (!attachment) return project;
    const nextProject = { ...project };
    if (attachment.cover && !nextProject.cover?.src) {
      nextProject.cover = attachment.cover;
    }
    if (attachment.gallery?.length) {
      nextProject.gallery = attachment.gallery;
    }
    return nextProject;
  });
}

function reloadClean(removeKeys = []) {
  const url = new URL(window.location.href);
  removeKeys.forEach((key) => url.searchParams.delete(key));
  window.location.assign(url.toString());
}

export async function initDraftPreview() {
  if (!import.meta.env.DEV) return;

  const params = new URLSearchParams(window.location.search);
  const flag = params.get('drafts');
  const mediaFlag = params.get('media');

  if (flag === '1') {
    window.sessionStorage.setItem(STORAGE_KEY, '1');
  } else if (flag === '0') {
    window.sessionStorage.removeItem(STORAGE_KEY);
    window.sessionStorage.removeItem(MEDIA_STORAGE_KEY);
  }

  if (mediaFlag === '1') {
    window.sessionStorage.setItem(MEDIA_STORAGE_KEY, '1');
    if (flag !== '0') window.sessionStorage.setItem(STORAGE_KEY, '1');
  } else if (mediaFlag === '0') {
    window.sessionStorage.removeItem(MEDIA_STORAGE_KEY);
  }

  const enabled =
    flag === '1' || window.sessionStorage.getItem(STORAGE_KEY) === '1';
  const mediaEnabled =
    enabled &&
    (mediaFlag === '1' || window.sessionStorage.getItem(MEDIA_STORAGE_KEY) === '1');

  setPreviewState({ drafts: enabled, media: mediaEnabled });
  registerPreviewHandlers({
    onDrafts: (nextEnabled) => {
      if (nextEnabled) {
        window.sessionStorage.setItem(STORAGE_KEY, '1');
      } else {
        window.sessionStorage.removeItem(STORAGE_KEY);
        window.sessionStorage.removeItem(MEDIA_STORAGE_KEY);
      }
      reloadClean(['drafts', 'media']);
    },
    onMedia: (nextMedia) => {
      if (nextMedia) {
        window.sessionStorage.setItem(STORAGE_KEY, '1');
        window.sessionStorage.setItem(MEDIA_STORAGE_KEY, '1');
      } else {
        window.sessionStorage.removeItem(MEDIA_STORAGE_KEY);
      }
      reloadClean(['drafts', 'media']);
    },
  });

  if (!enabled) return;

  const [aboutMod, capabilitiesMod, educationMod, experienceMod, artDirMod] =
    await Promise.all([
      import('../content/_drafts/about.js'),
      import('../content/_drafts/capabilities.js'),
      import('../content/_drafts/education.js'),
      import('../content/_drafts/experience.js'),
      import('../content/_drafts/artDirection.js'),
    ]);

  registerDraftArtDirection(artDirMod.draftArtDirection);
  setDraftProjects(withCandidateMedia(validatedDraftProjects, mediaEnabled));
  setDraftSiteContent({
    about: aboutMod.aboutContent,
    capabilities: capabilitiesMod.capabilities,
    education: educationMod.education,
    experience: experienceMod.experience,
  });
}
