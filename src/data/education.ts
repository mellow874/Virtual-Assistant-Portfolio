export type EducationKind =
  | 'Education'
  | 'Certificate'
  | 'Short Course'
  | 'Training Programme'
  | 'Professional Development';

export interface EducationEntry {
  id: string;
  kind: EducationKind;
  title: string;
  institution: string;
  period: string;
  status: 'Placeholder – Ready to Update' | 'In Progress';
  description: string;
}

/**
 * Placeholder entries only — no qualifications or certificates have been invented.
 * Replace or remove entries here as you add your verified education and training details.
 */
export const initialEducationEntries: EducationEntry[] = [
  {
    id: 'edu-1',
    kind: 'Education',
    title: 'Software Development Studies / Academic Foundation (Update Title)',
    institution: 'Add Institution Name',
    period: 'Add Dates',
    status: 'Placeholder – Ready to Update',
    description:
      'Placeholder for your formal education details, including your academic software development studies referenced in the E-commerce Website project.',
  },
  {
    id: 'edu-2',
    kind: 'Certificate',
    title: 'Virtual Assistant / Administrative Certificate (Placeholder)',
    institution: 'Add Provider or Issuing Organisation',
    period: 'Add Completion Date',
    status: 'Placeholder – Ready to Update',
    description:
      'Add verified certificates here once completed. Nothing is claimed until you supply the exact credential details.',
  },
  {
    id: 'edu-3',
    kind: 'Short Course',
    title: 'Short Courses & Software Training (Placeholder)',
    institution: 'Add Learning Platform',
    period: 'Ongoing',
    status: 'Placeholder – Ready to Update',
    description:
      'Space for completed spreadsheet, CRM, customer support or digital productivity short courses.',
  },
  {
    id: 'edu-4',
    kind: 'Professional Development',
    title: 'Self-Directed VA Practice & Portfolio Development',
    institution: 'Independent Practice Projects',
    period: 'Ongoing',
    status: 'In Progress',
    description:
      'Actively completing simulated customer support, social media calendar, expense tracking and full-week General VA case studies.',
  },
];
