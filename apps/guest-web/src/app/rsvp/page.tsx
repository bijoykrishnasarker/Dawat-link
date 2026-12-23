import Link from 'next/link';
import { Card } from './_components/Card';
import { Header, LanguageButton } from './_components/Header';
import { Svg } from './_components/Svg';
import styles from './rsvp.module.css';

export default function FindInvitationPage() {
  return (
    <main className={styles.screen}>
      <Header height={312} jali="findJali" rosette="findRosette" />
      <div className={styles.topRow}>
        <span className={styles.brand}>দাওয়াতলিংক</span>
        <LanguageButton />
      </div>
      <div className={styles.invite}>
        <Card />
        <div className={styles.inviteText}>
          <h1 className={styles.inviteTitle}>নুসরাত ও ফাহিমের<br />বিয়ের দাওয়াত</h1>
          <span className={styles.accent}>14 to 16 January · Dhanmondi, Dhaka</span>
        </div>
      </div>
      <div className={styles.body}>
        <h2 className={styles.findTitle}>আপনার দাওয়াত খুঁজুন</h2>
        <p className={styles.findHelp}>Enter the phone number the family has for you.</p>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>Phone number · ফোন নম্বর</span>
          <span className={styles.phone}>
            <span className={styles.dialCode}>
              <Svg name="flagBangladesh" />+880
            </span>
            <input type="tel" defaultValue="1712 345 678" className={styles.phoneInput} />
          </span>
        </label>
        <Link href="/rsvp/events" className={styles.primary}>দাওয়াত দেখুন · Find invitation</Link>
        <button type="button" className={styles.link}>Search by name instead</button>
      </div>
      <p className={styles.footnote}>
        Not on the list? <button type="button" className={styles.inlineLink}>Ask the family to add you</button>
      </p>
    </main>
  );
}
