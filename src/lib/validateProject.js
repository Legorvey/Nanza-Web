import { DISCIPLINE_IDS } from './disciplines.js';

export const STORY_STAGES = [
  { key: 'context', label: 'Context' },
  { key: 'problem', label: 'Problem' },
  { key: 'approach', label: 'Approach' },
  { key: 'execution', label: 'Execution' },
  { key: 'outcome', label: 'Outcome' },
  { key: 'retrospective', label: "What I'd do differently" },
];

const VALID_STAGE_KEYS = new Set(STORY_STAGES.map((stage) => stage.key));
const VALID_BLOCK_TYPES = new Set([
  'text',
  'image',
  'gallery',
  'video',
  'deck',
  'quote',
]);
const KEBAB_CASE_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PLACEHOLDER_MARKER_RE = /\[(PLACEHOLDER|METRIC|TODO)\b/i;

function getFileSlug(filePath) {
  const fileName = filePath.split('/').pop() || '';
  return fileName.replace(/\.js$/, '');
}

export function validateProject(project, filePath) {
  if (!import.meta.env.DEV) return;

  const warnings = [];
  const label = filePath || project?.slug || 'unknown-project';

  if (!project || typeof project !== 'object') {
    console.warn(
      `[ProjectValidator] ${label}: default export must be an object.`,
    );
    return;
  }

  for (const field of [
    'slug',
    'title',
    'organization',
    'role',
    'summary',
    'objective',
    'impact',
  ]) {
    if (typeof project[field] !== 'string' || project[field].trim() === '') {
      warnings.push(`missing required string field "${field}"`);
    }
  }

  if (typeof project.published !== 'boolean') {
    warnings.push('"published" must be a boolean');
  }

  if (project.summary?.length > 160)
    warnings.push('summary must be 160 characters or fewer');

  if (project.slug) {
    if (!KEBAB_CASE_RE.test(project.slug)) {
      warnings.push(`slug "${project.slug}" should be lowercase kebab-case`);
    }
    if (filePath) {
      const expectedSlug = getFileSlug(filePath);
      if (expectedSlug && project.slug !== expectedSlug) {
        warnings.push(
          `slug "${project.slug}" does not match filename "${expectedSlug}.js"`,
        );
      }
    }
  }

  if (!Array.isArray(project.disciplines) || project.disciplines.length === 0) {
    warnings.push('"disciplines" must be a non-empty array');
  } else {
    project.disciplines.forEach((id) => {
      if (!DISCIPLINE_IDS.includes(id)) {
        warnings.push(
          `unknown discipline "${id}" (expected one of: ${DISCIPLINE_IDS.join(', ')})`,
        );
      }
    });
  }

  if (project.cover?.src && !project.cover.alt) {
    warnings.push('cover.src is set without cover.alt');
  }

  if (project.story && typeof project.story === 'object') {
    Object.entries(project.story).forEach(([stageKey, blocks]) => {
      if (!VALID_STAGE_KEYS.has(stageKey)) {
        warnings.push(`unknown story stage "${stageKey}"`);
      }
      if (!Array.isArray(blocks)) {
        warnings.push(`story.${stageKey} must be an array of blocks`);
        return;
      }
      blocks.forEach((block, idx) => {
        if (!block || !VALID_BLOCK_TYPES.has(block.type)) {
          warnings.push(
            `story.${stageKey}[${idx}] has invalid block type "${block?.type}"`,
          );
          return;
        }
        if (block.type === 'image' && block.src && !block.alt) {
          warnings.push(`story.${stageKey}[${idx}] image has src without alt`);
        }
        if (block.type === 'gallery' && Array.isArray(block.items)) {
          block.items.forEach((item, itemIdx) => {
            if (item?.src && !item.alt) {
              warnings.push(
                `story.${stageKey}[${idx}].items[${itemIdx}] has src without alt`,
              );
            }
          });
        }
      });
    });
  }

  if (project.published && !project.placeholder) {
    const serialized = JSON.stringify(project, (key, value) =>
      key === 'note' ? undefined : value,
    );
    if (PLACEHOLDER_MARKER_RE.test(serialized)) {
      warnings.push(
        'published non-placeholder project still contains [PLACEHOLDER], [METRIC], or [TODO] text',
      );
    }
  }

  if (warnings.length > 0) {
    console.warn(`[ProjectValidator] ${label}:\n- ${warnings.join('\n- ')}`);
  }
}
