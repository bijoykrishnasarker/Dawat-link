import type { FrameVariant } from '../components/DecorativeCardFrame';
import type { CardDesign } from '../shared/CardArt';

export type CardCategory = 'holud' | 'nikah' | 'walima' | 'wedding' | 'birthday' | 'aqiqah';

export interface PrintedCard {
  design: CardDesign;
  title: string;
  greeting: string;
  tier: 'Free' | 'Basic';
  categories: CardCategory[];
  /** Guest page style used until the invitation page draws these designs. */
  variant: FrameVariant;
}

export const PRINTED_CARDS: PrintedCard[] = [
  { design: 'jamdani', title: 'Jamdani Biye', greeting: 'শুভ বিবাহ', tier: 'Free', categories: ['wedding', 'walima'], variant: 'crimson' },
  { design: 'holud', title: 'Genda Holud', greeting: 'গায়ে হলুদ', tier: 'Free', categories: ['holud'], variant: 'marigold' },
  { design: 'mughal', title: 'Mughal Nikah', greeting: 'শুভ নিকাহ', tier: 'Basic', categories: ['nikah'], variant: 'emerald' },
  { design: 'shapla', title: 'Shapla Bloom', greeting: 'শুভ বিবাহ', tier: 'Free', categories: ['wedding', 'walima'], variant: 'blush' },
];

export interface GuestTemplate {
  id: string;
  templateId: string;
  tier: 'Free' | 'Premium';
  title: string;
  variant: FrameVariant;
}

export const GUEST_TEMPLATES: GuestTemplate[] = [
  { id: 'sacred-hands-temple', templateId: 'sacred-hands-temple', tier: 'Premium', title: 'Sacred Hands & Temple Parchment', variant: 'marigold' },
  { id: 'royal-crimson-palace', templateId: 'royal-crimson-palace', tier: 'Premium', title: 'Royal Crimson Palace & Scratch Reveal', variant: 'crimson' },
  { id: 'crimson-tulip-olive', templateId: 'crimson-tulip-olive', tier: 'Premium', title: 'Crimson Tulip & Olive Envelope', variant: 'botanical' },
  { id: 'crimson-satin-curtain', templateId: 'crimson-satin-curtain', tier: 'Premium', title: 'Crimson Satin Curtain & Ivory Arch', variant: 'crimson' },
  { id: 'paper-cut-gazebo', templateId: 'paper-cut-gazebo', tier: 'Premium', title: 'Paper-Cut Gazebo & Slate Bows', variant: 'powder' },
  { id: 'bangla-illustrated', templateId: 'bangla-illustrated', tier: 'Free', title: 'Bangla Illustrated & Wax Seal', variant: 'crimson' },
  { id: 'rose-gold-mughal', templateId: 'rose-gold', tier: 'Premium', title: 'Rose Gold Mughal Tassel', variant: 'blush' },
  { id: 'ever-after-burgundy', templateId: 'ever-after', tier: 'Premium', title: 'Ever After Burgundy & Gold', variant: 'crimson' },
  { id: 'pearl-arch-linen', templateId: 'pearl-arch', tier: 'Premium', title: 'Pearl Arch & Floral Linen', variant: 'crimson' },
  { id: 'botanical-curtain-olive', templateId: 'botanical-curtain', tier: 'Premium', title: 'Botanical Curtain & Olive Seal', variant: 'botanical' },
  { id: 'royal-lotus-nikkah', templateId: 'royal-lotus', tier: 'Premium', title: 'Royal Lotus Biye (বিয়ে)', variant: 'blush' },
  { id: 'lavender-cloud', templateId: 'lavender-cloud', tier: 'Premium', title: 'Lavender Cloud & Wax Seal', variant: 'indigo' },
];
