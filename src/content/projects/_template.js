/**
 * Copy to <slug>.js. Files beginning with an underscore are never loaded.
 * Required strings: slug (filename, lowercase kebab-case), title (plain project
 * name), organization, role (owner's wording), summary (160 characters maximum),
 * objective and impact (preserve the owner's claims). Required: disciplines
 * (non-empty subset of marketing, branding, content, campaign), published (boolean).
 * Optional: year (confirmed only), featured (Home selection), order (ascending),
 * cover {src, alt, ratio, width?, height?}; missing src uses the typographic cover
 * unless textLed: true is set to omit the cover slot in CaseStudy.
 * Ratios: 16:9, 4:3, 3:2, 1:1, 4:5. List thumbnails use 4:3.
 * Optional: meta {duration?, team?, tools?}, metrics [{value, label, note}],
 * note (claim source/timeframe), links [{label, href}] (omit blank href),
 * story (stage arrays below).
 * A case-study URL requires real text in approach or execution.
 * Source reminders use [TODO: ...] and are removed from rendered notes.
 * Other placeholder fields are hidden, including in development.
 * Story blocks:
 * text {type, heading?, body: string|string[]}
 * image {type, src, alt, ratio?, caption?, layout?: 'contained'|'full'}
 * gallery {type, columns?: 2|3, items: [{src, alt, ratio?, caption?}]}
 * video {type, url, title, ratio?, caption?}
 * quote {type, text, attribution?}
 */
export default {
  slug: 'project-slug',
  title: '',
  organization: '',
  role: '',
  disciplines: ['marketing'],
  summary: '',
  objective: '',
  impact: '',
  published: false,
  featured: false,
  order: 99,
  story: {
    context: [],
    problem: [],
    approach: [],
    execution: [],
    outcome: [],
    retrospective: [],
  },
};
