const BASE_ART_DIRECTION = {
  alfamart: {
    tone: 'plum',
    layout: 'lead',
    homeLayout: 'visual-left',
    kicker: 'Employer branding & recruitment',
    aspect: '1800 / 1431',
    preserveNaturalAspect: true,
    homeTitle: 'Alfamart',
    homePeriod: 'June – December 2026',
    homeDescription:
      'Employer branding, recruitment campaigns and social media content.',
    homeParagraphs: [
      'Worked in a two-person Alfakarir team producing employer branding and recruitment content across Instagram, sharing planning, scripting, filming, editing, and publishing.',
      'Produced MagangHub recruitment pieces, mini-vlogs and participant interviews for Alfamart Class and Alfability, corporate event coverage, and ongoing monitoring across 58 branch accounts.',
    ],
    achievementStyle: 'pair',
    homeAchievements: [
      {
        value: '360K+',
        label: 'Views on one MagangHub recruitment post',
      },
      {
        value: '900+',
        label: 'Campaign registrations (campaign-level result)',
      },
    ],
  },
  mimu: {
    tone: 'blush',
    layout: 'feature',
    homeLayout: 'visual-right',
    kicker: 'Brand identity & retail',
    aspect: '16 / 9',
    preserveNaturalAspect: true,
    homeTitle: 'Building a matcha brand',
    homePeriod: 'October 2025',
    homeDescription:
      'Brand identity, packaging, content and promotional direction for an urban matcha venture.',
    homeParagraphs: [
      'Co-founded a matcha beverage business with a nine-person team, developing the logo, visual identity, cup packaging, and social media direction for young urban consumers.',
      'Contributed to investor pitching, marketing budgets, campus pop-up preparation, promotional campaigns, and direct customer engagement at university Market Day.',
    ],
    achievementStyle: 'inline',
    homeAchievements: [
      {
        value: '1st',
        label: 'Faculty Funding Award',
      },
    ],
  },
  hunterstarr: {
    tone: 'ivory',
    layout: 'statement',
    homeLayout: 'text-led',
    kicker: 'Social-first fashion marketing',
    textLed: true,
    homeTitle: 'Hunterstarr',
    homePeriod: 'September 2023 – September 2025',
    homeDescription:
      'Social media content and community-focused fashion marketing.',
    homeParagraphs: [
      'Managed Instagram and TikTok content development for a Bandung fashion reseller, creating platform-native concepts to strengthen digital presence and audience engagement.',
      'Supported a community-focused sponsorship activation at Hypemovement Boxing, connecting product promotion directly with local boxing audiences.',
    ],
    achievementStyle: 'featured-inline',
    homeAchievements: [
      {
        value: '5.2M+',
        label: 'Views on the highest-performing content item',
      },
    ],
  },
  'ikom-channel': {
    tone: 'blush',
    layout: 'reversed',
    homeLayout: 'visual-left',
    kicker: 'Broadcast & digital news',
    aspect: '723 / 379',
    preserveNaturalAspect: true,
    homeTitle: 'IKOM Channel',
    homePeriod: 'December 2023 – November 2025',
    homeDescription:
      'News production, on-camera reporting and editorial coordination.',
    homeParagraphs: [
      'Coordinated reporters and editors across a multimedia news team, scripting features and running communication audits to strengthen internal production workflows.',
      'Produced the Kampung Pelangi feature, edited digital news stories, and reported on camera, including field coverage at Bandung Techno Park.',
    ],
    achievementStyle: 'pair',
    homeAchievements: [
      {
        value: '100K+',
        label: 'Kampung Pelangi feature views',
      },
      {
        value: '1.5M+',
        label: 'Edited content impressions',
      },
    ],
  },
  'opsy-store': {
    tone: 'peach',
    layout: 'split',
    kicker: 'Retail & e-commerce',
    aspect: '4 / 3',
  },
  'mealth-wellness': {
    tone: 'peach',
    layout: 'lead',
    homeLayout: 'text-led',
    kicker: 'Wellness community marketing',
    aspect: '4 / 3',
    homeTitle: 'Mealth Wellness',
    homeDescription:
      'Instagram content strategy and promotional concepts for a wellness community.',
    homeParagraphs: [
      'Instagram content strategy and promotional concepts for a wellness community.',
      'Developed content strategies and promotional concepts to strengthen customer engagement and brand positioning.',
    ],
  },
  'kpm-telkom': {
    tone: 'ivory',
    layout: 'split',
    kicker: 'Institutional event communication',
    aspect: '4 / 3',
  },
  'sdgs-renewable-energy': {
    tone: 'plum',
    layout: 'split',
    kicker: 'Community sustainability campaign',
    aspect: '4 / 3',
  },
  'family-health-communication': {
    tone: 'ivory',
    layout: 'broadsheet',
    kicker: 'Qualitative field research',
    textLed: true,
  },
};

let activeArtDirection = BASE_ART_DIRECTION;

export function registerDraftArtDirection(draftMap) {
  if (draftMap && typeof draftMap === 'object') {
    activeArtDirection = { ...BASE_ART_DIRECTION, ...draftMap };
  }
}

export function getProjectArtDirection(project) {
  if (!project) {
    return {
      tone: 'blush',
      layout: 'split',
      kicker: 'Selected project',
      aspect: '4 / 3',
    };
  }

  return (
    activeArtDirection[project.slug] || {
      tone: 'blush',
      layout: 'split',
      kicker: project.organization || 'Project',
      aspect: '4 / 3',
    }
  );
}

export function getLeadMetrics(project, max = 2) {
  if (!Array.isArray(project?.metrics) || project.metrics.length === 0) {
    return [];
  }
  return project.metrics
    .filter((item) => item && item.value && item.label)
    .slice(0, max);
}
