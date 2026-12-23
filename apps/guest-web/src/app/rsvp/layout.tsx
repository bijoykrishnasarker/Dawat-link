import { Anek_Bangla, Cormorant_Garamond, Figtree, Tiro_Bangla } from 'next/font/google';
import { notFound } from 'next/navigation';
import { tokens } from '@dawatlink/design-tokens';
import styles from './rsvp.module.css';

const figtree = Figtree({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--rsvp-latin' });
const anek = Anek_Bangla({ subsets: ['bengali'], weight: ['400', '500', '600', '700'], variable: '--rsvp-bangla' });
const tiro = Tiro_Bangla({ subsets: ['bengali'], weight: '400', variable: '--rsvp-card-bangla' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600'], style: 'italic', variable: '--rsvp-card-latin' });

/** The canvas colours, from the same tokens the host app uses. */
const colours = Object.fromEntries(Object.entries(tokens.colors).map(([name, value]) => [`--c-${name}`, value])) as React.CSSProperties;

/** Preview only: one-QR RSVP is not built yet (spec 012, criterion 5). */
export default function RsvpLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === 'production') notFound();
  return (
    <div className={`${figtree.variable} ${anek.variable} ${tiro.variable} ${cormorant.variable} ${styles.page}`} style={colours}>
      {children}
    </div>
  );
}
