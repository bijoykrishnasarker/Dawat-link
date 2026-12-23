import type { OrnamentName } from '../ornaments';
import styles from '../rsvp.module.css';
import { Svg } from './Svg';

export function Header({ height, jali, rosette }: { height: number; jali: OrnamentName; rosette: OrnamentName }) {
  return (
    <div aria-hidden="true" className={styles.header} style={{ height }}>
      <Svg name={jali} />
      <Svg name={rosette} />
      <Svg name="arch" />
    </div>
  );
}

export function LanguageButton() {
  return (
    <button type="button" className={styles.language}>
      <Svg name="globe" />
      <span>English</span>
    </button>
  );
}
