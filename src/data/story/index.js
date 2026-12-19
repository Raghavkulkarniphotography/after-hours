import ch1 from './chapter1.js';

// To add a chapter: create chapterN.js (copy chapter1.js as a template), import it here,
// and change `available` to true. Nothing else in the game code needs to change.
export const CHAPTERS = [
  { id: 'ch1', number: 1, title: 'The Interview', available: true, data: ch1,
    synopsis: 'A final candidate walks into your cabin. Your secretary of three years is watching. Everything you ask, and everything you promise, will be remembered.' },
  { id: 'ch2', number: 2, title: 'First Day', available: false,
    synopsis: 'Introduce the new secretary to the floor, split the workload, and watch two very different working styles meet.' },
  { id: 'ch3', number: 3, title: 'Office Dynamics', available: false,
    synopsis: 'Meetings, disagreements and small private moments. Jealousy, trust and competition start to show.' },
  { id: 'ch4', number: 4, title: 'After Hours', available: false,
    synopsis: 'Quiet evenings on the fourteenth floor. Optional, consensual moments away from the job.' },
  { id: 'ch5', number: 5, title: 'The Complication', available: false,
    synopsis: 'Past choices come due. Several endings depend on who you were to each of them.' },
];

export const getChapter = (id) => CHAPTERS.find((c) => c.id === id);
export const nextChapterId = (id) => {
  const i = CHAPTERS.findIndex((c) => c.id === id);
  return CHAPTERS[i + 1]?.id || null;
};
