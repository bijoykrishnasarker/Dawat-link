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
  title: string;
  variant: FrameVariant;
}

export const GUEST_TEMPLATES: GuestTemplate[] = [
  { id: 'pronoy-video', templateId: 'pronoy-video', tier: 'Free', category: 'video', title: 'Pronoy Video Invite', variant: 'crimson' },
  { id: 'patromohol-video', templateId: 'patromohol-video', tier: 'Free', category: 'video', title: 'Patromohol Video Invite', variant: 'marigold' },
  { id: 'patralekha-video', templateId: 'patralekha-video', tier: 'Free', category: 'video', title: 'Patralekha Video Invite', variant: 'crimson' },
  { id: 'engineer-blueprint', templateId: 'engineer-blueprint', tier: 'Free', category: 'normal', title: 'Blueprint Bridge', variant: 'indigo' },
  { id: 'nakshi-kantha-quilt', templateId: 'nakshi-kantha-quilt', tier: 'Free', category: 'normal', title: 'Nakshi Kantha Quilt', variant: 'crimson' },
  { id: 'potchitro-scroll', templateId: 'potchitro-scroll', tier: 'Free', category: 'normal', title: 'Potchitro Folk Scroll', variant: 'crimson' },
  { id: 'curzon-hall-video', templateId: 'curzon-hall-video', tier: 'Free', category: 'video', title: 'Curzon Hall Video Invite', variant: 'crimson' },
  { id: 'shahi-mahal-palace', templateId: 'shahi-mahal-palace', tier: 'Free', category: 'normal', title: 'Shahi Mahal Palace', variant: 'crimson' },
  { id: 'jamdani-royal-scroll', templateId: 'jamdani-royal-scroll', tier: 'Free', category: 'normal', title: 'Jamdani Royal Scroll', variant: 'crimson' },
  { id: 'mughal-jali-archway', templateId: 'mughal-jali-archway', tier: 'Free', category: 'normal', title: 'Mughal Jali Archway', variant: 'emerald' },
  { id: 'royal-crimson-palace', templateId: 'royal-crimson-palace', tier: 'Premium', category: 'premium', title: 'Royal Crimson Palace & Scratch Reveal', variant: 'crimson' },
  { id: 'crimson-tulip-olive', templateId: 'crimson-tulip-olive', tier: 'Premium', category: 'premium', title: 'Crimson Tulip & Olive Envelope', variant: 'botanical' },
  { id: 'crimson-satin-curtain', templateId: 'crimson-satin-curtain', tier: 'Premium', category: 'premium', title: 'Crimson Satin Curtain & Ivory Arch', variant: 'crimson' },
  { id: 'paper-cut-gazebo', templateId: 'paper-cut-gazebo', tier: 'Premium', category: 'premium', title: 'Paper-Cut Gazebo & Slate Bows', variant: 'powder' },
  { id: 'bangla-illustrated', templateId: 'bangla-illustrated', tier: 'Free', category: 'normal', title: 'Bangla Illustrated & Wax Seal', variant: 'crimson' },
  { id: 'rose-gold-mughal', templateId: 'rose-gold', tier: 'Premium', category: 'premium', title: 'Rose Gold Mughal Tassel', variant: 'blush' },
  { id: 'ever-after-burgundy', templateId: 'ever-after', tier: 'Premium', category: 'premium', title: 'Ever After Burgundy & Gold', variant: 'crimson' },
  { id: 'pearl-arch-linen', templateId: 'pearl-arch', tier: 'Premium', category: 'premium', title: 'Pearl Arch & Floral Linen', variant: 'crimson' },
  { id: 'botanical-curtain-olive', templateId: 'botanical-curtain', tier: 'Premium', category: 'premium', title: 'Botanical Curtain & Olive Seal', variant: 'botanical' },
  { id: 'royal-lotus-nikkah', templateId: 'royal-lotus', tier: 'Premium', category: 'premium', title: 'Royal Lotus Biye (বিয়ে)', variant: 'blush' },
  { id: 'lavender-cloud', templateId: 'lavender-cloud', tier: 'Premium', category: 'premium', title: 'Lavender Cloud & Wax Seal', variant: 'indigo' },
];
