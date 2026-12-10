import './alias.mjs';
import { writeFileSync } from 'node:fs';
const { NQB_FLASHCARDS } = await import('@/data/bank/flashcards');
const { TOPICS } = await import('@/data/topics');
const name = Object.fromEntries(TOPICS.map((t) => [t.id, t.name]));
const ids = ['ais-c01-0002', 'ais-c03-0140', 'lt-c03-0142', 'ais-c04-0023', 'lt-c03-0160', 'ais-c01-0060', 'lt-c03-0066', 'ais-c02-0075'];
const by = Object.fromEntries(NQB_FLASHCARDS.map((c) => [c.id, c]));
const cards = ids.map((id) => { const c = by[id]; return { id, topic: name[c.topicId], paper: c.topicId.startsWith('fnd-ais') ? 'Assurance and Information Systems' : 'Law and Taxation', front: c.front, back: c.back, ref: c.ref }; });
const src = `/**
 * Eight flash cards from the app's NEW QB deck (~/sandipani/src/data/bank/flashcards.ts),
 * CA Foundation, copied word for word on ${new Date().toISOString().slice(0, 10)} by scripts/screens/cards-from-app.mjs.
 * Like the sample questions, they are drafts awaiting a CA's review in the app.
 */
export type SampleCard = { id: string; topic: string; paper: string; front: string; back: string; ref: string };

export const SAMPLE_CARDS: SampleCard[] = ${JSON.stringify(cards, null, 2)};
`;
writeFileSync('/Users/mac/sandipani-web/src/data/flashcards.ts', src);
console.log(cards.map((c) => c.id + ' ' + c.front).join('\n'));
