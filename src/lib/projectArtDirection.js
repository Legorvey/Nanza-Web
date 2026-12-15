const BASE_ART_DIRECTION = {
  mimu: {
    tone: 'blush',
    layout: 'feature',
    kicker: 'Brand identity & retail',
    aspect: '16 / 9',
    preserveNaturalAspect: true,
    homeTitle: 'Building a matcha brand',
    homeDescription:
      'Brand identity, packaging, content and promotional direction for an urban matcha venture.',
  },
  'ikom-channel': {
    tone: 'blush',
    layout: 'reversed',
    kicker: 'Broadcast & digital news',
    aspect: '723 / 379',
    preserveNaturalAspect: true,
    homeTitle: 'IKOM Channel',
    homeDescription:
      'News production, on-camera reporting and editorial coordination.',
    homeFocalMetric: '1.5M+',
    homeFocalQualifier: 'Edited content impressions',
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
    kicker: 'Wellness community marketing',
    aspect: '4 / 3',
    homeTitle: 'Mealth Wellness',
    homeDescription:
      'Instagram content strategy and promotional concepts for a wellness community.',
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
