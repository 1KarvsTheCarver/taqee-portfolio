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
            <div className={styles.sectionTitle}>KEY SKILLS</div>
            <div className={styles.sectionLine} />
            <ul className={styles.list}>
              <li>IT Support (Tier 1–2): Help Desk, Ticketing, Escalation Handling</li>
              <li>CRM &amp; Ticketing Systems (ServiceNow, ConnectWise, Salesforce, Jira)</li>
              <li>Shopify E-Commerce Development &amp; Store Management</li>
              <li>Printify Integration &amp; Product Catalog Management</li>
              <li>Telegram Bot Development Support (Frontend/UI, QA, Coordination)</li>
              <li>Microsoft 365 | Azure AD | Okta IAM | Google Workspace</li>
              <li>Windows OS (7/10/11) | macOS | iOS | Android</li>
              <li>Remote Collaboration (Teams, Zoom, Slack, Email)</li>
              <li>Client Communication &amp; Documentation</li>
              <li>Weekend &amp; Evening Availability</li>
            </ul>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionTitle}>PROFESSIONAL EXPERIENCE</div>
            <div className={styles.sectionLine} />

            <div className={styles.job}>
              <div className={styles.jobTitle}>Freelance Web Developer & Digital Consultant</div>
              <div className={styles.jobMeta}>Self-Employed — Remote &nbsp;|&nbsp; Late 2025 – Present</div>
              <ul className={styles.list}>
                <li>Developed and currently manage a live Shopify e-commerce storefront (shujaacollective.store) for a social media content creator brand, handling Printify product integration, catalog management, and storefront configuration.</li>
                <li>Collaborated with the Helm Bots development team on Telegram-based bot and app projects, contributing to frontend/UI work, QA testing, and project coordination.</li>
                <li>Provide ongoing website maintenance, product updates, and client communication to ensure a seamless and consistent customer experience.</li>
              </ul>
            </div>

            <div className={styles.job}>
              <div className={styles.jobTitle}>IT Engineer — Offboarding & Access Management Focus</div>
              <div className={styles.jobMeta}>Business System Solutions — Remote &nbsp;|&nbsp; Dec 2023 – Sept 2024</div>
              <ul className={styles.list}>
                <li>Managed full offboarding process for employees and contractors across dozens of client companies, executing account deactivations in Microsoft 365 Admin Center and Azure AD.</li>
                <li>Provided phone- and chat-based technical support for Windows systems, Microsoft 365, and Cisco VPN configuration.</li>
                <li>Maintained accurate records in ConnectWise and internal databases; escalated complex issues per protocol.</li>
                <li>Removed system access to third-party tools including Salesforce, Slack, Zoom, and Google Workspace based on standardized client playbooks.</li>
                <li>Worked with professionalism and empathy in handling sensitive offboarding and user transition scenarios.</li>
              </ul>
            </div>

            <div className={styles.job}>
              <div className={styles.jobTitle}>IT Support Specialist</div>
              <div className={styles.jobMeta}>GalaxE.Solutions — Remote &nbsp;|&nbsp; Aug 2022 – Nov 2023</div>
              <ul className={styles.list}>
                <li>Delivered Tier 1–2 inbound and outbound support for enterprise clients via calls and chat, resolving login, access, VPN, and system issues.</li>
                <li>Logged all customer contacts in ServiceNow CRM with detailed notes and proper follow-up steps.</li>
                <li>Supported Okta SSO and MFA troubleshooting for cloud and hybrid application environments.</li>
                <li>Contributed to knowledge base documentation and maintained high CSAT scores in a metrics-driven environment.</li>
              </ul>
            </div>

            <div className={styles.job}>
              <div className={styles.jobTitle}>Desktop Support Specialist</div>
              <div className={styles.jobMeta}>Reverie — Hybrid &nbsp;|&nbsp; May 2021 – Mar 2022</div>
              <ul className={styles.list}>
                <li>Installed and supported endpoint devices across macOS and Windows platforms for new hires and departing staff.</li>
                <li>Assisted with Salesforce access and activity logging; managed user imaging, backups, and account provisioning.</li>
                <li>Resolved IT tickets within the ITIL framework, prioritizing quick turnaround and thorough documentation.</li>
              </ul>
            </div>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionTitle}>EDUCATION</div>
            <div className={styles.sectionLine} />
            <ul className={styles.list}>
              <li>PerScholas — IT Support &amp; Systems Administration</li>
              <li>Western Governors University — B.S. Software Engineering</li>
            </ul>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionTitle}>ADDITIONAL DETAILS</div>
            <div className={styles.sectionLine} />
            <ul className={styles.list}>
              <li><strong>Availability:</strong> Available for evenings, weekends, and holidays – including on-call Saturdays &amp; Sundays (EST hours)</li>
              <li><strong>Languages:</strong> English (Fluent), Arabic (Conversational)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
