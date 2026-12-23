import styles from '../rsvp.module.css';
import { Svg } from './Svg';

export function Card() {
  return (
    <div role="img" aria-label="Nusrat and Fahim's wedding card" className={styles.card}>
      <div aria-hidden="true" className={styles.cardRule} />
      <Svg name="cardTop" />
      <Svg name="cardBottom" />
      <div aria-hidden="true" className={styles.cardBody}>
        <Svg name="cardCrest" />
        <div className={styles.cardGreeting}>শুভ বিবাহ</div>
        <div className={styles.cardNames}>
          <div>Nusrat</div>
          <div className={styles.cardAnd}>&amp;</div>
          <div>Fahim</div>
        </div>
        <div className={styles.cardDivider} />
        <div className={styles.cardDate}>15 · 01 · 2027</div>
      </div>
    </div>
  );
}
