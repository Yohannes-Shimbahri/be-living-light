import Link from 'next/link';
import AnimatedCard from '@/components/AnimatedCard';
import { STATS, SERVICES, INDUSTRIES, PORTFOLIO } from '@/lib/data';
import styles from './page.module.css';

export const metadata = {
  title: 'Be-Living Marketing Agency | Digital Marketing That Moves People',
  description: 'Full-service digital marketing agency. Social media, paid ads, content creation, email marketing, and more.',
};

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroDots} />
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>✦ Full-Service Digital Marketing</span>
          <h1 className={styles.heroTitle}>
            We Build Brands<br />
            <span className={styles.heroAccent}>That Move People.</span>
          </h1>
          <p className={styles.heroSub}>
            Data-driven strategy. Creative execution. Measurable results.
            Be-Living transforms your vision into campaigns that grow your business.
          </p>
          <div className={styles.heroBtns}>
            <Link href="/contact" className="btn-primary">Book a Consultation →</Link>
            <Link href="/portfolio" className="btn-outline">View Our Work</Link>
          </div>
          <div className={styles.heroTrust}>
            <span className={styles.trustDot} />
            <span className={styles.trustText}>Trusted by 50+ businesses across 6 industries</span>
          </div>
        </div>
        <div className={styles.heroRight}>
          <div className={styles.heroCard}>
            <p className={styles.heroCardLabel}>Latest Campaign</p>
            <p className={styles.heroCardStat}>+340%</p>
            <p className={styles.heroCardDesc}>Lead growth in 90 days</p>
          </div>
          <div className={styles.heroCard2}>
            <p className={styles.heroCard2Stat}>98%</p>
            <p className={styles.heroCard2Label}>Client Retention</p>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className={styles.statsBar}>
        {STATS.map((s, i) => (
          <div key={i} className={styles.statItem}>
            <span className={styles.statValue}>{s.value}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* ── SERVICES PREVIEW ── */}
      <section className="section">
        <div className="section-header">
          <span className="section-tag">What We Do</span>
          <h2 className="section-title">Services Built for Growth</h2>
          <p className="section-sub">From strategy to execution — we handle every aspect of your digital marketing.</p>
        </div>
        <div className={styles.serviceGrid}>
          {SERVICES.slice(0, 6).map((s, i) => (
            <AnimatedCard key={i} delay={i * 70} className={styles.serviceCard}>
              <span className={styles.serviceIconWrap}>{s.icon}</span>
              <h3 className={styles.serviceTitle}>{s.title}</h3>
              <p className={styles.serviceDesc}>{s.desc}</p>
            </AnimatedCard>
          ))}
        </div>
        <div className="center-btn">
          <Link href="/services" className="btn-primary">See All Services →</Link>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="section--gray">
        <div className="inner">
          <div className="section-header">
            <span className="section-tag">Why Be-Living</span>
            <h2 className="section-title">Strategy Meets Creativity</h2>
            <p className="section-sub">We combine analytical thinking with bold creative work to deliver campaigns that perform.</p>
          </div>
          <div className={styles.whyGrid}>
            {[
              { icon: '📊', title: 'Data-Driven Decisions', desc: 'Every strategy backed by real analytics, audience data, and performance benchmarks.' },
              { icon: '🎨', title: 'Creative Excellence', desc: 'Visually compelling content that stops the scroll and captures attention.' },
              { icon: '🤝', title: 'Client-Centered Approach', desc: 'We work as an extension of your team, not just a vendor.' },
              { icon: '📈', title: 'End-to-End Execution', desc: 'Strategy, creative, launch, and optimization — all under one roof.' },
            ].map((w, i) => (
              <AnimatedCard key={i} delay={i * 80} className={styles.whyCard}>
                <span className={styles.whyIconWrap}>{w.icon}</span>
                <h4 className={styles.whyTitle}>{w.title}</h4>
                <p className={styles.whyDesc}>{w.desc}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO PREVIEW ── */}
      <section className="section">
        <div className="section-header">
          <span className="section-tag">Our Work</span>
          <h2 className="section-title">Recent Results</h2>
          <p className="section-sub">Real campaigns. Real numbers. Here's what we've delivered for our clients.</p>
        </div>
        <div className={styles.portfolioGrid}>
          {PORTFOLIO.slice(0, 3).map((p, i) => (
            <AnimatedCard key={i} delay={i * 90} className={styles.portfolioCard}>
              <div className={styles.portfolioImgWrap}>
                <img src={p.image} alt={p.title} className={styles.portfolioImg} />
                <span className={styles.portfolioTag}>{p.tag}</span>
              </div>
              <div className={styles.portfolioBody}>
                <h3 className={styles.portfolioTitle}>{p.title}</h3>
                <p className={styles.portfolioDesc}>{p.desc}</p>
                <div className={styles.portfolioResult}>
                  <span className={styles.resultLabel}>Result</span>
                  <span className={styles.resultValue}>{p.result}</span>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
        <div className="center-btn">
          <Link href="/portfolio" className="btn-primary">View All Work →</Link>
        </div>
      </section>

      {/* ── INDUSTRIES PREVIEW ── */}
      <section className="section--gray">
        <div className="inner">
          <div className="section-header">
            <span className="section-tag">Industries</span>
            <h2 className="section-title">Who We Work With</h2>
            <p className="section-sub">Deep expertise across six industries — and growing.</p>
          </div>
          <div className={styles.industryChips}>
            {INDUSTRIES.map((ind, i) => (
              <div key={i} className={styles.chip}>
                <span className={styles.chipIcon}>{ind.icon}</span>
                <span className={styles.chipName}>{ind.name}</span>
              </div>
            ))}
          </div>
          <div className="center-btn">
            <Link href="/industries" className="btn-primary">Explore Industries →</Link>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <div className="cta-band">
        <h2 className="cta-band__title">Ready to Grow Your Business?</h2>
        <p className="cta-band__sub">Let's build something great together. Book your free consultation today.</p>
        <Link href="/contact" className="btn-white">Book a Free Consultation →</Link>
      </div>
    </>
  );
}
