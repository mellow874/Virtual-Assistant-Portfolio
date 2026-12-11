export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'administrative',
    title: 'Administrative',
    description: 'Day-to-day correspondence, scheduling and structured record-keeping.',
    skills: [
      'Document preparation',
      'Business correspondence',
      'Email organisation',
      'Scheduling',
      'Record keeping',
    ],
  },
  {
    id: 'digital-organisational',
    title: 'Digital & Organisational',
    description: 'Keeping spreadsheets, files, research and task lists orderly and searchable.',
    skills: [
      'Data entry',
      'Spreadsheet organisation',
      'Digital file management',
      'Internet research',
      'Task tracking',
    ],
  },
  {
    id: 'customer-business',
    title: 'Customer & Business Support',
    description: 'Clear communication and dependable upkeep of customer and booking records.',
    skills: [
      'Customer communication',
      'CRM administration',
      'Customer record management',
      'Appointment coordination',
    ],
  },
  {
    id: 'technical-digital',
    title: 'Technical & Digital',
    description: 'Practical web literacy from software development training applied to operations.',
    skills: [
      'Website development fundamentals',
      'E-commerce workflows',
      'Digital platform navigation',
      'Technical troubleshooting',
    ],
  },
];

export type ToolCategoryKey = 'experienced' | 'familiar' | 'learning';

export interface ToolItem {
  id: string;
  name: string;
  category: ToolCategoryKey;
  note: string;
}

export const toolCategoryMeta: Record<
  ToolCategoryKey,
  { title: string; subtitle: string }
> = {
  experienced: {
    title: 'Tools I Have Practical Experience Using',
    subtitle: 'Platforms used across administrative, workplace and practice tasks.',
  },
  familiar: {
    title: 'Tools I Am Familiar With',
    subtitle: 'Tools I have navigated or used in supporting contexts and continue to practise.',
  },
  learning: {
    title: 'Tools I Am Currently Learning',
    subtitle: 'Tools I am actively exploring to expand my operational support toolkit.',
  },
};

/**
 * Editable default tools list.
 * You can edit these directly in code OR use the "Manage Tool Categories" toggle
 * right in the Tools section of the website (saved in browser localStorage).
 */
export const initialToolsList: ToolItem[] = [
  {
    id: 'gmail',
    name: 'Gmail',
    category: 'experienced',
    note: 'Labels, filters, categorisation & response templates',
  },
  {
    id: 'google-workspace',
    name: 'Google Workspace',
    category: 'experienced',
    note: 'Docs, Sheets, Drive & daily cloud collaboration',
  },
  {
    id: 'google-sheets',
    name: 'Google Sheets',
    category: 'experienced',
    note: 'Structured records, sorting, filtering & basic formulas',
  },
  {
    id: 'google-drive',
    name: 'Google Drive',
    category: 'experienced',
    note: 'Shared folders, naming conventions & file organisation',
  },
  {
    id: 'microsoft-word',
    name: 'Microsoft Word',
    category: 'experienced',
    note: 'Business letters, letterheads & document formatting',
  },
  {
    id: 'microsoft-excel',
    name: 'Microsoft Excel',
    category: 'experienced',
    note: 'Data entry, tabular cleaning & record tracking',
  },
  {
    id: 'calendly',
    name: 'Calendly',
    category: 'experienced',
    note: 'Booking links, availability windows & confirmations',
  },
  {
    id: 'trello',
    name: 'Trello',
    category: 'experienced',
    note: 'Task boards, status lists & workflow tracking',
  },
  {
    id: 'internal-crm',
    name: 'Internal Company CRM System',
    category: 'experienced',
    note: 'Previous workplace customer record updates & follow-ups',
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'familiar',
    note: 'Used for basic layouts, letterheads & social post practice',
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    category: 'familiar',
    note: 'Used and explored for contact organisation & CRM workflows',
  },
  {
    id: 'zoom',
    name: 'Zoom',
    category: 'familiar',
    note: 'Meeting links, scheduling support & virtual call readiness',
  },
  {
    id: 'slack',
    name: 'Slack',
    category: 'learning',
    note: 'Building fluency with team channels, threads & notifications',
  },
];
