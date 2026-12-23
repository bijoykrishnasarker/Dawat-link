'use client';

import { useState } from 'react';
import styles from '../rsvp.module.css';
import type { SampleEvent } from './events';
import { Svg } from './Svg';

export function ReplyCard({ event }: { event: SampleEvent }) {
  const [isComing, setIsComing] = useState<boolean>(event.isComing);
  const [people, setPeople] = useState<number>(event.people || 1);
  const shown = isComing ? people : 0;
  const atLeast = !isComing || people <= 1;
  const atMost = !isComing || people >= event.seats;

  return (
    <div className={styles.event}>
      <div className={styles.eventHead}>
        <span className={`${styles.dateBadge} ${styles[event.tone]}`}>
          <span className={styles.month}>JAN</span>
          <span className={styles.day}>{event.day}</span>
        </span>
        <span className={styles.eventText}>
          <span className={styles.eventName}>
            {event.name} <span className={styles.eventBangla}>{event.bangla}</span>
          </span>
          <span className={styles.when}>{event.when}</span>
        </span>
      </div>
      <div className={styles.eventActions}>
        <div role="group" aria-label={`Your reply for ${event.name}`} className={styles.segment}>
          <button type="button" aria-pressed={isComing} onClick={() => setIsComing(true)} className={styles.yes}>আসছি</button>
          <button type="button" aria-pressed={!isComing} onClick={() => setIsComing(false)}>আসছি না</button>
        </div>
        <div className={styles.stepper}>
          <button type="button" aria-label="Fewer people" disabled={atLeast} onClick={() => setPeople(people - 1)}>
            <Svg name={atLeast ? 'minusOff' : 'minus'} />
          </button>
          <span className={styles.count} data-off={!isComing}>
            <span className={styles.countValue}>{shown}</span>
            <span className={styles.countOf}>of {event.seats}</span>
          </span>
          <button type="button" aria-label="More people" disabled={atMost} onClick={() => setPeople(people + 1)}>
            <Svg name={atMost ? 'plusOff' : 'plus'} />
          </button>
        </div>
      </div>
    </div>
  );
}
