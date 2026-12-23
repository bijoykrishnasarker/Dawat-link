/** The events a host can choose on Cards, in the owner's order. */
export const EVENTS = [
  { id: 'holud', en: 'Gaye Holud', bn: 'গায়ে হলুদ', category: 'holud', ceremony: 'holud', couple: true, greeting: 'গায়ে হলুদ' },
  { id: 'nikah', en: 'Akd / Nikah', bn: 'আকদ / নিকাহ', category: 'wedding', ceremony: 'nikah', couple: true, greeting: 'শুভ নিকাহ' },
  { id: 'reception', en: 'Biye reception', bn: 'বিয়ের রিসেপশন', category: 'wedding', ceremony: 'walima', couple: true, greeting: 'শুভ বিবাহ' },
  { id: 'walima', en: 'Walima', bn: 'ওয়ালিমা', category: 'wedding', ceremony: 'walima', couple: true, greeting: 'ওয়ালিমা' },
  { id: 'engagement', en: 'Engagement', bn: 'বাগদান', category: 'engagement', ceremony: 'engagement', couple: true, greeting: 'শুভ বাগদান' },
  { id: 'aqiqah', en: 'Aqiqah', bn: 'আকিকা', category: 'aqeeqah', ceremony: 'aqeeqah', couple: false, greeting: 'আকিকা' },
  { id: 'birthday', en: 'Birthday', bn: 'জন্মদিন', category: 'birthday', ceremony: 'birthday', couple: false, greeting: 'শুভ জন্মদিন' },
  { id: 'milad', en: 'Milad mahfil', bn: 'মিলাদ মাহফিল', category: 'milad', ceremony: 'milad', couple: false, greeting: 'মিলাদ মাহফিল' },
  { id: 'anniversary', en: 'Anniversary', bn: 'বিবাহ বার্ষিকী', category: 'anniversary', ceremony: 'anniversary', couple: true, greeting: 'বিবাহ বার্ষিকী' },
  { id: 'ashirbad', en: 'Ashirbad', bn: 'আশীর্বাদ', category: 'ashirbad', ceremony: 'ashirbad', couple: true, greeting: 'শুভ আশীর্বাদ' },
  { id: 'biye', en: 'Biye', bn: 'বিয়ে', category: 'wedding', ceremony: 'nikah', couple: true, greeting: 'শুভ বিবাহ' },
  { id: 'boubhat', en: 'Bou Bhat', bn: 'বৌভাত', category: 'wedding', ceremony: 'walima', couple: true, greeting: 'বৌভাত' },
  { id: 'annaprashan', en: 'Annaprashan', bn: 'অন্নপ্রাশন', category: 'annaprashan', ceremony: 'annaprashan', couple: false, greeting: 'শুভ অন্নপ্রাশন' },
  { id: 'upanayan', en: 'Upanayan', bn: 'উপনয়ন', category: 'upanayan', ceremony: 'upanayan', couple: false, greeting: 'শুভ উপনয়ন' },
  { id: 'griha_pravesh', en: 'Griha Pravesh', bn: 'গৃহপ্রবেশ', category: 'griha_pravesh', ceremony: 'griha_pravesh', couple: false, greeting: 'শুভ গৃহপ্রবেশ' },
] as const;

export type EventId = (typeof EVENTS)[number]['id'];
export type EventKind = (typeof EVENTS)[number];

export function eventKind(id: EventId): EventKind {
  return EVENTS.find((event) => event.id === id) ?? EVENTS.find((event) => event.id === 'biye')!;
}

/** Names drawn on a card before the host types their own. */
export function sampleNames(id: EventId): string[] {
  if (eventKind(id).couple) return ['Nusrat', 'Fahim'];
  return [id === 'griha_pravesh' ? 'Rahman' : 'Ayaan'];
}
