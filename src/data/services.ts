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
    | 'ShoppingBag'
    | 'MessageSquareHeart'
    | 'LayoutGrid';
}

export const servicesList: ServiceItem[] = [
  {
    id: 'general-admin',
    number: '01',
    title: 'General Administrative Support',
    readiness: 'Practised',
    readinessNote: 'Practical experience in day-to-day administrative coordination and records.',
    summary: 'Dependable assistance with routine office and operational administration.',
    deliverables: [
      'Document preparation',
      'Business correspondence',
      'Data organisation',
      'General administrative assistance',
    ],
    icon: 'FileText',
  },
  {
    id: 'email-management',
    number: '02',
    title: 'Email Management',
    readiness: 'Practised',
    readinessNote: 'Completed hands-on Gmail label, filter and inbox workflow project.',
    summary: 'Keeping incoming mail structured, prioritised and answered professionally.',
    deliverables: [
      'Inbox organisation',
      'Email categorisation',
      'Professional email responses',
      'Follow-up management',
    ],
    icon: 'Mail',
  },
  {
    id: 'data-entry',
    number: '03',
    title: 'Data Entry and Management',
    readiness: 'Practised',
    readinessNote: 'Practical experience structuring, cleaning and maintaining spreadsheet records.',
    summary: 'Accurate spreadsheet maintenance and well-structured information records.',
    deliverables: [
      'Spreadsheet updates',
      'Data organisation',
      'Record keeping',
      'Data cleaning',
    ],
    icon: 'Table2',
  },
  {
    id: 'internet-research',
    number: '04',
    title: 'Internet Research',
    readiness: 'Practised',
    readinessNote: 'Practical experience gathering, verifying and presenting online findings.',
    summary: 'Structured online information gathering with clear source tracking.',
    deliverables: [
      'Online research',
      'Information collection',
      'Information verification',
      'Research reports',
    ],
    icon: 'Search',
  },
  {
    id: 'appointment-scheduling',
    number: '05',
    title: 'Appointment Scheduling',
    readiness: 'Practised',
    readinessNote: 'Practical experience with booking coordination and Calendly workflows.',
    summary: 'Coordinating calendars, bookings and timely confirmations without clashes.',
    deliverables: [
      'Booking appointments',
      'Calendar organisation',
      'Scheduling confirmations',
      'Appointment coordination',
    ],
    icon: 'CalendarClock',
  },
  {
    id: 'crm-administration',
    number: '06',
    title: 'CRM Administration',
    readiness: 'Practised',
    readinessNote: 'Previous workplace experience updating and organising internal CRM records.',
    summary: 'Keeping customer records, contact updates and follow-up logs accurate.',
    deliverables: [
      'Customer record updates',
      'Contact organisation',
      'CRM data entry',
      'Customer information management',
    ],
    icon: 'Users',
  },
  {
    id: 'digital-organisation',
    number: '07',
    title: 'Digital File and Task Organisation',
    readiness: 'Practised',
    readinessNote: 'Practical experience using Trello task boards and structured cloud folders.',
    summary: 'Bringing order to shared drives, documents and recurring task lists.',
    deliverables: [
      'Digital folder organisation',
      'Document management',
      'Task tracking',
      'Basic workflow organisation',
    ],
    icon: 'FolderTree',
  },
  {
    id: 'ecommerce-support',
    number: '08',
    title: 'E-commerce Administrative Support',
    readiness: 'Developing',
    readinessNote: 'Informed by academic e-commerce website development; building store admin practice.',
    summary: 'Foundational support for online store catalogues, listings and order tracking.',
    deliverables: [
      'Product information organisation',
      'Product catalogue updates',
      'Order administration support',
      'Basic online store assistance',
    ],
    icon: 'ShoppingBag',
  },
  {
    id: 'customer-support',
    number: '09',
    title: 'Customer Support',
    readiness: 'Developing',
    readinessNote: 'Building structured practice through simulated enquiry & complaint workflows.',
    summary: 'Polite, responsive handling of routine customer questions and follow-ups.',
    deliverables: [
      'Customer enquiries',
      'Professional communication',
      'Complaint acknowledgement',
      'Customer follow-ups',
    ],
    icon: 'MessageSquareHeart',
  },
  {
    id: 'social-media-support',
    number: '10',
    title: 'Basic Social Media Administrative Support',
    readiness: 'Developing',
    readinessNote: 'Developing hands-on experience through planned content calendar & Canva practice.',
    summary: 'Assisting with content organisation, simple Canva visuals and posting schedules.',
    deliverables: [
      'Content calendar preparation',
      'Basic Canva graphics',
      'Post organisation',
      'Scheduling assistance',
    ],
    icon: 'LayoutGrid',
  },
];
