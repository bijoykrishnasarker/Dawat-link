export interface TextStyle {
  /** A loaded font face; weight and italic are part of the face name. */
  font: string;
  size: number;
  lineHeight: number;
  color: string;
  letterSpacing?: number;
}

export type TextKey =
  | 'invocation' | 'greeting' | 'bride' | 'joiner' | 'groom' | 'dateTime' | 'venue'
  | 'venueOneLine' | 'replyHeading' | 'replyEnglish' | 'scanHelp' | 'replyBy' | 'link';

export interface TextBlock {
  type: 'text';
  key: TextKey;
  style: TextStyle;
  /** Narrower than the text area where artwork reaches into it. */
  maxWidth?: number;
}

export type Block =
  | TextBlock
  | { type: 'stack'; blocks: TextBlock[] }
  | { type: 'events'; width: number; padding: number; rowGap: number; rule: string; style: TextStyle; whenColor: string }
  | { type: 'qr'; paddingTop: number; paddingSide: number; paddingBottom: number; gap: number; size: number; radius: number; fill: string; ring: string; code: string; linkStyle: TextStyle; maxWidth: number };

export interface SideDesign {
  width: number;
  height: number;
  /** Pixels from each edge; text never leaves this area, so it never covers artwork. */
  area: { left: number; right: number; top: number; bottom: number };
  justify: 'start' | 'center';
  gap: number;
  /** Output pixels per board pixel. */
  scale: number;
  blocks: Block[];
}

export interface CardDesignData {
  id: string;
  title: string;
  front: SideDesign;
  back: SideDesign;
  digital: SideDesign;
}
