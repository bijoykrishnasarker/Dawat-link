import type { FrameVariant } from '../components/DecorativeCardFrame';
import type { CardDesign } from '../shared/CardArt';
import type { EventId } from './eventKinds';

export interface PrintedCard {
  design: CardDesign;
  title: string;
  tier: 'Free' | 'Basic';
  /** The first is used when the card is picked under "All events". */
  events: EventId[];
  /** Guest page style used until the invitation page draws these designs. */
  variant: FrameVariant;
}

export const PRINTED_CARDS: PrintedCard[] = [
  { design: 'jamdani', title: 'Jamdani Biye', tier: 'Free', events: ['biye', 'reception', 'walima', 'boubhat'], variant: 'crimson' },
  { design: 'holud', title: 'Genda Holud', tier: 'Free', events: ['holud'], variant: 'marigold' },
  { design: 'mughal', title: 'Mughal Nikah', tier: 'Basic', events: ['nikah'], variant: 'emerald' },
  { design: 'shapla', title: 'Shapla Bloom', tier: 'Free', events: ['reception', 'biye', 'walima', 'boubhat'], variant: 'blush' },
  { design: 'angti', title: 'Angti Engagement', tier: 'Free', events: ['engagement'], variant: 'crimson' },
  { design: 'noor', title: 'Noor Aqiqah', tier: 'Free', events: ['aqiqah'], variant: 'emerald' },
  { design: 'phool', title: 'Phool Birthday', tier: 'Free', events: ['birthday'], variant: 'blush' },
  { design: 'mahfil', title: 'Mahfil Green', tier: 'Free', events: ['milad'], variant: 'emerald' },
  { design: 'shonali', title: 'Shonali Bochor', tier: 'Free', events: ['anniversary'], variant: 'crimson' },
  { design: 'dhaan', title: 'Dhaan Ashirbad', tier: 'Free', events: ['ashirbad'], variant: 'marigold' },
  { design: 'payesh', title: 'Payesh Annaprashan', tier: 'Free', events: ['annaprashan'], variant: 'blush' },
  { design: 'poite', title: 'Poite Upanayan', tier: 'Free', events: ['upanayan'], variant: 'crimson' },
  { design: 'griha', title: 'Notun Ghor', tier: 'Free', events: ['griha_pravesh'], variant: 'emerald' },
];

export function cardsFor(event: EventId): PrintedCard[] {
  return PRINTED_CARDS.filter((card) => card.events.includes(event));
}

export type CardCategory = 'normal' | 'premium' | 'video';

export interface GuestTemplate {
  id: string;
  templateId: string;
  tier: 'Free' | 'Premium';
  category: CardCategory;
  events: EventId[];
  title: string;
  variant: FrameVariant;
}

const WEDDING_ALL: EventId[] = ['biye', 'nikah', 'reception', 'walima', 'boubhat', 'holud', 'engagement', 'anniversary'];
const NIKAH_RECEPTION: EventId[] = ['biye', 'nikah', 'reception', 'walima', 'boubhat', 'engagement', 'anniversary'];
const FESTIVE_FAMILY: EventId[] = ['biye', 'holud', 'reception', 'boubhat', 'ashirbad', 'annaprashan', 'upanayan', 'griha_pravesh', 'birthday'];
const CELEBRATION_ALL: EventId[] = ['biye', 'nikah', 'reception', 'walima', 'engagement', 'aqiqah', 'birthday', 'milad', 'anniversary', 'griha_pravesh'];

export const GUEST_TEMPLATES: GuestTemplate[] = [
  { id: 'shubhodristi-video', templateId: 'shubhodristi-video', tier: 'Free', category: 'video', events: [...FESTIVE_FAMILY, 'engagement', 'anniversary'], title: 'Shubhodristi Video (শুভদৃষ্টি)', variant: 'crimson' },
  { id: 'shornomohol-video', templateId: 'shornomohol-video', tier: 'Free', category: 'video', events: [...WEDDING_ALL, 'aqiqah', 'milad'], title: 'Shornomohol Video (স্বর্ণমহল)', variant: 'midnight' },
  { id: 'porinoy-video', templateId: 'porinoy-video', tier: 'Free', category: 'video', events: [...FESTIVE_FAMILY, 'engagement', 'anniversary'], title: 'Porinoy Video (পরিণয়)', variant: 'crimson' },
  { id: 'kollyani-video', templateId: 'kollyani-video', tier: 'Free', category: 'video', events: [...FESTIVE_FAMILY, 'engagement', 'anniversary'], title: 'Kollyani Video (কল্যাণী)', variant: 'crimson' },
  { id: 'mehfil-royal-video', templateId: 'mehfil-royal-video', tier: 'Free', category: 'video', events: [...WEDDING_ALL, 'aqiqah', 'milad', 'birthday'], title: 'Mehfil Royal Video', variant: 'crimson' },
  { id: 'pronoy-video', templateId: 'pronoy-video', tier: 'Free', category: 'video', events: [...NIKAH_RECEPTION, 'aqiqah', 'milad'], title: 'Pronoy Video Invite', variant: 'crimson' },
  { id: 'patromohol-video', templateId: 'patromohol-video', tier: 'Free', category: 'video', events: CELEBRATION_ALL, title: 'Patromohol Video Invite', variant: 'marigold' },
  { id: 'patralekha-video', templateId: 'patralekha-video', tier: 'Free', category: 'video', events: [...NIKAH_RECEPTION, 'milad'], title: 'Patralekha Video Invite', variant: 'crimson' },
  { id: 'mehrab-premium', templateId: 'mehrab-premium', tier: 'Premium', category: 'premium', events: [...WEDDING_ALL, 'aqiqah', 'milad'], title: 'Mehrab (মেহরাব)', variant: 'crimson' },
  { id: 'alta-premium', templateId: 'alta-premium', tier: 'Premium', category: 'premium', events: [...FESTIVE_FAMILY, 'engagement', 'anniversary'], title: 'Alta (আলতা)', variant: 'crimson' },
  { id: 'shilmohor-premium', templateId: 'shilmohor-premium', tier: 'Premium', category: 'premium', events: [...WEDDING_ALL, 'aqiqah', 'milad'], title: 'Shilmohor (সিলমোহর)', variant: 'crimson' },
  { id: 'shubho-bibaho-premium', templateId: 'shubho-bibaho-premium', tier: 'Premium', category: 'premium', events: [...FESTIVE_FAMILY, 'engagement', 'anniversary'], title: 'Shubho Bibaho (শুভ বিবাহ)', variant: 'crimson' },
  { id: 'mayurpankhi-premium', templateId: 'mayurpankhi-premium', tier: 'Premium', category: 'premium', events: [...WEDDING_ALL, 'aqiqah', 'milad'], title: 'Mayurpankhi (ময়ূরপঙ্খী)', variant: 'emerald' },
  { id: 'engineer-blueprint', templateId: 'engineer-blueprint', tier: 'Premium', category: 'premium', events: [...WEDDING_ALL, 'birthday', 'griha_pravesh'], title: 'Blueprint Bridge', variant: 'indigo' },
  { id: 'nakshi-kantha-quilt', templateId: 'nakshi-kantha-quilt', tier: 'Premium', category: 'premium', events: [...WEDDING_ALL, 'ashirbad', 'annaprashan'], title: 'Nakshi Kantha Quilt', variant: 'crimson' },
  { id: 'potchitro-scroll', templateId: 'potchitro-scroll', tier: 'Premium', category: 'premium', events: FESTIVE_FAMILY, title: 'Potchitro Folk Scroll', variant: 'crimson' },
  { id: 'curzon-hall-video', templateId: 'curzon-hall-video', tier: 'Free', category: 'video', events: [...WEDDING_ALL, 'ashirbad', 'birthday'], title: 'Curzon Hall Video Invite', variant: 'crimson' },
  { id: 'shahi-mahal-palace', templateId: 'shahi-mahal-palace', tier: 'Premium', category: 'premium', events: [...WEDDING_ALL, 'aqiqah', 'milad'], title: 'Shahi Mahal Palace', variant: 'crimson' },
  { id: 'jamdani-royal-scroll', templateId: 'jamdani-royal-scroll', tier: 'Premium', category: 'premium', events: [...WEDDING_ALL, 'ashirbad', 'annaprashan', 'upanayan'], title: 'Jamdani Royal Scroll', variant: 'crimson' },
  { id: 'mughal-jali-archway', templateId: 'mughal-jali-archway', tier: 'Premium', category: 'premium', events: [...NIKAH_RECEPTION, 'aqiqah', 'milad', 'griha_pravesh'], title: 'Mughal Jali Archway', variant: 'emerald' },
  { id: 'royal-crimson-palace', templateId: 'royal-crimson-palace', tier: 'Free', category: 'normal', events: [...WEDDING_ALL, 'ashirbad'], title: 'Royal Crimson Palace & Scratch Reveal', variant: 'crimson' },
  { id: 'crimson-tulip-olive', templateId: 'crimson-tulip-olive', tier: 'Free', category: 'normal', events: [...NIKAH_RECEPTION, 'birthday', 'griha_pravesh'], title: 'Crimson Tulip & Olive Envelope', variant: 'botanical' },
  { id: 'crimson-satin-curtain', templateId: 'crimson-satin-curtain', tier: 'Free', category: 'normal', events: NIKAH_RECEPTION, title: 'Crimson Satin Curtain & Ivory Arch', variant: 'crimson' },
  { id: 'paper-cut-gazebo', templateId: 'paper-cut-gazebo', tier: 'Free', category: 'normal', events: [...NIKAH_RECEPTION, 'birthday', 'annaprashan', 'griha_pravesh'], title: 'Paper-Cut Gazebo & Slate Bows', variant: 'powder' },
  { id: 'bangla-illustrated', templateId: 'bangla-illustrated', tier: 'Premium', category: 'premium', events: FESTIVE_FAMILY, title: 'Bangla Illustrated & Wax Seal', variant: 'crimson' },
  { id: 'rose-gold-mughal', templateId: 'rose-gold', tier: 'Free', category: 'normal', events: [...NIKAH_RECEPTION, 'aqiqah', 'milad'], title: 'Rose Gold Mughal Tassel', variant: 'blush' },
  { id: 'ever-after-burgundy', templateId: 'ever-after', tier: 'Free', category: 'normal', events: NIKAH_RECEPTION, title: 'Ever After Burgundy & Gold', variant: 'crimson' },
  { id: 'pearl-arch-linen', templateId: 'pearl-arch', tier: 'Free', category: 'normal', events: CELEBRATION_ALL, title: 'Pearl Arch & Floral Linen', variant: 'crimson' },
  { id: 'botanical-curtain-olive', templateId: 'botanical-curtain', tier: 'Free', category: 'normal', events: [...CELEBRATION_ALL, 'holud', 'ashirbad', 'upanayan'], title: 'Botanical Curtain & Olive Seal', variant: 'botanical' },
  { id: 'royal-lotus-nikkah', templateId: 'royal-lotus', tier: 'Free', category: 'video', events: [...WEDDING_ALL, 'ashirbad', 'annaprashan', 'upanayan'], title: 'Royal Lotus Biye (বিয়ে)', variant: 'blush' },
  { id: 'lavender-cloud', templateId: 'lavender-cloud', tier: 'Free', category: 'normal', events: [...CELEBRATION_ALL, 'annaprashan'], title: 'Lavender Cloud & Wax Seal', variant: 'indigo' },
];
