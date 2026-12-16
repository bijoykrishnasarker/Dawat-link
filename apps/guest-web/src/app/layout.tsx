import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  Noto_Sans_Bengali,
  Noto_Serif_Bengali,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display-en',
});

const notoSansBn = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-bangla',
});

const notoSerifBn = Noto_Serif_Bengali({
  subsets: ['bengali'],
  weight: ['400', '600', '700'],
  variable: '--font-display-bn',
});

export const metadata: Metadata = {
  title: 'DawatLink — Digital Event Invitations & RSVP for Bangladesh',
  description:
    'Create luxury bilingual Bangla & English wedding, Holud, Nikah, Walima, and celebration invitations with live RSVP tracking and zero app install for guests.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="bn"
      className={`${plusJakarta.variable} ${cormorant.variable} ${notoSansBn.variable} ${notoSerifBn.variable}`}
    >
      <body className="min-h-screen bg-[#FAF8F3] text-[#18221E] antialiased">{children}</body>
    </html>
  );
}
