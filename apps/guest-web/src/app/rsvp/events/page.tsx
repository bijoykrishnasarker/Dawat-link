import Link from 'next/link';
import { EVENTS } from '../_components/events';
import { Header, LanguageButton } from '../_components/Header';
import { ReplyCard } from '../_components/ReplyCard';
import styles from '../rsvp.module.css';

export default function ReplyPage() {
  return (
    <main className={styles.screen}>
      <Header height={176} jali="repliesJali" rosette="repliesRosette" />
      <div className={styles.greeting}>
        <div className={styles.greetingRow}>
          <span className={styles.salaam}>আসসালামু আলাইকুম</span>
          <LanguageButton />
        </div>
        <h1 className={styles.family}>Tanvir Ahmed and family</h1>
        <span className={styles.accent}>You&rsquo;re invited to 3 events</span>
      </div>
      <div className={styles.body}>
        <div className={styles.events}>
          {EVENTS.map((event) => <ReplyCard key={event.name} event={event} />)}
        </div>
        <label className={styles.message}>
          <span className={styles.fieldLabel}>Message for the family (optional)</span>
          <input type="text" defaultValue="অভিনন্দন! দোয়া রইল।" className={styles.messageInput} />
        </label>
      </div>
      <div className={styles.actionBar}>
        <Link href="/rsvp/thanks" className={styles.primary}>উত্তর পাঠান · Send reply</Link>
      </div>
    </main>
  );
}
