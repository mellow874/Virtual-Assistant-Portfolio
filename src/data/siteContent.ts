export interface WhyWorkItem {
  title: string;
  description: string;
  icon: 'ShieldCheck' | 'FolderKanban' | 'Sparkles' | 'Code2';
}

export const siteContent = {
  brand: {
    name: 'Felicity Mncube',
    monogram: 'FM',
    roleTitle: 'General Virtual Assistant',
    positioning:
      'General Virtual Assistant | Administrative Support | Customer Support | Data Entry | Digital Organisation',
    brandStatement:
      'Helping businesses stay organised, manage everyday tasks and provide better customer experiences through reliable virtual assistance.',
  },
  hero: {
    headline: 'Helping You Stay Organised, Productive and Focused.',
    intro:
      "Hello! I'm a General Virtual Assistant with practical experience in administrative support, data management, document preparation, research, scheduling and digital tools. I enjoy helping businesses stay organised, manage everyday operations and create smoother workflows.",
    primaryCta: 'View My Work',
    secondaryCta: 'Contact Me',
    availabilityNote: 'Open to entry-level & remote VA, administrative, data entry and customer support roles.',
  },
  whyWorkWithMe: [
    {
      title: 'Reliable & Detail-Oriented',
      description:
        'Consistent follow-through on everyday administrative work—checking records, formatting correspondence and keeping schedules accurate.',
      icon: 'ShieldCheck',
    },
    {
      title: 'Structured Digital Organisation',
      description:
        'Clean folder structures, labelled inboxes, well-sorted spreadsheets and clear task boards so information is always easy to find.',
      icon: 'FolderKanban',
    },
    {
      title: 'Adaptable & Eager to Grow',
      description:
        'Comfortable stepping into new business routines, following standard operating procedures and learning new workflows steadily.',
      icon: 'Sparkles',
    },
    {
      title: 'Tech-Confident Foundation',
      description:
        'A software development background brings calm troubleshooting, quick platform navigation and logical thinking to daily operations.',
      icon: 'Code2',
    },
  ] satisfies WhyWorkItem[],
  about: {
    eyebrow: 'About Me',
    title: 'Organised administrative support backed by digital fluency.',
    lead:
      'I am a General Virtual Assistant focused on helping small businesses, entrepreneurs, startups and growing teams keep their day-to-day operations running smoothly.',
    paragraphs: [
      'My interest in administration and digital operations comes from enjoying structure—turning scattered information, busy inboxes and recurring tasks into clear, dependable systems.',
      'Through practical administrative experience and workplace exposure, I have worked on document preparation, business correspondence, spreadsheet record-keeping, internet research, appointment scheduling, digital file organisation and maintaining customer records in an internal company CRM system.',
      'What sets my background apart is my foundation in software development. While my career focus is firmly on General Virtual Assistance—not software engineering—building web projects has given me strong digital confidence, logical problem-solving skills, attention to detail and ease with learning online platforms, e-commerce workflows and web tools.',
      'I am committed to being transparent about my current experience level while continuously building new practical skills in customer support, social media administration and small business operations.',
    ],
    highlights: [
      { label: 'Primary Focus', value: 'General Virtual Assistance & Admin Support' },
      { label: 'Core Strengths', value: 'Organisation, Documentation, Data & Scheduling' },
      { label: 'Differentiator', value: 'Software Development & Digital Platform Fluency' },
      { label: 'Work Style', value: 'Calm, Thorough, Honest & Ready to Learn' },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's Support Your Daily Operations",
    subtitle:
      'If you are looking for a dependable entry-level General Virtual Assistant to assist with administration, data management, inbox organisation or customer support, I would welcome a conversation.',
    availabilityStatement:
      'Currently available for entry-level General Virtual Assistant, Remote Administrative Assistant, Data Entry, Customer Support Assistant and E-commerce Administrative Support opportunities.',
    // Replace these placeholder details with your actual contact links before publishing.
    emailPlaceholder: 'felicitymncube19@gmail.com',
    emailIsPlaceholder: false,
    linkedinUrl: 'https://www.linkedin.com/in/felicity-mncube-65b796322/',
    linkedinLabel: 'Felicity Mncube | LinkedIn',
    locationNote: 'Remote / Available Online',
    responseTimeNote: 'Typically responds within 1 business day',
  },
};
