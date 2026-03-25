import Link from 'next/link';
import { SITE } from '@/lib/data';
import styles from './Footer.module.css';

const LINKS = [
  { label: 'Home',       href: '/' },
  { label: 'About',      href: '/about' },
  { label: 'Services',   href: '/services' },
  { label: 'Portfolio',  href: '/portfolio' },
  { label: 'Industries', href: '/industries' },
  { label: 'Contact',    href: '/contact' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>B</span>
            <span className={styles.logoText}>Be<span className={styles.logoAccent}>Living</span></span>
          </div>
          <p className={styles.tagline}>{SITE.tagline}</p>
          <p className={styles.desc}>Data-driven strategy. Creative execution.<br />Measurable results.</p>
        </div>

        <div className={styles.col}>
          <p className={styles.colTitle}>Navigation</p>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={styles.colLink}>{l.label}</Link>
          ))}
        </div>

        <div className={styles.col}>
          <p className={styles.colTitle}>Contact</p>
          <p className={styles.colItem}>{SITE.email}</p>
          <p className={styles.colItem}>{SITE.phone}</p>
          <p className={styles.colItem}>{SITE.location}</p>
          <Link href="/contact" className={styles.cta}>Book a Consultation</Link>
        </div>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copy}>© {new Date().getFullYear()} Be-Living Marketing Agency. All rights reserved.</p>
      </div>
    </footer>
  );
}
