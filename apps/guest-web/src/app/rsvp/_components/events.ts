/** Sample data: nothing stores families or replies yet. */
export const EVENTS = [
  { name: 'Gaye Holud', bangla: 'গায়ে হলুদ', day: '14', when: 'Thu, 5:00 pm · Rose Garden', tone: 'gold', seats: 5, people: 4, isComing: true },
  { name: 'Akd', bangla: 'আকদ', day: '15', when: 'Fri, 7:30 pm · Rose Garden', tone: 'maroon', seats: 5, people: 5, isComing: true },
  { name: 'Walima', bangla: 'ওয়ালিমা', day: '16', when: 'Sat, 8:00 pm · Rose Garden', tone: 'blue', seats: 3, people: 0, isComing: false },
] as const;

export type SampleEvent = (typeof EVENTS)[number];
