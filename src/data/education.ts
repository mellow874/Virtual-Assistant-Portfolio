export type TimelineKind = 'Education' | 'Work Experience' | 'Internship' | 'Volunteer';

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  title: string;
  organisation: string;
  period?: string;
  description: string;
  vaRelevance: string[];
}

export const portfolioReferenceUrl = 'https://portfolio-web-8sjv.vercel.app/';

export const educationAndExperienceTimeline: TimelineEntry[] = [
  {
    id: 'melsoft-bd-volunteer',
    kind: 'Volunteer',
    title: 'Business Developer (Volunteer)',
    organisation: 'Melsoft Academy',
    period: 'October 2025 – January 2026',
    description:
      'Supported business development operations through structured research, tender preparation and formal documentation.',
    vaRelevance: [
      'Business research and documentation',
      'Tender research and bid preparation',
      'Organising operational information for decision-makers',
    ],
  },
  {
    id: 'skillhub-junior-dev',
    kind: 'Work Experience',
    title: 'Junior Software Developer',
    organisation: 'SkillHub International',
    description:
      'Co-developed and maintained the SkillHub International learning platform while working closely with structured course data and quality assurance.',
    vaRelevance: [
      'Co-developing and maintaining the SkillHub International learning platform',
      'Working with structured course and learnership information',
      'Quality assurance, testing and attention to detail',
    ],
  },
  {
    id: 'melsoft-intern-cyber',
    kind: 'Internship',
    title: 'Software Development Intern & Cybersecurity Facilitator',
    organisation: 'Melsoft Academy',
    description:
      'Combined technical facilitation and LMS administration with structured student record-keeping and educational resource preparation.',
    vaRelevance: [
      'LMS administration',
      'Managing structured student audit spreadsheets',
      'Preparing educational documents and resources',
    ],
  },
  {
    id: 'melsoft-learnership',
    kind: 'Education',
    title: 'Software Development Learnership, NQF Level 5',
    organisation: 'Melsoft Academy',
    description:
      'Completed formal NQF Level 5 training in software development, strengthening logical problem-solving, digital confidence and structured workflows.',
    vaRelevance: [
      'Strong digital fluency and comfort learning new online tools',
      'Structured problem-solving and calm troubleshooting',
      'Clear technical and operational documentation habits',
    ],
  },
];

export const relevantExperienceHighlights: string[] = [
  'Co-developing and maintaining the SkillHub International learning platform',
  'Working with structured course and learnership information',
  'Quality assurance and testing',
  'Business research and documentation',
  'Tender research and bid preparation',
  'LMS administration',
  'Managing structured student audit spreadsheets',
  'Preparing educational documents and resources',
];
