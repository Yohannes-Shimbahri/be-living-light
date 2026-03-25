"use client";

import { useState } from 'react';
import { SERVICES, SITE } from '@/lib/data';
import styles from './page.module.css';

export default function ContactClient() {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required';
    if (!form.email.trim())   e.email   = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setSubmitted(true);
  };

  return (
      <>
        <div className="page-hero">
          <div className="page-hero__dots" />
          <span className="page-hero__tag">Contact</span>
          <h1 className="page-hero__title">Let's Work Together</h1>
          <p className="page-hero__sub">
            Ready to grow? Fill out the form and we'll be in touch within 24 hours.
          </p>
        </div>
  
        <section className="section">
          <div className={styles.grid}>
  
            {/* Info Panel */}
            <div className={styles.info}>
              <h3 className={styles.infoTitle}>Get In Touch</h3>
              <p className={styles.infoSub}>We'd love to hear about your business and goals. Reach out and let's start the conversation.</p>
  
              <div className={styles.infoItems}>
                {[
                  { icon: '✉️', label: 'Email',         val: SITE.email },
                  { icon: '📞', label: 'Phone',         val: SITE.phone },
                  { icon: '📍', label: 'Location',      val: SITE.location },
                  { icon: '⚡', label: 'Response Time', val: SITE.responseTime },
                ].map((c, i) => (
                  <div key={i} className={styles.infoItem}>
                    <span className={styles.infoIconWrap}>{c.icon}</span>
                    <div>
                      <p className={styles.infoLabel}>{c.label}</p>
                      <p className={styles.infoVal}>{c.val}</p>
                    </div>
                  </div>
                ))}
              </div>
  
              <div className={styles.servicesBox}>
                <p className={styles.servicesTitle}>Services we offer:</p>
                <div className={styles.chips}>
                  {SERVICES.map((s, i) => (
                    <span key={i} className={styles.chip}>{s.title}</span>
                  ))}
                </div>
              </div>
            </div>
  
            {/* Form Panel */}
            <div className={styles.formBox}>
              {submitted ? (
                <div className={styles.success}>
                  <div className={styles.successIconWrap}>✓</div>
                  <h3 className={styles.successTitle}>Message Sent!</h3>
                  <p className={styles.successText}>
                    Thanks <strong>{form.name}</strong>, we'll be in touch within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className={styles.formTitle}>Send Us a Message</h3>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label className={styles.label}>Full Name *</label>
                      <input name="name" value={form.name} onChange={handleChange}
                        className={`${styles.input} ${errors.name ? styles.inputErr : ''}`}
                        placeholder="John Smith" />
                      {errors.name && <span className={styles.errMsg}>{errors.name}</span>}
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>Email Address *</label>
                      <input name="email" value={form.email} onChange={handleChange}
                        className={`${styles.input} ${errors.email ? styles.inputErr : ''}`}
                        placeholder="john@company.com" />
                      {errors.email && <span className={styles.errMsg}>{errors.email}</span>}
                    </div>
                  </div>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label className={styles.label}>Company</label>
                      <input name="company" value={form.company} onChange={handleChange}
                        className={styles.input} placeholder="Your Company Name" />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>Service Interested In</label>
                      <select name="service" value={form.service} onChange={handleChange} className={styles.input}>
                        <option value="">Select a service...</option>
                        {SERVICES.map((s, i) => <option key={i} value={s.title}>{s.title}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Message *</label>
                    <textarea name="message" value={form.message} onChange={handleChange}
                      className={`${styles.input} ${styles.textarea} ${errors.message ? styles.inputErr : ''}`}
                      placeholder="Tell us about your project, goals, and timeline..." />
                    {errors.message && <span className={styles.errMsg}>{errors.message}</span>}
                  </div>
                  <button className={styles.submitBtn} onClick={handleSubmit}>
                    Send Message →
                  </button>
                </>
              )}
            </div>
  
          </div>
        </section>
      </>
    );
  }
  