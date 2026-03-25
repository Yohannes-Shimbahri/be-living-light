import Link from 'next/link';
import AnimatedCard from '@/components/AnimatedCard';
import { STATS, SERVICES, INDUSTRIES, PORTFOLIO } from '@/lib/data';
import styles from './page.module.css';

export const metadata = {
  title: 'Be-Living Marketing Agency | Digital Marketing That Moves People',
  description: 'Full-service digital marketing agency. Social media, paid ads, content creation, email marketing, and more.',
};

const PREVIEW_POSTS = [
  {
    id: '1',
    title: "5 Social Media Strategies That Doubled Our Clients' Leads",
    excerpt: 'We analyzed 50+ campaigns and found the tactics that consistently outperform. Here are the five strategies every business should be using right now.',
    cover_image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80',
    category: 'Social Media',
    created_at: new Date().toISOString(),
    slug: 'social-media-strategies',
  },
  {
    id: '2',
    title: "Why Your Paid Ads Aren't Converting (And How to Fix It)",
    excerpt: 'Most businesses waste 40% of their ad budget on the wrong targeting. We break down the most common mistakes and exactly how to fix them.',
    cover_image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    category: 'Paid Advertising',
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
    slug: 'paid-ads-not-converting',
  },
  {
    id: '3',
    title: 'The Complete Guide to Email Marketing in 2025',
    excerpt: "Email still delivers the highest ROI of any marketing channel. Here's how to build a list, write emails people open, and automate your growth.",
    cover_image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&q=80',
    category: 'Email Marketing',
    created_at: new Date(Date.now() - 86400000 * 12).toISOString(),
    slug: 'email-marketing-guide-2025',
  },
];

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

      {/* ── STATS BAR — HORIZONTAL ── */}
      <div className={styles.statsBar}>
        {STATS.map((s, i) => (
          <div key={i} className={styles.statItem}>
            <div className={styles.statDivider} />
            <div className={styles.statText}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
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

      {/* ── BLOG PREVIEW ── */}
      <section className="section">
        <div className="section-header">
          <span className="section-tag">From the Blog</span>
          <h2 className="section-title">Marketing Insights</h2>
          <p className="section-sub">Tips, strategies, and stories from the Be-Living team to help your business grow.</p>
        </div>
        <div className={styles.blogGrid}>

          {/* Featured large post on left */}
          <Link href={`/blog/${PREVIEW_POSTS[0].slug}`} className={styles.blogFeatured}>
            <div className={styles.blogFeaturedImg}>
              <img src={PREVIEW_POSTS[0].cover_image} alt={PREVIEW_POSTS[0].title} className={styles.blogImg} />
              <span className={styles.blogCatBadge}>{PREVIEW_POSTS[0].category}</span>
            </div>
            <div className={styles.blogFeaturedBody}>
              <p className={styles.blogDate}>{formatDate(PREVIEW_POSTS[0].created_at)}</p>
              <h3 className={styles.blogFeaturedTitle}>{PREVIEW_POSTS[0].title}</h3>
              <p className={styles.blogExcerpt}>{PREVIEW_POSTS[0].excerpt}</p>
              <span className={styles.blogReadMore}>Read Article →</span>
            </div>
          </Link>

          {/* Two stacked smaller posts on right */}
          <div className={styles.blogSmallCol}>
            {PREVIEW_POSTS.slice(1, 3).map((post, i) => (
              <Link key={i} href={`/blog/${post.slug}`} className={styles.blogSmallCard}>
                <div className={styles.blogSmallImg}>
                  <img src={post.cover_image} alt={post.title} className={styles.blogImg} />
                  <span className={styles.blogCatBadge}>{post.category}</span>
                </div>
                <div className={styles.blogSmallBody}>
                  <p className={styles.blogDate}>{formatDate(post.created_at)}</p>
                  <h3 className={styles.blogSmallTitle}>{post.title}</h3>
                  <p className={styles.blogSmallExcerpt}>{post.excerpt}</p>
                  <span className={styles.blogReadMore}>Read More →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="center-btn">
          <Link href="/blog" className="btn-primary">View All Posts →</Link>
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

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  });
}
