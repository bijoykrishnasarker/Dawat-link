import Link from 'next/link';
import { EVENTS } from '../_components/events';
import { Header, LanguageButton } from '../_components/Header';
import { Svg } from '../_components/Svg';
import styles from '../rsvp.module.css';

export default function ThanksPage() {
  return (
    <main className={styles.screen}>
      <Header height={372} jali="thanksJali" rosette="thanksRosette" />
      <div className={styles.languageRow}>
        <LanguageButton />
      </div>
      <div className={styles.thanks}>
        <span aria-hidden="true" className={styles.tick}><Svg name="bigTick" /></span>
        <h1 className={styles.thanksTitle}>ধন্যবাদ!</h1>
        <p className={styles.thanksText}>Nusrat and Fahim&rsquo;s family has your reply.</p>
      </div>
      <div className={styles.body}>
        <div className={styles.summary}>
          {EVENTS.map((event) => (
            <div key={event.name} className={styles.summaryRow}>
              <span className={styles.mark} data-off={!event.isComing}>
                <Svg name={event.isComing ? 'yes' : 'no'} />
              </span>
              <span className={styles.summaryName}>
                {event.name} <span className={styles.eventBangla}>{event.bangla}</span>
              </span>
              <span className={styles.summaryCount} data-off={!event.isComing}>
                {event.isComing ? `${event.people} people` : 'Not coming'}
              </span>
            </div>
          ))}
        </div>
        <p className={styles.until}>You can change your reply until 10 January.</p>
        <div className={styles.actions}>
          <button type="button"><Svg name="calendar" /><span>Add to calendar</span></button>
          <button type="button"><Svg name="map" /><span>Open map</span></button>
        </div>
        <Link href="/rsvp/events" className={styles.link}>Change reply</Link>
      </div>
    </main>
  );
}
