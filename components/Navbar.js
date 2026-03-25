'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Home',       href: '/' },
  { label: 'About',      href: '/about' },
  { label: 'Services',   href: '/services' },
  { label: 'Portfolio',  href: '/portfolio' },
  { label: 'Industries', href: '/industries' },
  { label: 'Contact',    href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>B</span>
          <span className={styles.logoText}>Be<span className={styles.logoAccent}>Living</span></span>
        </Link>

        <div className={styles.links}>
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`${styles.link} ${pathname === l.href ? styles.active : ''}`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className={styles.cta}>Book a Call</Link>
        </div>

        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`${styles.bar} ${menuOpen ? styles.b1 : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.b2 : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.b3 : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobile}>
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={styles.mobileLink}>{l.label}</Link>
          ))}
          <Link href="/contact" className={styles.mobileCta}>Book a Call</Link>
        </div>
      )}
    </nav>
  );
}
