export const workCopy = {
  selectedLabel: 'Selected work',
  title: 'Work',
  selectedHeading: 'Brands, channels, communities.',
  allAction: 'View all work',
  description:
    'Marketing, branding, content production, and community campaigns by Nazwa Az Zahra.',
  lead: 'My work across brand strategy, news production, retail marketing, and community campaigns.',
  filters: 'Filter by discipline',
  all: 'All',
  objective: 'Objective',
  impact: 'Impact',
  role: 'Role',
  empty: (label) => `No published projects in ${label.toLowerCase()}.`,
  reset: 'Show all work',
  count: (count) => `${count} ${count === 1 ? 'project' : 'projects'}`,
  caseAction: (title) => `Read the ${title} case study`,
};

export const aboutCopy = {
  title: 'About',
  teaserHeading: 'The person behind the work.',
  action: 'Read more about Nazwa',
  strengths: 'Core strengths',
  description:
    'Background, education, experience, and tools used by Nazwa Az Zahra.',
  profile: 'Profile',
  process: 'Process',
  processHeading: 'How I work',
  experience: 'Experience',
  experienceHeading: 'Roles and teams',
  education: 'Education',
  educationHeading: 'Academic background',
  practice: 'Practice',
  practiceHeading: 'Strengths and tools',
  tools: 'Production tools',
};
export const heroCopy = {
  metadata: 'Education and focus',
  university: 'University',
  institution: 'Telkom University',
  degree: 'Communication Science',
  focus: 'Focus',
  disciplines: 'See work by discipline',
  availability: 'Availability',
};
export const contactCopy = {
  heading: 'Contact',
  email: 'Email Nazwa',
  copy: 'Copy email',
  copyShort: 'Copy',
  copiedShort: 'Copied',
  copyAria: 'Copy email address',
  success: 'Email copied',
  fallback: (email) => `Copy unavailable. Email: ${email}`,
  channels: 'Find me here',
};

export const layoutCopy = {
  primary: 'Primary',
  mobile: 'Mobile navigation',
  menu: 'Menu',
  close: 'Close',
  skip: 'Skip to main content',
  newTab: ' (opens in new tab)',
  pages: 'Pages',
  elsewhere: 'Elsewhere',
  home: 'Home',
  contactCta: 'Get in touch',
  backTop: 'Back to top',
  loading: 'Loading page content',
  capabilities: 'Creative disciplines',
  capabilitiesHeading: 'What I do',
};
export const notFoundCopy = {
  title: 'Page not found',
  label: 'Not found',
  description: 'The requested page could not be found.',
  text: 'The page you requested does not exist, or the link may have moved.',
  home: 'Return home',
  work: 'Browse work',
};
export const mediaCopy = {
  image: 'Image',
  slot: 'Image slot',
  video: 'Project video',
  document: 'Document',
  deck: 'Campaign deck (PDF)',
  openDocument: 'Open document (PDF)',
  full: 'Full-width visual',
  figure: 'Case study figure',
};
