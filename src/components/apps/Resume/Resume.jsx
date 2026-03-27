import React from 'react';
import styles from './Resume.module.css';

export default function Resume() {
  return (
    <div className={styles.root}>
      <div className={styles.toolbar}>
        <a
          href="/resume.pdf"
          download="Taqee_Moore_Resume.pdf"
          className={styles.toolbarBtn}
        >
          ⬇ Download PDF
        </a>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.toolbarBtn}
        >
          ⧉ Open in New Tab
        </a>
      </div>

      <div className={styles.viewer}>
        <div className={styles.page}>
          <div className={styles.name}>Taqee Moore</div>
          <div className={styles.contact}>313-646-7526 &nbsp;|&nbsp; 1karvsthecarver@gmail.com</div>

          <div className={styles.section}>
            <div className={styles.sectionTitle}>PROFESSIONAL SUMMARY</div>
            <div className={styles.sectionLine} />
            <p className={styles.text}>
              Versatile IT Support Professional and Freelance Web Developer with 4+ years of experience in remote MSP
              and help desk environments, and hands-on experience building and managing client-facing digital products.
              Skilled in technical support, CRM documentation, and customer communication across phone, chat, and email.
              Experienced in Shopify e-commerce development, Telegram bot collaboration, and cross-functional project
              coordination. Brings a proactive, solutions-first mindset to every role.
            </p>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionTitle}>CERTIFICATIONS</div>
            <div className={styles.sectionLine} />
            <ul className={styles.list}>
              <li>CompTIA A+ Certified</li>
              <li>Google IT Support Professional Certificate</li>
            </ul>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionTitle}>PROFESSIONAL EXPERIENCE</div>
            <div className={styles.sectionLine} />

            <div className={styles.job}>
              <div className={styles.jobTitle}>Freelance Web Developer & Digital Consultant</div>
              <div className={styles.jobMeta}>Self-Employed — Remote &nbsp;|&nbsp; Late 2025 – Present</div>
              <ul className={styles.list}>
                <li>Developed and manage a live Shopify storefront (shujaacollective.store), handling Printify product integration and storefront configuration.</li>
                <li>Collaborated with Helm Bots on Telegram-based bot projects: frontend/UI, QA testing, project coordination.</li>
                <li>Provide ongoing maintenance, product updates, and client communication.</li>
              </ul>
            </div>

            <div className={styles.job}>
              <div className={styles.jobTitle}>IT Engineer — Offboarding & Access Management</div>
              <div className={styles.jobMeta}>Business System Solutions — Remote &nbsp;|&nbsp; Dec 2023 – Sept 2024</div>
              <ul className={styles.list}>
                <li>Managed full offboarding across dozens of clients; deactivated accounts in M365 and Azure AD.</li>
                <li>Provided phone/chat technical support for Windows, M365, and Cisco VPN.</li>
                <li>Maintained accurate records in ConnectWise; removed access to Salesforce, Slack, Zoom, Google Workspace.</li>
              </ul>
            </div>

            <div className={styles.job}>
              <div className={styles.jobTitle}>IT Support Specialist</div>
              <div className={styles.jobMeta}>GalaxE.Solutions — Remote &nbsp;|&nbsp; Aug 2022 – Nov 2023</div>
              <ul className={styles.list}>
                <li>Delivered Tier 1–2 support for enterprise clients via calls and chat.</li>
                <li>Logged all contacts in ServiceNow CRM with detailed notes.</li>
                <li>Supported Okta SSO and MFA troubleshooting for cloud/hybrid environments.</li>
              </ul>
            </div>

            <div className={styles.job}>
              <div className={styles.jobTitle}>Desktop Support Specialist</div>
              <div className={styles.jobMeta}>Reverie — Hybrid &nbsp;|&nbsp; May 2021 – Mar 2022</div>
              <ul className={styles.list}>
                <li>Installed and supported endpoints across macOS and Windows for new hires and departing staff.</li>
                <li>Managed user imaging, backups, account provisioning within ITIL framework.</li>
              </ul>
            </div>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionTitle}>EDUCATION</div>
            <div className={styles.sectionLine} />
            <ul className={styles.list}>
              <li>PerScholas — IT Support &amp; Systems Administration</li>
              <li>Western Governors University — B.S. Software Engineering (In Progress)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
