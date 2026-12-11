export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'administrative',
    title: 'Administrative Support',
    description: 'Day-to-day correspondence, scheduling, documentation and structured record-keeping.',
    skills: [
      'Document preparation & formatting',
      'Business correspondence',
      'Email inbox organisation',
      'Appointment scheduling',
      'Record keeping & audits',
    ],
  },
  {
    id: 'digital-organisational',
    title: 'Digital & Organisational',
    description: 'Keeping spreadsheets, cloud folders, research and task boards orderly and searchable.',
    skills: [
      'Spreadsheet data entry & cleaning',
      'Digital folder & naming conventions',
      'Internet research & verification',
      'Task tracking & follow-ups',
      'LMS & educational administration',
    ],
  },
  {
    id: 'customer-business',
    title: 'Customer & Business Operations',
    description: 'Clear communication, CRM record upkeep and organised business support.',
    skills: [
      'Customer record management',
      'CRM administration',
      'Enquiry tracking & templates',
      'Tender research & bid documentation',
      'Quality assurance & detail checks',
    ],
  },
];

export type ToolReadinessLabel = 'Practical Experience' | 'Familiar With' | 'Currently Learning';

export interface ToolItem {
  id: string;
  name: string;
  label: ToolReadinessLabel;
  note: string;
}

export const practicalExperienceTools: ToolItem[] = [
  {
    id: 'calendly',
    name: 'Calendly',
    label: 'Practical Experience',
    note: 'Booking links, availability windows, buffers & scheduling coordination',
  },
  {
    id: 'canva',
    name: 'Canva',
    label: 'Practical Experience',
    note: 'Basic visual layouts, branded letterheads & simple social graphics',
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    label: 'Familiar With',
    note: 'Explored for contact organisation, pipelines & CRM workflows',
  },
  {
    id: 'trello',
    name: 'Trello',
    label: 'Practical Experience',
    note: 'Task boards, status lists (To Do, In Progress, Completed) & checklists',
  },
  {
    id: 'gmail',
    name: 'Gmail',
    label: 'Practical Experience',
    note: 'Labels, automated filters, priority triage & response templates',
  },
  {
    id: 'internal-crm',
    name: 'Company Internal CRM System',
    label: 'Practical Experience',
    note: 'Previous workplace experience updating customer records, statuses & follow-up logs',
  },
];

export interface TechnicalSkillItem {
  name: string;
  context: string;
}

export const technicalBackgroundTools: TechnicalSkillItem[] = [
  { name: 'React', context: 'Frontend component interfaces' },
  { name: 'Next.js', context: 'Full-stack web applications' },
  { name: 'TypeScript', context: 'Structured, type-safe code' },
  { name: 'Node.js', context: 'Server-side JavaScript' },
  { name: 'Express', context: 'REST API routing' },
  { name: 'Supabase', context: 'Database & auth workflows' },
  { name: 'PostgreSQL', context: 'Relational data structure' },
  { name: 'Git', context: 'Version control & collaboration' },
];

export const toolsToDevelopFurther: ToolItem[] = [
  {
    id: 'google-docs',
    name: 'Google Docs',
    label: 'Familiar With',
    note: 'Building deeper template, formatting & collaborative review fluency',
  },
  {
    id: 'google-sheets',
    name: 'Google Sheets',
    label: 'Familiar With',
    note: 'Developing stronger formula, data validation & tracker habits',
  },
  {
    id: 'google-drive',
    name: 'Google Drive',
    label: 'Familiar With',
    note: 'Practising shared folder permissions & structured filing systems',
  },
  {
    id: 'google-calendar',
    name: 'Google Calendar',
    label: 'Familiar With',
    note: 'Coordinating time-zone invites, recurring blocks & reminders',
  },
  {
    id: 'microsoft-word',
    name: 'Microsoft Word',
    label: 'Familiar With',
    note: 'Refining formal correspondence, reports & letterhead layouts',
  },
  {
    id: 'microsoft-excel',
    name: 'Microsoft Excel',
    label: 'Familiar With',
    note: 'Expanding sorting, filtering & everyday business formulas',
  },
  {
    id: 'zoom',
    name: 'Zoom',
    label: 'Currently Learning',
    note: 'Host controls, meeting links & virtual call coordination',
  },
  {
    id: 'slack',
    name: 'Slack',
    label: 'Currently Learning',
    note: 'Team channels, threads, reminders & async communication',
  },
];
