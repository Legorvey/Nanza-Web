export const DISCIPLINES = [
  { id: 'marketing', label: 'Marketing' },
  { id: 'branding', label: 'Branding' },
  { id: 'content', label: 'Content' },
  { id: 'campaign', label: 'Campaigns' },
];

export const DISCIPLINE_IDS = DISCIPLINES.map((item) => item.id);

export function getDisciplineLabel(id) {
  const match = DISCIPLINES.find((item) => item.id === id);
  return match ? match.label : id;
}
