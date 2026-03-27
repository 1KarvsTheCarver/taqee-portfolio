import React from 'react';
import styles from './Desktop.module.css';
import Taskbar from '../Taskbar/Taskbar';
import Window from '../Window/Window';
import { useWindowManager } from '../../hooks/useWindowManager';
import AboutMe from '../apps/AboutMe/AboutMe';
import Projects from '../apps/Projects/Projects';
import ContactMe from '../apps/ContactMe/ContactMe';
import CommandPrompt from '../apps/CommandPrompt/CommandPrompt';
import Resume from '../apps/Resume/Resume';

const DESKTOP_ICONS = [
  { id: 'aboutme',  icon: '/icons/about.svg',    label: 'About Me' },
  { id: 'resume',   icon: '/icons/resume.svg',    label: 'My Resume' },
  { id: 'projects', icon: '/icons/projects.svg',  label: 'My Projects' },
  { id: 'contact',  icon: '/icons/contact.svg',   label: 'Contact Me' },
];

const APP_TITLES = {
  aboutme:  'About Me — Taqee Moore',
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

const APP_COMPONENTS = {
  aboutme:  <AboutMe />,
  projects: <Projects />,
  contact:  <ContactMe />,
  terminal: <CommandPrompt />,
  resume:   <Resume />,
};

export default function Desktop({ onLogout }) {
  const { windows, openWindow, closeWindow, minimizeWindow, toggleMaximize, focusWindow, moveWindow, resizeWindow } = useWindowManager();
  const [selected, setSelected] = React.useState(null);

  return (
    <div className={styles.desktop} onClick={() => setSelected(null)}>
      {/* Win97 Logo Watermark */}
      <div className={styles.logoWatermark}>
        <img src="/icons/win97-logo.svg" alt="" className={styles.logoWatermarkImg} />
        <div className={styles.logoWatermarkText}>
          <span className={styles.logoWatermarkMicrosoft}>Moore&#174;</span>
          <div className={styles.logoWatermarkWindows}>
            Windows<span className={styles.logoWatermark97}>97</span>
          </div>
        </div>
      </div>

      {/* Desktop Icons */}
      <div className={styles.icons}>
        {DESKTOP_ICONS.map(icon => (
          <button
            key={icon.id}
            className={`${styles.icon} ${selected === icon.id ? styles.iconSelected : ''}`}
            onClick={(e) => { e.stopPropagation(); setSelected(icon.id); }}
            onDoubleClick={() => openWindow(icon.id)}
          >
            <img src={icon.icon} alt="" className={styles.iconImg} />
            <span className={styles.iconLabel}>{icon.label}</span>
          </button>
        ))}
      </div>

      {/* Windows */}
      {Object.values(windows).map(win => (
        <Window
          key={win.id}
          win={win}
          title={APP_TITLES[win.id] || win.id}
          icon={APP_ICONS[win.id]}
          onClose={closeWindow}
          onMinimize={minimizeWindow}
          onMaximize={toggleMaximize}
          onFocus={focusWindow}
          onMove={moveWindow}
          onResize={resizeWindow}
        >
          {APP_COMPONENTS[win.id]}
        </Window>
      ))}

      {/* Taskbar */}
      <Taskbar
        windows={windows}
        onOpenWindow={openWindow}
        onFocusWindow={focusWindow}
        onMinimizeWindow={minimizeWindow}
      />
    </div>
  );
}
