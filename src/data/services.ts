export type ServiceReadiness = 'Practised' | 'Developing';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  readiness: ServiceReadiness;
  readinessNote: string;
  summary: string;
  deliverables: string[];
  icon:
    | 'FileText'
    | 'Mail'
    | 'Table2'
    | 'Search'
    | 'CalendarClock'
    | 'Users'
    | 'FolderTree'
    | 'MessageSquareHeart'
    | 'LayoutGrid';
}

export const servicesList: ServiceItem[] = [
  {
    id: 'administrative-support',
    number: '01',
    title: 'Administrative Support',
    readiness: 'Practised',
    readinessNote: 'Practical experience in day-to-day administrative coordination, documentation and records.',
    summary: 'Dependable assistance with routine office operations, business correspondence and record keeping.',
    deliverables: [
      'Document preparation',
      'Business correspondence',
      'Data organisation',
      'General administrative assistance',
      'Record keeping',
    ],
    icon: 'FileText',
  },
  {
    id: 'email-management',
    number: '02',
    title: 'Email Management',
    readiness: 'Practised',
    readinessNote: 'Hands-on Gmail practice structuring labels, filters, priority rules and follow-up workflows.',
    summary: 'Keeping incoming mail structured, prioritised and answered politely and on time.',
    deliverables: [
      'Inbox organisation',
      'Email categorisation and labelling',
      'Priority identification',
      'Drafting professional email responses',
      'Follow-up tracking',
    ],
    icon: 'Mail',
  },
  {
    id: 'customer-support',
    number: '03',
    title: 'Customer Support',
    readiness: 'Developing',
    readinessNote: 'Actively building simulated customer enquiry logs and calm response template workflows.',
    summary: 'Friendly, clear customer communication and organised tracking of enquiries until resolution.',
    deliverables: [
      'Responding to customer enquiries',
      'Handling basic customer complaints',
      'Preparing customer response templates',
      'Maintaining enquiry records',
      'Tracking unresolved enquiries',
    ],
    icon: 'MessageSquareHeart',
  },
  {
    id: 'data-entry-management',
    number: '04',
    title: 'Data Entry & Management',
    readiness: 'Practised',
    readinessNote: 'Practical experience structuring, cleaning and maintaining spreadsheet records.',
    summary: 'Accurate spreadsheet data entry, record cleaning and simple operational trackers.',
    deliverables: [
      'Spreadsheet data entry',
      'Data cleaning and organisation',
      'Record maintenance',
      'Updating business information',
      'Preparing simple trackers',
    ],
    icon: 'Table2',
  },
  {
    id: 'internet-research',
    number: '05',
    title: 'Internet Research',
    readiness: 'Practised',
    readinessNote: 'Practical experience gathering, verifying and presenting online findings with source links.',
    summary: 'Structured online research on businesses, suppliers and services with clear summaries.',
    deliverables: [
      'Finding relevant business information',
      'Researching suppliers and services',
      'Collecting and organising information',
      'Preparing research summaries',
    ],
    icon: 'Search',
  },
  {
    id: 'appointment-scheduling',
    number: '06',
    title: 'Appointment Scheduling',
    readiness: 'Practised',
    readinessNote: 'Practical experience with booking coordination, reminders and Calendly workflows.',
    summary: 'Coordinating booking calendars, meeting details and timely confirmations without clashes.',
    deliverables: [
      'Managing booking calendars',
      'Creating appointment schedules',
      'Sending confirmations and reminders',
      'Organising meeting details',
    ],
    icon: 'CalendarClock',
  },
  {
    id: 'digital-file-organisation',
    number: '07',
    title: 'Digital File Organisation',
    readiness: 'Practised',
    readinessNote: 'Practical experience structuring cloud folders and applying consistent naming conventions.',
    summary: 'Creating clean folder hierarchies and naming standards so shared files are easy to find.',
    deliverables: [
      'Organising digital folders',
      'Document naming conventions',
      'Maintaining structured records',
      'Managing shared digital files',
    ],
    icon: 'FolderTree',
  },
  {
    id: 'crm-administration',
    number: '08',
    title: 'CRM Administration',
    readiness: 'Practised',
    readinessNote: 'Previous workplace experience updating and organising records in an internal company CRM.',
    summary: 'Keeping customer records, contact information, statuses and follow-up logs accurate.',
    deliverables: [
      'Updating customer records',
      'Maintaining contact information',
      'Tracking customer statuses',
      'Recording follow-up activities',
    ],
    icon: 'Users',
  },
  {
    id: 'additional-digital-support',
    number: '09',
    title: 'Additional Digital Support',
    readiness: 'Developing',
    readinessNote: 'Expanding practical support in Canva layouts, product listings and social scheduling.',
    summary: 'Helpful digital support for small online businesses managing visual assets and listings.',
    deliverables: [
      'Basic Canva designs',
      'Product listing administration',
      'Basic social media scheduling',
    ],
    icon: 'LayoutGrid',
  },
];
