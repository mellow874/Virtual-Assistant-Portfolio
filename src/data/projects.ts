export type ProjectStatusLabel =
  | 'Previous Experience'
  | 'Practice Project'
  | 'Academic Project'
  | 'Planned Project / In Development';

export type ProjectCategory =
  | 'Administrative & Documents'
  | 'Data & Research'
  | 'Email & Customer Support'
  | 'Scheduling & CRM'
  | 'Organisation & Operations'
  | 'Web & E-commerce';

export type ProjectVisualType =
  | 'spreadsheet'
  | 'gmail-evidence'
  | 'letterhead-doc'
  | 'research-table'
  | 'enquiry-tracker'
  | 'calendly-schedule'
  | 'internal-crm'
  | 'trello-files'
  | 'ecommerce-live'
  | 'social-calendar'
  | 'expense-sheet'
  | 'va-week-sim';

export interface EvidencePlaceholder {
  id: string;
  label: string;
  caption: string;
  imagePath: string;
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatusLabel;
  shortSummary: string;
  overview: string;
  scenario: string;
  objectives: string[];
  tasksPerformed: string[];
  toolsUsed: string[];
  skillsDemonstrated: string[];
  deliverables: string[];
  visualType: ProjectVisualType;
  visualCaption: string;
  evidencePlaceholders?: EvidencePlaceholder[];
  liveUrl?: string;
  liveLinkLabel?: string;
  learningOutcomes: string[];
  honestyNote: string;
  featured?: boolean;
}

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'Administrative & Documents',
  'Data & Research',
  'Email & Customer Support',
  'Scheduling & CRM',
  'Organisation & Operations',
  'Web & E-commerce',
];

export const projectsList: ProjectCaseStudy[] = [
  {
    id: 'project-01-data-entry',
    number: '01',
    title: 'Data Entry & Spreadsheet Management',
    category: 'Data & Research',
    status: 'Previous Experience',
    featured: true,
    shortSummary:
      'Structured record keeping, data cleaning, sorting and filtering using clean demonstration customer datasets.',
    overview:
      'Demonstrates practical experience organising business records, entering data accurately, removing inconsistencies and maintaining readable spreadsheets for day-to-day operational use.',
    scenario:
      'Fictional sample dataset created to represent previous practical data entry and record-keeping work without exposing confidential employer or client information.',
    objectives: [
      'Maintain an accurate, consistent customer and supplier contact database.',
      'Standardise formatting across dates, phone numbers, statuses and categories.',
      'Make records easy to filter, sort and review at a glance.',
    ],
    tasksPerformed: [
      'Entered and verified structured contact and account records.',
      'Standardised column headers, naming conventions and status labels.',
      'Applied sorting and multi-column filtering for quick record lookup.',
      'Checked for duplicate rows, missing fields and formatting errors.',
    ],
    toolsUsed: ['Microsoft Excel', 'Google Sheets'],
    skillsDemonstrated: [
      'Data entry',
      'Spreadsheet organisation',
      'Data cleaning',
      'Record keeping',
      'Attention to detail',
    ],
    deliverables: [
      'Sample customer database spreadsheet (fictional sample records)',
      'Standardised status & category filter structure',
      'Clean, print-ready tabular layout',
    ],
    visualType: 'spreadsheet',
    visualCaption: 'Demonstration preview using fictional sample customer records.',
    learningOutcomes: [
      'Reinforced the importance of consistent validation rules before sharing data.',
      'Developed reliable habits for spotting duplicate or incomplete entries early.',
    ],
    honestyNote:
      'Represents previous practical experience; the preview displays fictional sample data because real records cannot be shared.',
  },
  {
    id: 'project-02-email-management',
    number: '02',
    title: 'Email Management & Inbox Organisation',
    category: 'Email & Customer Support',
    status: 'Practice Project',
    featured: true,
    shortSummary:
      'Completed Gmail practice project implementing labels, automated filters, prioritisation rules and professional response templates.',
    overview:
      'A completed hands-on inbox organisation project demonstrating how a cluttered business inbox can be transformed into a clear, prioritised communication workflow using Gmail labels and filters.',
    scenario:
      'Fictional online business scenario: A growing online store needed help separating customer enquiries, supplier invoices, shipping notices and urgent messages from general newsletters.',
    objectives: [
      'Design an intuitive Gmail label hierarchy for incoming messages.',
      'Automate incoming categorisation using Gmail filter rules.',
      'Prioritise urgent and customer-facing correspondence for faster replies.',
      'Prepare polite, reusable email templates and a follow-up tracking habit.',
    ],
    tasksPerformed: [
      'Created colour-coded Gmail labels (e.g., Urgent / Action Today, Customer Enquiries, Orders & Shipping, Invoices & Admin, Waiting Follow-Up).',
      'Configured automated Gmail filters based on sender, subject keywords and domain.',
      'Reviewed and triaged sample inbox threads by priority level.',
      'Drafted reusable professional response templates and follow-up reminders.',
    ],
    toolsUsed: ['Gmail', 'Google Workspace'],
    skillsDemonstrated: [
      'Email organisation',
      'Inbox prioritisation',
      'Business correspondence',
      'Follow-up management',
    ],
    deliverables: [
      'Structured Gmail label system',
      'Automated Gmail filter configuration',
      'Prioritised inbox workflow & response templates',
      'Project evidence screenshots (ready to insert)',
    ],
    visualType: 'gmail-evidence',
    visualCaption:
      'Interactive Gmail organisation preview + dedicated slots for your actual Gmail screenshots.',
    evidencePlaceholders: [
      {
        id: 'p02-labels',
        label: 'Evidence Slot 1: Gmail Label Structure',
        caption: 'Gmail label hierarchy mockup (public/evidence/project-02-gmail-labels.jpg)',
        imagePath: '/evidence/project-02-gmail-labels.jpg',
      },
      {
        id: 'p02-filters',
        label: 'Evidence Slot 2: Gmail Filter Configuration',
        caption: 'Gmail filter configuration mockup (public/evidence/project-02-gmail-filters.jpg)',
        imagePath: '/evidence/project-02-gmail-filters.jpg',
      },
      {
        id: 'p02-inbox',
        label: 'Evidence Slot 3: Organised Inbox & Templates',
        caption: 'Organised Gmail inbox & response template mockup (public/evidence/project-02-gmail-inbox.jpg)',
        imagePath: '/evidence/project-02-gmail-inbox.jpg',
      },
    ],
    learningOutcomes: [
      'Saw firsthand how well-planned filter rules reduce inbox overwhelm and prevent missed follow-ups.',
      'Practised matching response tone to customer, supplier and administrative contexts.',
    ],
    honestyNote:
      'Completed practice project based on a fictional online business scenario. Dedicated image slots are wired to public/evidence/ for your actual Gmail screenshots.',
  },
  {
    id: 'project-03-document-preparation',
    number: '03',
    title: 'Business Documentation & Document Preparation',
    category: 'Administrative & Documents',
    status: 'Previous Experience',
    featured: true,
    shortSummary:
      'Preparing formatted business letters, reports, meeting agendas, formal correspondence and branded letterhead layouts.',
    overview:
      'Demonstrates practical experience creating clean, well-formatted business documents, formal letters and reusable letterhead templates suitable for small business administration.',
    scenario:
      'Demonstration documents modelled on previous practical administrative support tasks (using fictional business names and sample correspondence).',
    objectives: [
      'Present business correspondence with consistent typography, margins and alignment.',
      'Design a clean, reusable letterhead header and footer for routine letters.',
      'Ensure documents are error-free, clear and ready for PDF or print distribution.',
    ],
    tasksPerformed: [
      'Formatted formal business letters, welcome notes and administrative notices.',
      'Designed clean letterhead layouts with balanced spacing and contact blocks.',
      'Proofread correspondence for clarity, tone and layout consistency.',
      'Organised editable document templates for repeated administrative use.',
    ],
    toolsUsed: ['Microsoft Word', 'Google Docs', 'Canva'],
    skillsDemonstrated: [
      'Document preparation',
      'Business correspondence',
      'Document formatting',
      'Letterhead layout',
    ],
    deliverables: [
      'Demonstration letterhead design (fictional company)',
      'Formatted client welcome & follow-up business letters',
      'Reusable document template layout',
    ],
    visualType: 'letterhead-doc',
    visualCaption: 'Demonstration letterhead and formatted business letter preview.',
    learningOutcomes: [
      'Built strong habits around visual hierarchy, clear spacing and consistent document styling.',
      'Learned how reusable templates save time across recurring correspondence.',
    ],
    honestyNote:
      'Represents previous practical experience; shown through realistic demonstration documents to protect confidentiality.',
  },
  {
    id: 'project-04-internet-research',
    number: '04',
    title: 'Internet Research & Information Management',
    category: 'Data & Research',
    status: 'Previous Experience',
    shortSummary:
      'Collecting, verifying and organising online research into structured comparison spreadsheets and source-backed summaries.',
    overview:
      'Demonstrates practical experience conducting targeted web research, verifying key details across sources and presenting findings clearly for quick decision-making.',
    scenario:
      'Fictional research demonstration comparing software tools and service vendors for a small business, illustrating real-world research structure.',
    objectives: [
      'Gather accurate, up-to-date information aligned with specific criteria.',
      'Verify details across primary sources and record direct reference links.',
      'Summarise findings cleanly so busy business owners can compare options quickly.',
    ],
    tasksPerformed: [
      'Researched options, pricing tiers, key features and contact details online.',
      'Cross-checked facts against official websites and documented source URLs.',
      'Organised findings into a structured comparison table with concise takeaways.',
    ],
    toolsUsed: ['Google Sheets', 'Microsoft Excel', 'Google Docs'],
    skillsDemonstrated: [
      'Internet research',
      'Information verification',
      'Source referencing',
      'Research reporting',
    ],
    deliverables: [
      'Structured research comparison spreadsheet (sample demonstration)',
      'Verified source reference column',
      'Short executive summary of key findings',
    ],
    visualType: 'research-table',
    visualCaption: 'Sample research comparison sheet with source verification links.',
    learningOutcomes: [
      'Practised separating verified facts from marketing claims when comparing vendors.',
      'Learned to structure research tables around the exact questions a decision-maker needs answered.',
    ],
    honestyNote:
      'Represents previous practical experience; sample comparison data is used for demonstration.',
  },
  {
    id: 'project-05-customer-support',
    number: '05',
    title: 'Customer Support & Enquiry Management',
    category: 'Email & Customer Support',
    status: 'Planned Project / In Development',
    shortSummary:
      'Planned customer support simulation covering enquiry templates, complaint acknowledgement and an order enquiry tracker.',
    overview:
      'An in-development simulated project designed to demonstrate empathetic, organised customer communication for an online retail business.',
    scenario:
      'Fictional online boutique scenario: Handling pre-purchase questions, delivery updates, return requests and polite complaint acknowledgements.',
    objectives: [
      'Create polite, clear customer support response templates for common scenarios.',
      'Practise calm complaint acknowledgement and escalation routing.',
      'Track open enquiries, response dates and resolution statuses in one log.',
    ],
    tasksPerformed: [
      'Designing enquiry response templates (order status, shipping delay, return enquiry).',
      'Drafting empathetic complaint acknowledgement scripts.',
      'Building a structured customer enquiry tracker spreadsheet.',
    ],
    toolsUsed: ['Gmail', 'Google Sheets', 'Google Docs'],
    skillsDemonstrated: [
      'Customer communication',
      'Complaint acknowledgement',
      'Order enquiry management',
      'Follow-up tracking',
    ],
    deliverables: [
      'Planned: Customer support response template library',
      'Planned: Order & enquiry status tracker',
      'Planned: Sample resolved enquiry walkthroughs',
    ],
    visualType: 'enquiry-tracker',
    visualCaption: 'Planned customer enquiry tracker and response template structure (in development).',
    learningOutcomes: [
      'Developing structured tone guidelines for calm, reassuring customer messages.',
      'Mapping out clear SLA response targets and escalation notes.',
    ],
    honestyNote:
      'Planned sample project – currently in development. Will remain marked in development until completed with verified practice evidence.',
  },
  {
    id: 'project-06-appointment-scheduling',
    number: '06',
    title: 'Appointment Scheduling & Calendar Management',
    category: 'Scheduling & CRM',
    status: 'Previous Experience',
    featured: true,
    shortSummary:
      'Booking coordination, calendar organisation, buffer planning and Calendly scheduling workflows.',
    overview:
      'Demonstrates practical experience coordinating appointments, preventing double-bookings, sending clear confirmations and using Calendly alongside calendar tools.',
    scenario:
      'Demonstration weekly schedule and Calendly booking flow reflecting practical appointment coordination experience.',
    objectives: [
      'Keep weekly calendars clear with colour-coded blocks and travel/prep buffers.',
      'Streamline self-service booking with Calendly availability windows.',
      'Send timely appointment confirmations and reschedule notices.',
    ],
    tasksPerformed: [
      'Set up appointment availability rules, durations and buffer times in Calendly.',
      'Organised recurring meetings, discovery calls and admin focus blocks.',
      'Issued clear calendar invites with agenda notes and meeting links.',
      'Tracked confirmations and rescheduled bookings promptly.',
    ],
    toolsUsed: ['Calendly', 'Google Workspace', 'Zoom'],
    skillsDemonstrated: [
      'Appointment scheduling',
      'Calendar organisation',
      'Booking confirmations',
      'Time-zone & buffer awareness',
    ],
    deliverables: [
      'Calendly booking flow configuration (demonstration)',
      'Weekly organised calendar view',
      'Standard booking confirmation message template',
    ],
    visualType: 'calendly-schedule',
    visualCaption: 'Demonstration Calendly & weekly appointment coordination preview.',
    learningOutcomes: [
      'Appreciated how buffer blocks and clear invite descriptions reduce no-shows and confusion.',
      'Practised coordinating availability smoothly across client and internal commitments.',
    ],
    honestyNote:
      'Represents previous practical scheduling experience shown with a fictional demonstration calendar.',
  },
  {
    id: 'project-07-crm-administration',
    number: '07',
    title: 'CRM Administration & Customer Records',
    category: 'Scheduling & CRM',
    status: 'Previous Experience',
    featured: true,
    shortSummary:
      'Workplace experience maintaining business and customer records inside a company internal CRM system.',
    overview:
      'Reflects previous workplace experience working inside an internal company CRM system to keep customer profiles, contact details, activity statuses and follow-up notes accurate and current.',
    scenario:
      'Fictional CRM demonstration built purely to illustrate the structure and workflows handled in an internal company CRM—without exposing any previous employer or customer data.',
    objectives: [
      'Maintain accurate, up-to-date customer contact and account records.',
      'Log interaction statuses and clear next follow-up dates.',
      'Keep records organised so team members can review customer history quickly.',
    ],
    tasksPerformed: [
      'Updated customer contact records and verified profile completeness in an internal CRM.',
      'Categorised customer statuses (e.g., New Enquiry, Active Account, Follow-Up Required).',
      'Recorded concise call/email notes and scheduled follow-up reminders.',
      'Cleaned outdated entries and ensured consistent record formatting.',
    ],
    toolsUsed: ['Internal Company CRM System', 'Microsoft Excel', 'Google Sheets'],
    skillsDemonstrated: [
      'CRM administration',
      'Customer record management',
      'Contact updates',
      'Follow-up tracking',
      'Data confidentiality',
    ],
    deliverables: [
      'Fictional CRM record table & status workflow demonstration',
      'Sample customer profile & follow-up log view',
    ],
    visualType: 'internal-crm',
    visualCaption:
      'Fictional internal CRM interface preview (all records shown are completely fictional).',
    learningOutcomes: [
      'Learned how disciplined, concise CRM notes keep an entire team aligned.',
      'Developed strict habits around data accuracy and respecting confidential business records.',
    ],
    honestyNote:
      'Previous workplace experience using an internal company CRM system (NOT HubSpot). No confidential employer or customer information is shown.',
  },
  {
    id: 'project-08-task-file-organisation',
    number: '08',
    title: 'Task & Digital File Organisation',
    category: 'Organisation & Operations',
    status: 'Previous Experience',
    shortSummary:
      'Trello task board tracking paired with logical cloud folder hierarchies and consistent file naming.',
    overview:
      'Demonstrates practical experience organising daily work activities in Trello and structuring digital folders in Google Drive so documents are easy to locate and maintain.',
    scenario:
      'Sample operational workspace combining a Trello task workflow with a clean digital folder hierarchy for small business administration.',
    objectives: [
      'Provide clear visibility over pending, active and completed administrative tasks.',
      'Eliminate misplaced files through predictable folder trees and naming conventions.',
      'Make recurring document retrieval effortless for team members.',
    ],
    tasksPerformed: [
      'Set up Trello boards with clear status lists (To Do, In Progress, Completed).',
      'Organised digital folders by department, year and document category in Google Drive.',
      'Applied consistent file naming standards (YYYY-MM-DD_Category_DocumentName).',
      'Tracked task due dates, checklists and status updates.',
    ],
    toolsUsed: ['Trello', 'Google Drive', 'Google Workspace'],
    skillsDemonstrated: [
      'Task tracking',
      'Digital folder organisation',
      'Document management',
      'Workflow structure',
    ],
    deliverables: [
      'Trello administrative task board layout',
      'Google Drive folder hierarchy blueprint',
      'File naming convention guide',
    ],
    visualType: 'trello-files',
    visualCaption: 'Sample Trello workflow board and structured digital folder preview.',
    learningOutcomes: [
      'Experienced how pairing a task board with clean Drive naming cuts daily search time.',
      'Built consistent habits for archiving completed work cleanly.',
    ],
    honestyNote:
      'Represents previous practical experience demonstrated through a sample board and folder structure.',
  },
  {
    id: 'project-09-ecommerce-website',
    number: '09',
    title: 'E-commerce Website Development',
    category: 'Web & E-commerce',
    status: 'Academic Project',
    featured: true,
    shortSummary:
      'Actual academic web development project built from scratch—demonstrating catalogue structure, search, shopping bag and checkout flows.',
    overview:
      'An actual online shopping web application I built from scratch as an academic software development project, offering a browsing and checkout experience inspired by platforms like SHEIN.',
    scenario:
      'School / academic software development project—presented honestly as academic technical work that directly strengthens my understanding of e-commerce administration.',
    objectives: [
      'Build a complete storefront browsing, search, bag and checkout user flow from scratch.',
      'Structure product catalogue items clearly with imagery, descriptions and pricing.',
      'Implement dynamic bag quantity updates, shipping cost and estimated tax calculations.',
    ],
    tasksPerformed: [
      'Developed the product catalogue interface displaying images, descriptions and prices.',
      'Implemented product search functionality for quick item discovery.',
      'Built add-to-bag, shopping bag review and cart quantity adjustment controls.',
      'Created the checkout workflow capturing customer shipping info, payment method display, order summary, shipping costs and estimated tax calculations.',
    ],
    toolsUsed: ['Web Development Technologies', 'E-commerce UI Workflows'],
    skillsDemonstrated: [
      'Website development fundamentals',
      'E-commerce workflows',
      'Product catalogue structure',
      'Digital platform navigation',
    ],
    deliverables: [
      'Live deployed academic e-commerce web application',
      'Full browse-to-checkout frontend flow',
      'Actual project screenshots (placeholders ready for supplied images)',
    ],
    visualType: 'ecommerce-live',
    visualCaption:
      'Academic e-commerce platform summary + slots for your actual website screenshots.',
    evidencePlaceholders: [
      {
        id: 'p09-storefront',
        label: 'Evidence Slot 1: Product Catalogue View',
        caption: 'E-commerce storefront catalogue view (public/evidence/project-09-storefront.jpg)',
        imagePath: '/evidence/project-09-storefront.jpg',
      },
      {
        id: 'p09-search',
        label: 'Evidence Slot 2: Product Search & Details',
        caption: 'Product search and item details view (public/evidence/project-09-product-search.jpg)',
        imagePath: '/evidence/project-09-product-search.jpg',
      },
      {
        id: 'p09-checkout',
        label: 'Evidence Slot 3: Shopping Bag & Checkout Summary',
        caption: 'Shopping bag and checkout summary view (public/evidence/project-09-checkout.jpg)',
        imagePath: '/evidence/project-09-checkout.jpg',
      },
    ],
    liveUrl: 'https://commerce-coral-zeta-73.vercel.app/',
    liveLinkLabel: 'View Live Project',
    learningOutcomes: [
      'Gained deep practical familiarity with how online catalogues, SKUs, pricing, shipping and tax summaries fit together.',
      'Transferable VA value: helps me support e-commerce store owners with product listings, order workflow understanding and store administration.',
    ],
    honestyNote:
      'Academic software development project—NOT a paid client project or e-commerce administration job. Payment method display is part of the academic checkout interface; no real payment processing is claimed.',
  },
  {
    id: 'project-10-social-media-support',
    number: '10',
    title: 'Social Media Administrative Support',
    category: 'Organisation & Operations',
    status: 'Planned Project / In Development',
    shortSummary:
      'Planned 7-day content calendar, sample Canva graphics and post scheduling workflow for a fictional small business.',
    overview:
      'An in-development practice project focused on the administrative side of social media—organising content calendars, preparing simple Canva assets and planning consistent posting schedules.',
    scenario:
      'Fictional small lifestyle/wellness brand requiring a structured one-week content plan and organised post assets.',
    objectives: [
      'Prepare a clear 7-day social media content calendar with topics, captions and formats.',
      'Create clean, on-brand sample graphics using Canva.',
      'Organise post assets and scheduling notes in an easy-to-review workflow.',
    ],
    tasksPerformed: [
      'Drafting a 7-day content calendar template covering dates, platforms, themes and captions.',
      'Planning clean sample Canva post layouts aligned with calm brand aesthetics.',
      'Structuring a content approval and scheduling checklist.',
    ],
    toolsUsed: ['Canva', 'Google Sheets', 'Trello'],
    skillsDemonstrated: [
      'Content calendar preparation',
      'Basic Canva graphics',
      'Post organisation',
      'Scheduling assistance',
    ],
    deliverables: [
      'Planned: 7-day social media content calendar',
      'Planned: Sample Canva post graphics',
      'Planned: Social administration workflow sheet',
    ],
    visualType: 'social-calendar',
    visualCaption: 'Planned 7-day content calendar structure (in development).',
    learningOutcomes: [
      'Practising how to batch captions, visual briefs and posting times ahead of schedule.',
      'Developing consistency in simple visual templates using Canva.',
    ],
    honestyNote:
      'Planned sample project – currently in development for a fictional small business.',
  },
  {
    id: 'project-11-expense-tracking',
    number: '11',
    title: 'Business Expense Tracking',
    category: 'Data & Research',
    status: 'Planned Project / In Development',
    shortSummary:
      'Planned small business expense tracking spreadsheet featuring categories, formulas and a monthly summary.',
    overview:
      'An in-development spreadsheet practice project demonstrating how routine business expenses can be logged cleanly with automated category totals and a monthly overview.',
    scenario:
      'Fictional small business tracking monthly software subscriptions, office supplies, travel and contractor expenses.',
    objectives: [
      'Log fictional expense entries clearly with dates, vendors, categories and amounts.',
      'Apply reliable spreadsheet formulas (SUM, SUMIF) for automated totals.',
      'Present an easy-to-read monthly expense summary block.',
    ],
    tasksPerformed: [
      'Designing the expense register columns, category list and date format.',
      'Setting up SUM and SUMIF formula logic for category subtotals.',
      'Building a monthly summary card layout for quick financial visibility.',
    ],
    toolsUsed: ['Google Sheets', 'Microsoft Excel'],
    skillsDemonstrated: [
      'Spreadsheet organisation',
      'Formula setup',
      'Record keeping',
      'Data accuracy',
    ],
    deliverables: [
      'Planned: Business expense tracker spreadsheet',
      'Planned: Automated category & monthly summary formulas',
    ],
    visualType: 'expense-sheet',
    visualCaption: 'Planned business expense tracker layout with formula logic (in development).',
    learningOutcomes: [
      'Strengthening practical confidence with SUMIF, data validation and clean tabular reporting.',
    ],
    honestyNote:
      'Planned sample project – currently in development using fictional expense figures.',
  },
  {
    id: 'project-12-va-simulation',
    number: '12',
    title: 'Complete General Virtual Assistant Simulation',
    category: 'Organisation & Operations',
    status: 'Planned Project / In Development',
    shortSummary:
      'Planned one-week end-to-end General VA simulation uniting email, scheduling, research, data entry, customer support and file management.',
    overview:
      'A comprehensive capstone practice simulation designed to show how all core General Virtual Assistant skills fit together across a realistic five-day operational week for a fictional small business.',
    scenario:
      'Fictional small service business needing daily VA support across inbox triage, client bookings, enquiry replies, vendor research, spreadsheet updates and cloud file organisation.',
    objectives: [
      'Coordinate multiple daily administrative responsibilities without dropping details.',
      'Demonstrate smooth transitions across email, calendar, spreadsheets, research and files.',
      'Deliver a cohesive end-of-week operational summary for the fictional business owner.',
    ],
    tasksPerformed: [
      'Mapping out Day 1–Day 5 simulation tasks across inbox, calendar, data and customer enquiries.',
      'Connecting Trello task tracking with Google Drive deliverables and spreadsheet logs.',
      'Preparing an end-of-week handover summary structure.',
    ],
    toolsUsed: [
      'Gmail',
      'Google Sheets',
      'Google Drive',
      'Calendly',
      'Trello',
      'Google Docs',
    ],
    skillsDemonstrated: [
      'Multi-task coordination',
      'Email & customer support',
      'Data entry & research',
      'Scheduling & file management',
    ],
    deliverables: [
      'Planned: 5-day VA simulation log & deliverables pack',
      'Planned: End-of-week operations summary report',
    ],
    visualType: 'va-week-sim',
    visualCaption: 'Planned 1-week General VA simulation workflow (in development).',
    learningOutcomes: [
      'Practising daily prioritisation across competing administrative tasks.',
      'Building confidence delivering an organised weekly wrap-up report.',
    ],
    honestyNote:
      'Planned sample project – currently in development. Will remain marked in development until the full 1-week simulation exercise is completed.',
  },
];
