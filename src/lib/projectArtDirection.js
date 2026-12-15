const BASE_ART_DIRECTION = {
  mimu: {
    tone: 'blush',
    layout: 'gallery',
    kicker: 'Brand identity & retail',
    aspect: '16 / 9',
  },
  'ikom-channel': {
    tone: 'blush',
    layout: 'reversed',
    kicker: 'Broadcast & digital news',
    aspect: '3 / 2',
  },
  'opsy-store': {
    tone: 'peach',
    layout: 'split',
    kicker: 'Retail & e-commerce',
    aspect: '4 / 3',
  },
  'mealth-wellness': {
    tone: 'blush',
    layout: 'split',
    kicker: 'Wellness community marketing',
    aspect: '4 / 3',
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
