/**
 * Eight flash cards from the app's NEW QB deck (~/sandipani/src/data/bank/flashcards.ts),
 * CA Foundation, copied word for word on 2026-11-21 by scripts/screens/cards-from-app.mjs.
 * Like the sample questions, they are drafts awaiting a CA's review in the app.
 */
export type SampleCard = { id: string; topic: string; paper: string; front: string; back: string; ref: string };

export const SAMPLE_CARDS: SampleCard[] = [
  {
    "id": "ais-c01-0002",
    "topic": "The Concept of Assurance",
    "paper": "Assurance and Information Systems",
    "front": "Name the three parties to an assurance engagement.",
    "back": "The three parties are the practitioner (the accountant), the intended users, and the responsible party (who prepared the subject matter).",
    "ref": "Textbook Ch1 §1.1 (pp. 2-4)"
  },
  {
    "id": "ais-c03-0140",
    "topic": "Assurance Engagements",
    "paper": "Assurance and Information Systems",
    "front": "State the audit risk model.",
    "back": "AR = IR × CR × DR, with risks expressed as proportions (10% = 0.10).",
    "ref": "Textbook Ch3 §4.1 (pp. 50-52)"
  },
  {
    "id": "lt-c03-0142",
    "topic": "Contracts under the National Civil Code",
    "paper": "Law and Taxation",
    "front": "Distinguish conditions from warranties.",
    "back": "Condition: essential; breach → repudiate + damages. Warranty: collateral; breach → damages only.",
    "ref": "Textbook Ch3 §4.5 (pp. 121-126)"
  },
  {
    "id": "ais-c04-0023",
    "topic": "Professional Ethics",
    "paper": "Assurance and Information Systems",
    "front": "List the five fundamental principles.",
    "back": "Five fundamental principles: integrity; objectivity; professional competence and due care; confidentiality; professional behaviour.",
    "ref": "Textbook Ch4 §2.1 (pp. 69-70)"
  },
  {
    "id": "lt-c03-0160",
    "topic": "Contracts under the National Civil Code",
    "paper": "Law and Taxation",
    "front": "Who are the parties to a contract of guarantee?",
    "back": "Guarantee parties: principal debtor, surety (guarantor), creditor.",
    "ref": "Textbook Ch3 §5.1 (pp. 132-133)"
  },
  {
    "id": "ais-c01-0060",
    "topic": "The Concept of Assurance",
    "paper": "Assurance and Information Systems",
    "front": "List the five stages of an audit in order.",
    "back": "Five stages: obtaining the engagement → planning → performing procedures → review and completion → reporting.",
    "ref": "Textbook Ch1 §3.4 (p. 9)"
  },
  {
    "id": "lt-c03-0066",
    "topic": "Contracts under the National Civil Code",
    "paper": "Law and Taxation",
    "front": "Explain the factors that affect free consent and their effect.",
    "back": "Coercion, undue influence, fraud, misrepresentation → voidable. Mistake → void.",
    "ref": "Textbook Ch3 §2.9 (pp. 74-89)"
  },
  {
    "id": "ais-c02-0075",
    "topic": "The Regulatory Environment",
    "paper": "Assurance and Information Systems",
    "front": "Which Act governs company audits in Nepal?",
    "back": "Company audits: Companies Act 2063. Other entities: the Act under which they are registered (e.g. Cooperatives Act 2074). Public sector: Audit Act 2075.",
    "ref": "Textbook Ch2 §4.1 (pp. 27-28)"
  }
];
