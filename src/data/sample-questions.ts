/**
 * Three questions from the app's NEW QB bank (~/sandipani/src/data/bank:
 * lt-c07-0041, ais-c01-0065 and lt-c11-0034), CA Foundation, live in the app
 * since update 1 (2026-11-17). As in the app, the correct option is stored
 * first and the order is mixed when shown; every option has its own note.
 */
export type SampleQuestion = {
  id: string;
  topic: string;
  paper: string;
  stem: string;
  /** The correct option first. */
  options: [string, string, string, string];
  /** Why each option is right or wrong, in the same order as `options`. */
  notes: [string, string, string, string];
  /** The answer's explanation, under "Why". */
  explanation: string;
  /** The worked steps of a calculation. */
  working?: string;
  /** The rule to remember. */
  keyPoint?: string;
  /** The order to show the options in (indexes into `options`). */
  order: [number, number, number, number];
  /** The app's difficulty (1 easy, 2 medium, 3 hard), which sets the Elo change. */
  difficulty: 1 | 2 | 3;
  /** The question's own time in seconds; Beat the Clock gives the longer of this and 30. */
  parSeconds: number;
};

export const SAMPLE_QUESTIONS: SampleQuestion[] = [
  {
    id: 'lt-c07-0041',
    topic: 'Sources and Types of Tax Law',
    paper: 'CA Foundation · Law and Taxation',
    stem: 'A shop collects VAT from a customer who buys a laptop and pays it to the Inland Revenue Department. Who is the de facto taxpayer?',
    options: ['The customer', 'The Inland Revenue Department', 'The shop', 'The manufacturer of the laptop'],
    notes: [
      'The customer bears the burden through the price.',
      'The IRD receives the tax.',
      'The shop is the de jure taxpayer.',
      'The burden passes to the final consumer.',
    ],
    explanation: 'The customer bears the burden through the price.',
    keyPoint: 'VAT: business is de jure; the consumer is de facto.',
    order: [2, 1, 0, 3],
    difficulty: 1,
    parSeconds: 75,
  },
  {
    id: 'ais-c01-0065',
    topic: 'The Concept of Assurance',
    paper: 'CA Foundation · Assurance and Information Systems',
    stem: 'Which Nepal Standard on Auditing sets out the overall objectives of the independent auditor?',
    options: ['NSA 200', 'NSA 320', 'NSA 300', 'NSA 240'],
    notes: [
      'NSA 200 covers the overall objectives of the independent auditor and the conduct of an audit.',
      'NSA 320 deals with materiality in planning and performing an audit.',
      'NSA 300 deals with planning an audit.',
      'NSA 240 deals with the auditor’s responsibilities relating to fraud.',
    ],
    explanation: 'NSA 200 covers the overall objectives of the independent auditor and the conduct of an audit.',
    order: [1, 0, 3, 2],
    difficulty: 1,
    parSeconds: 45,
  },
  {
    id: 'lt-c11-0034',
    topic: 'Basis of Taxation and Exemptions',
    paper: 'CA Foundation · Law and Taxation',
    stem: 'A non-resident trader at a Nepal fair spends Rs 6,00,000 on goods and Rs 60,000 on stall rent, but sells only Rs 5,20,000 worth. What is the result with a Nepal source?',
    options: ['A loss of Rs 1,40,000', 'Nil, as losses cannot have a source', 'An income of Rs 5,20,000', 'A loss of Rs 80,000'],
    notes: [
      'Deductions exceed inclusions.',
      'Section 67(2) gives losses a source.',
      'Deductions must be considered.',
      'Stall rent is also deducted.',
    ],
    explanation: 'Deductions exceed inclusions.',
    working: '6,00,000 + 60,000 − 5,20,000 = Rs 1,40,000 loss.',
    keyPoint: 's67(2): loss has a Nepal source to the extent Nepal-source deductions exceed Nepal-source inclusions.',
    order: [3, 2, 1, 0],
    difficulty: 2,
    parSeconds: 75,
  },
];
