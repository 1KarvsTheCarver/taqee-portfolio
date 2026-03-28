import React, { useState } from 'react';
import styles from './Projects.module.css';

const PROJECTS = [
  {
    id: 'accountability',
    icon: '/icons/projects.svg',
    name: 'Digital Accountability App',
    type: 'Mobile App — React Native',
    date: '2026',
    status: 'WIP',
    desc: 'Cross-platform mobile app built with React Native, Expo, Firebase, and Stripe. Features daily check-ins, streak counters, a coach review flow, faith-based accountability support, and screen time tracking. MVP nearly complete.',
    tags: ['React Native', 'Expo', 'Firebase', 'Stripe', 'iOS', 'Android'],
    url: null,
  },
  {
    id: 'shujaa',
    icon: '/icons/projects.svg',
    name: 'Shujaa Collective Store',
    type: 'Shopify E-Commerce',
    date: '2025',
    status: null,
    desc: 'Developed and currently manage a live Shopify e-commerce storefront for a social media content creator brand. Handles Printify product integration, catalog management, and full storefront configuration.',
    tags: ['Shopify', 'Printify', 'E-Commerce', 'Product Management'],
    url: 'https://shujaacollective.store',
  },
  {
    id: 'helmbots',
    icon: '/icons/projects.svg',
    name: 'Telegram Whisper',
    type: 'Bot Development',
    date: '2025',
    status: null,
    desc: 'Contributed to the build of Telegram Whisper, a Telegram bot application developed in collaboration with the Helm Bots team. Built using VS Code and Claude Code, with hands-on contributions to the codebase alongside QA testing and project coordination.',
    tags: ['Telegram', 'Bot Development', 'Claude Code', 'VS Code'],
    url: null,
  },
  {
    id: 'tasktracker',
    icon: '/icons/projects.svg',
    name: 'Personal Task & Budget Tracker',
    type: 'Full-Stack — ASP.NET Core / C#',
    date: '2026',
    status: null,
    desc: 'Full-stack web app for managing tasks and tracking associated costs. Features task CRUD with priority and due dates, multi-line budget tracking (labor, materials, software, travel), AJAX live search, overdue detection, and a summary dashboard. Built with N-tier architecture, Repository pattern, stored procedures, and full unit test coverage.',
    tags: ['C#', '.NET 10', 'ASP.NET Core MVC', 'Entity Framework', 'SQL Server', 'xUnit'],
    url: null,
  },
  {
    id: 'pirate-portfolio',
    icon: '/icons/projects.svg',
    name: 'Pirate Map Portfolio',
    type: 'React / Creative Frontend',
    date: '2025',
    status: null,
    desc: 'Interactive portfolio built as an AI-generated parchment map with a 3D storybook opening sequence. Six themed location panels reveal different career sections using GSAP animations and parallax effects.',
    tags: ['React', 'GSAP', 'Vite', 'Howler.js', 'AI-Augmented'],
    url: null,
  },
  {
    id: 'portfolio',
    icon: '/icons/about.svg',
    name: 'This Portfolio (Win97 OS)',
    type: 'React / Frontend',
    date: '2025',
    status: null,
    desc: 'Built a full Windows 97-inspired interactive portfolio as a web application. Features a working window manager, draggable/resizable windows, boot sequence, login screen, Start Menu, and multiple apps.',
    tags: ['React', 'CSS Modules', 'Vite', 'JavaScript'],
    url: null,
  },
];

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const sel = PROJECTS.find(p => p.id === selected);

  return (
    <div className={styles.root}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <span className={styles.toolbarText}>My Projects — {PROJECTS.length} item(s)</span>
      </div>

      <div className={styles.body}>
        {/* File list */}
        <div className={styles.filePane}>
          {PROJECTS.map(p => (
            <button
              key={p.id}
              className={`${styles.fileRow} ${selected === p.id ? styles.fileRowSelected : ''}`}
              onClick={() => setSelected(p.id)}
              onDoubleClick={() => p.url && window.open(p.url, '_blank', 'noopener,noreferrer')}
            >
              <img src={p.icon} alt="" className={styles.fileIcon} />
              <span className={styles.fileName}>{p.name}{p.status === 'WIP' && <span className={styles.wipBadge}> [WIP]</span>}</span>
              <span className={styles.fileType}>{p.type}</span>
              <span className={styles.fileDate}>{p.date}</span>
            </button>
          ))}
        </div>

        {/* Detail panel */}
        <div className={styles.detailPane}>
          {sel ? (
            <>
              <img src={sel.icon} alt="" className={styles.detailIcon} />
              <div className={styles.detailName}>{sel.name}</div>
              <div className={styles.detailType}>{sel.type}{sel.status === 'WIP' && <span className={styles.wipBadge}> — Work In Progress</span>}</div>
              <div className={styles.detailSeparator} />
              <div className={styles.detailDesc}>{sel.desc}</div>
              <div className={styles.detailTags}>
                {sel.tags.map(t => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
              {sel.url && (
                <a
                  href={sel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.openBtn}
                >
                  Open Project ▶
                </a>
              )}
            </>
          ) : (
            <div className={styles.detailEmpty}>Select a project to view details</div>
          )}
        </div>
      </div>

      <div className={styles.statusBar}>
        <span>{sel ? sel.name : `${PROJECTS.length} object(s)`}</span>
      </div>
    </div>
  );
}
