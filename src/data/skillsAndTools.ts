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

export type ToolReadinessLabel = 'Practical Experience' | 'Familiar With';

export interface ToolItem {
  id: string;
  name: string;
  label: ToolReadinessLabel;
  group: 'Email, Scheduling & Collaboration' | 'Documents, Spreadsheets & Cloud' | 'CRM, Task & Design';
  note: string;
}

export const practicalExperienceTools: ToolItem[] = [
  {
    id: 'gmail',
    name: 'Gmail',
    label: 'Practical Experience',
    group: 'Email, Scheduling & Collaboration',
    note: 'Labels, automated filters, priority triage & response templates',
  },
  {
    id: 'google-calendar',
    name: 'Google Calendar',
    label: 'Practical Experience',
    group: 'Email, Scheduling & Collaboration',
    note: 'Coordinating invites, recurring blocks, reminders & availability',
  },
  {
    id: 'calendly',
    name: 'Calendly',
    label: 'Practical Experience',
    group: 'Email, Scheduling & Collaboration',
    note: 'Booking links, availability windows, buffers & scheduling coordination',
  },
  {
    id: 'zoom',
    name: 'Zoom',
    label: 'Practical Experience',
    group: 'Email, Scheduling & Collaboration',
    note: 'Meeting links, virtual call coordination & online session facilitation',
  },
  {
    id: 'slack',
    name: 'Slack',
    label: 'Practical Experience',
    group: 'Email, Scheduling & Collaboration',
    note: 'Team channels, threads, updates & day-to-day remote collaboration',
  },
  {
    id: 'google-docs',
    name: 'Google Docs',
    label: 'Practical Experience',
    group: 'Documents, Spreadsheets & Cloud',
    note: 'Drafting, formatting, templates & collaborative document review',
  },
  {
    id: 'google-sheets',
    name: 'Google Sheets',
    label: 'Practical Experience',
    group: 'Documents, Spreadsheets & Cloud',
    note: 'Structured trackers, data cleaning, sorting, filtering & formulas',
  },
  {
    id: 'google-drive',
    name: 'Google Drive',
    label: 'Practical Experience',
    group: 'Documents, Spreadsheets & Cloud',
    note: 'Shared folder hierarchies, naming conventions & file organisation',
  },
  {
    id: 'microsoft-word',
    name: 'Microsoft Word',
    label: 'Practical Experience',
    group: 'Documents, Spreadsheets & Cloud',
    note: 'Formal business correspondence, reports & branded letterhead layouts',
  },
  {
    id: 'microsoft-excel',
    name: 'Microsoft Excel',
    label: 'Practical Experience',
    group: 'Documents, Spreadsheets & Cloud',
    note: 'Data entry, audit spreadsheets, sorting, filtering & structured logs',
  },
  {
    id: 'trello',
    name: 'Trello',
    label: 'Practical Experience',
    group: 'CRM, Task & Design',
    note: 'Task boards, status lists (To Do, In Progress, Completed) & checklists',
  },
  {
    id: 'internal-crm',
    name: 'Company Internal CRM System',
    label: 'Practical Experience',
    group: 'CRM, Task & Design',
    note: 'Previous workplace experience updating customer records, statuses & follow-up logs',
  },
  {
    id: 'canva',
    name: 'Canva',
    label: 'Practical Experience',
    group: 'CRM, Task & Design',
    note: 'Visual layouts, branded letterheads & social media graphics',
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    label: 'Familiar With',
    group: 'CRM, Task & Design',
    note: 'Explored for contact organisation, pipelines & CRM workflows',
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
