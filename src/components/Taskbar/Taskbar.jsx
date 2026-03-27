import React, { useState, useEffect } from 'react';
import StartMenu from '../StartMenu/StartMenu';
import styles from './Taskbar.module.css';

const APP_LABELS = {
  aboutme:  'About Me',
  projects: 'My Projects',
  contact:  'Contact Me',
  terminal: 'Command Prompt',
  resume:   'My Resume',
};

const APP_ICONS = {
  aboutme:  '/icons/about.svg',
  projects: '/icons/projects.svg',
  contact:  '/icons/contact.svg',
  terminal: '/icons/terminal.svg',
  resume:   '/icons/resume.svg',
};

export default function Taskbar({ windows, onOpenWindow, onFocusWindow, onMinimizeWindow }) {
  const [showStart, setShowStart] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const h = now.getHours();
      const m = now.getMinutes().toString().padStart(2, '0');
      const ampm = h >= 12 ? 'PM' : 'AM';
      setTime(`${h % 12 || 12}:${m} ${ampm}`);
    };
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);

  // Close start menu on outside click
  useEffect(() => {
    if (!showStart) return;
    const close = (e) => {
      if (!e.target.closest('[data-startmenu]') && !e.target.closest('[data-startbtn]')) {
        setShowStart(false);
      }
    };
    window.addEventListener('mousedown', close);
    return () => window.removeEventListener('mousedown', close);
  }, [showStart]);

  const openWindowList = Object.values(windows);

  return (
    <>
      {showStart && (
        <StartMenu
          onOpen={(id) => { onOpenWindow(id); setShowStart(false); }}
          onClose={() => setShowStart(false)}
        />
      )}
      <div className={styles.taskbar}>
        {/* Start Button */}
        <button
          className={`${styles.startBtn} ${showStart ? styles.startActive : ''}`}
          onClick={() => setShowStart(s => !s)}
          data-startbtn="true"
        >
          <img src="/icons/win97-logo.svg" alt="" className={styles.startLogo} />
          <span>Start</span>
        </button>

        <div className={styles.divider} />

        {/* Open Windows */}
        <div className={styles.windowBtns}>
          {openWindowList.map(win => (
            <button
              key={win.id}
              className={`${styles.windowBtn} ${!win.minimized ? styles.windowBtnActive : ''}`}
              onClick={() => {
                if (!win.minimized) {
                  onMinimizeWindow(win.id);
                } else {
                  onFocusWindow(win.id);
                  onMinimizeWindow(win.id); // toggle off minimize
                  // Actually open/unminimize via focus:
                  onOpenWindow(win.id);
                }
              }}
            >
              <img src={APP_ICONS[win.id] || '/icons/default.svg'} alt="" className={styles.windowBtnIcon} />
              <span className={styles.windowBtnLabel}>{APP_LABELS[win.id] || win.id}</span>
            </button>
          ))}
        </div>

        {/* System Tray */}
        <div className={styles.tray}>
          <img src="/icons/speaker.svg" alt="volume" className={styles.trayIcon} title="Volume" />
          <span className={styles.clock}>{time}</span>
        </div>
      </div>
    </>
  );
}
