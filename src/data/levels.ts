/**
 * ICAN's six levels and their papers, as the app has them
 * (~/sandipani/src/data/curriculum.ts). The site lists every level and paper
 * without a ready/coming-soon status: the owner's decision on 2026-11-17, as
 * all six levels will have their questions by launch. Before the site goes
 * live, `npm run levels` must show every paper ready.
 */
export type LevelPaper = { number: number; name: string };
export type Level = {
  id: string;
  name: string;
  group: 'CA' | 'CAP';
  /** 1–3: how far along the course it is, drawn as stage bars like the app. */
  stage: 1 | 2 | 3;
  description: string;
  papers: LevelPaper[];
};

const p = (number: number, name: string): LevelPaper => ({ number, name });

export const LEVELS: Level[] = [
  {
    id: 'foundation',
    name: 'CA Foundation',
    group: 'CA',
    stage: 1,
    description: 'Accounting, assurance and information systems, business and finance, and law and taxation.',
    papers: [p(1, 'Accounting'), p(2, 'Assurance and Information Systems'), p(3, 'Business and Finance'), p(4, 'Law and Taxation')],
  },
  {
    id: 'application',
    name: 'CA Application',
    group: 'CA',
    stage: 2,
    description: 'Financial reporting, audit, applied law, management accounting and finance, strategy and tax.',
    papers: [
      p(1, 'Financial Accounting and Reporting'),
      p(2, 'Audit and Assurance'),
      p(3, 'Applied Law'),
      p(4, 'Management Accounting and Financial Management'),
      p(5, 'Business Strategy'),
      p(6, 'Applied Taxation'),
    ],
  },
  {
    id: 'advisory',
    name: 'CA Advisory',
    group: 'CA',
    stage: 3,
    description: 'Advanced reporting, business and financial management, assurance, law, management accounting and tax.',
    papers: [
      p(1, 'Advanced Financial Reporting'),
      p(2, 'Advanced Business and Financial Management'),
      p(3, 'Advanced Assurance'),
      p(4, 'Advanced Law'),
      p(5, 'Advanced Management Accounting'),
      p(6, 'Advanced Taxation'),
    ],
  },
  {
    id: 'old-cap1',
    name: 'CAP I',
    group: 'CAP',
    stage: 1,
    description: 'Fundamentals of accounting, mercantile law and economics, and management with maths and statistics.',
    papers: [
      p(1, 'Fundamentals of Accounting'),
      p(2, 'Mercantile Laws and Fundamentals of Economics'),
      p(3, 'Fundamentals of Management and Commercial Mathematics and Statistics'),
    ],
  },
  {
    id: 'old-cap2',
    name: 'CAP II',
    group: 'CAP',
    stage: 2,
    description: 'Advanced accounting, audit, corporate law, financial management, costing, communication and marketing, and tax.',
    papers: [
      p(1, 'Advanced Accounting'),
      p(2, 'Audit and Assurance'),
      p(3, 'Corporate and Other Laws'),
      p(4, 'Financial Management'),
      p(5, 'Cost and Management Accounting'),
      p(6, 'Business Communication and Marketing'),
      p(7, 'Income Tax and VAT'),
    ],
  },
  {
    id: 'old-cap3',
    name: 'CAP III',
    group: 'CAP',
    stage: 3,
    description: 'Advanced reporting, financial management, auditing, corporate law, information systems, tax, costing and strategy.',
    papers: [
      p(1, 'Advanced Financial Reporting'),
      p(2, 'Advanced Financial Management'),
      p(3, 'Advanced Auditing'),
      p(4, 'Corporate Laws'),
      p(5, 'Management Information and Control System'),
      p(6, 'Advanced Taxation'),
      p(7, 'Advanced Cost and Management Accounting'),
      p(8, 'Strategic Management and Decision Making Analysis'),
    ],
  },
];
