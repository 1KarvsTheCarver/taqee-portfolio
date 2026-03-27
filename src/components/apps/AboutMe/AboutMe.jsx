import React from 'react';
import styles from './AboutMe.module.css';

const SKILLS = [
  {
    category: 'Development',
    items: ['Web Development', 'Mobile App Development (React Native)', 'Front-End Architecture', 'E-Commerce Development (Shopify)', 'API Integration', 'UI/UX Design'],
  },
  {
    category: 'Creative',
    items: ['Interactive Experiences', 'Motion & Animation (GSAP)', 'AI-Augmented Workflows', 'Creative Direction', 'Brand Storefronts', 'Prompt Engineering'],
  },
  {
    category: 'Technical',
    items: ['IT Support & Help Desk (Tier 1–2)', 'Systems Administration', 'Identity & Access Management', 'Cloud Infrastructure (M365, Azure AD, Okta)', 'CRM & Ticketing (ServiceNow, ConnectWise)', 'Cross-Platform Builds'],
  },
  {
    category: 'Professional',
    items: ['Client Communication', 'Project Coordination', 'Technical Documentation', 'Remote Collaboration', 'Problem Solving', 'Detail-Oriented'],
  },
];

const EDUCATION = [
  { label: 'B.S. Software Engineering — Western Governors University', status: '◌', note: '' },
  { label: 'IT Support & Systems Administration — PerScholas', status: '✓', note: '' },
];

const CERTS = [
  { label: 'CompTIA A+ Certified', icon: '✓' },
  { label: 'Google IT Support Professional Certificate', icon: '✓' },
];

export default function AboutMe() {
  return (
    <div className={styles.root}>
      {/* Menu Bar */}
      <div className={styles.menuBar}>
        <span className={styles.menuItem}>File</span>
        <span className={styles.menuItem}>Edit</span>
        <span className={styles.menuItem}>View</span>
        <span className={styles.menuItem}>Help</span>
      </div>

      <div className={styles.body}>
        {/* Profile panel */}
        <div className={styles.profile}>
          <div className={styles.avatarBox}>
            <img src="/icons/user-avatar.svg" alt="Taqee Moore" className={styles.avatar} />
          </div>
          <div className={styles.profileInfo}>
            <div className={styles.name}>Taqee Moore</div>
            <div className={styles.title}>IT Professional &amp; Web Developer</div>
            <div className={styles.detail}>📞 313-646-7526</div>
            <div className={styles.detail}>✉ 1karvsthecarver@gmail.com</div>
            <div className={styles.detail}>🌐 English (Fluent) | Arabic (Conversational)</div>
          </div>
        </div>

        <div className={styles.separator} />

        {/* Summary */}
        <div className={styles.section}>
          <div className={styles.sectionLabel}>Summary</div>
          <div className={styles.summaryText}>
            Creative web developer and IT professional with 4+ years of experience building client-facing digital
            products and navigating remote MSP and help desk environments. Designs and ships interactive web
            experiences — from AI-augmented portfolios to cross-platform mobile apps with Firebase and Stripe —
            while maintaining deep roots in technical support, CRM documentation, and systems administration.
            Experienced in Shopify theme development, React Native, GSAP animation, and leveraging AI tools to
            accelerate full-stack delivery. Brings a solutions-first, creative mindset to every project.
          </div>
        </div>

        <div className={styles.separator} />

        {/* Skills */}
        <div className={styles.section}>
          <div className={styles.sectionLabel}>Skills</div>
          <div className={styles.skillsGrid}>
            {SKILLS.map((group) => (
              <div key={group.category} className={styles.skillGroup}>
                <div className={styles.skillGroupLabel}>{group.category}</div>
                {group.items.map((item, i) => (
                  <div key={i} className={styles.listRow}>
                    <span className={styles.listBullet}>▸</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.separator} />

        {/* Education */}
        <div className={styles.section}>
          <div className={styles.sectionLabel}>Education</div>
          {EDUCATION.map((e, i) => (
            <div key={i} className={styles.certRow}>
              <span className={styles.certIcon}>{e.status}</span>
              <span>{e.label}{e.note && <span className={styles.certNote}> — {e.note}</span>}</span>
            </div>
          ))}
        </div>

        <div className={styles.separator} />

        {/* Certs */}
        <div className={styles.section}>
          <div className={styles.sectionLabel}>Certifications</div>
          {CERTS.map((c, i) => (
            <div key={i} className={styles.certRow}>
              <span className={styles.certIcon}>{c.icon}</span>
              <span>{c.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.statusBar}>
        <span>Ready</span>
      </div>
    </div>
  );
}
