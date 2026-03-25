import Link from 'next/link';
import AnimatedCard from '@/components/AnimatedCard';
import { INDUSTRIES } from '@/lib/data';
import styles from './page.module.css';

export const metadata = {
  title: 'Industries | Be-Living Marketing Agency',
  description: 'Be-Living serves automotive, fashion, real estate, logistics, import/export, and non-profit industries.',
};

export default function Industries() {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero__dots" />
        <span className="page-hero__tag">Industries</span>
        <h1 className="page-hero__title">Expertise Across Sectors</h1>
        <p className="page-hero__sub">
          We adapt our strategies to fit the unique dynamics of your industry — because one size never fits all.
        </p>
      </div>

      {/* Industry Cards with Images */}
      <section className="section">
        <div className={styles.grid}>
          {INDUSTRIES.map((ind, i) => (
            <AnimatedCard key={i} delay={i * 80} className={styles.card}>
              <div className={styles.imgWrap}>
                <img src={ind.image} alt={ind.name} className={styles.img} />
                <div className={styles.imgOverlay} />
                <span className={styles.cardIcon}>{ind.icon}</span>
              </div>
              <div className={styles.body}>
                <h3 className={styles.name}>{ind.name}</h3>
                <p className={styles.desc}>{ind.desc}</p>
                <p className={styles.detail}>{ind.detail}</p>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </section>

      {/* Cross-Industry Value */}
      <section className="section--blue">
        <div className="inner">
          <div className="section-header">
            <span className="section-tag section-tag--light">Cross-Industry</span>
            <h2 className="section-title section-title--light">Why Our Experience Matters</h2>
            <p className="section-sub section-sub--light">Working across sectors gives us a perspective that single-niche agencies simply don't have.</p>
          </div>
          <div className={styles.crossGrid}>
            {[
              {
                icon: '🔭',
                title: 'Diverse Perspective',
                desc: 'We bring cross-industry pattern recognition that unlocks fresh ideas — what works in one sector can transform another.',
              },
              {
                icon: '🔄',
                title: 'Transferable Strategy',
                desc: "Winning tactics from real estate campaigns have grown fashion brands. Logistics lead-gen has inspired automotive funnels.",
              },
              {
                icon: '🧠',
                title: 'Audience Intelligence',
                desc: 'Deep understanding of different buyer behaviors and decision journeys means we speak the right language to the right people.',
              },
            ].map((c, i) => (
              <AnimatedCard key={i} delay={i * 100} className={styles.crossCard}>
                <span className={styles.crossIcon}>{c.icon}</span>
                <h4 className={styles.crossTitle}>{c.title}</h4>
                <p className={styles.crossDesc}>{c.desc}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <div className="cta-band">
        <h2 className="cta-band__title">Don't See Your Industry?</h2>
        <p className="cta-band__sub">We adapt to new sectors quickly. Let's talk about your business.</p>
        <Link href="/contact" className="btn-white">Book a Consultation →</Link>
      </div>
    </>
  );
}
