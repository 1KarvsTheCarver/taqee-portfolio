import React from 'react';
import styles from './StartMenu.module.css';

const LEFT_ITEMS = [
  { id: 'aboutme',  icon: '/icons/about.svg',    label: 'About Me',       sub: 'Who I am' },
  { id: 'projects', icon: '/icons/projects.svg',  label: 'My Projects',    sub: 'View my work' },
  { id: 'contact',  icon: '/icons/contact.svg',   label: 'Contact Me',     sub: 'Send a message' },
  { id: 'terminal', icon: '/icons/terminal.svg',  label: 'Command Prompt', sub: 'CLI interface' },
  { id: 'resume',   icon: '/icons/resume.svg',    label: 'My Resume',      sub: 'Download PDF' },
];

const RIGHT_ITEMS = [
  { label: 'LinkedIn',   icon: '/icons/linkedin.svg',  href: 'https://www.linkedin.com/in/taqee-moore-241956151/' },
  { label: 'GitHub',     icon: '/icons/github.svg',    href: 'https://github.com/1KarvsTheCarver' },
];

export default function StartMenu({ onOpen, onClose }) {
  return (
    <div className={styles.menu} data-startmenu="true">
      {/* Banner */}
      <div className={styles.banner}>
        <span className={styles.bannerBold}>Taqee</span>
        <span className={styles.bannerLight}> Moore</span>
      </div>

      <div className={styles.body}>
        {/* Left panel */}
        <div className={styles.left}>
          {LEFT_ITEMS.map(item => (
            <button
              key={item.id}
              className={styles.leftItem}
              onClick={() => onOpen(item.id)}
            >
              <img src={item.icon} alt="" className={styles.leftIcon} />
              <div className={styles.leftText}>
                <span className={styles.leftLabel}>{item.label}</span>
                {item.sub && <span className={styles.leftSub}>{item.sub}</span>}
              </div>
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Right panel */}
        <div className={styles.right}>
          {RIGHT_ITEMS.map(item => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.rightItem}
              onClick={onClose}
            >
              <img src={item.icon} alt="" className={styles.rightIcon} />
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <button className={styles.footerBtn} onClick={onClose}>
          <img src="/icons/logoff.svg" alt="" className={styles.footerIcon} />
          Log Off
        </button>
        <button className={styles.footerBtn} onClick={() => window.location.reload()}>
          <img src="/icons/shutdown.svg" alt="" className={styles.footerIcon} />
          Shut Down
        </button>
      </div>
    </div>
  );
}
