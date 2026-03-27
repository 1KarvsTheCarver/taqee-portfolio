import React, { useState, useRef, useEffect } from 'react';
import styles from './CommandPrompt.module.css';

const PROMPT = 'C:\\TAQEE>';

const COMMANDS = {
  help: () => [
    'Available commands:',
    '  whoami    — About Taqee Moore',
    '  skills    — List technical skills',
    '  exp       — Work experience',
    '  certs     — Certifications',
    '  contact   — Contact information',
    '  projects  — View projects',
    '  clear     — Clear the terminal',
    '  help      — Show this message',
  ],
  whoami: () => [
    'Taqee Moore',
    'IT Support Professional & Freelance Web Developer',
    '4+ years experience in MSP, help desk, and web development.',
    'Currently pursuing B.S. Software Engineering at WGU.',
    'Languages: English (Fluent), Arabic (Conversational)',
  ],
  skills: () => [
    'Technical Skills:',
    '  [IT]     Tier 1-2 Help Desk, Ticketing, Escalation',
    '  [CRM]    ServiceNow, ConnectWise, Salesforce, Jira',
    '  [Cloud]  Microsoft 365, Azure AD, Okta IAM, Google Workspace',
    '  [Dev]    Shopify, Printify, Telegram Bot, HTML/CSS/JS',
    '  [OS]     Windows 7/10/11, macOS, iOS, Android',
    '  [Tools]  Teams, Zoom, Slack, Cisco VPN',
  ],
  exp: () => [
    'Work Experience:',
    '',
    '  Freelance Web Developer & Digital Consultant',
    '  Self-Employed | Late 2025 — Present',
    '  Shopify store (shujaacollective.store), Helm Bots',
    '',
    '  IT Engineer — Offboarding & Access Management',
    '  Business System Solutions | Dec 2023 — Sept 2024',
    '  M365, Azure AD, ConnectWise, Cisco VPN',
    '',
    '  IT Support Specialist',
    '  GalaxE.Solutions | Aug 2022 — Nov 2023',
    '  Tier 1-2, ServiceNow, Okta SSO/MFA',
    '',
    '  Desktop Support Specialist',
    '  Reverie | May 2021 — Mar 2022',
    '  macOS/Windows endpoints, Salesforce, ITIL',
  ],
  certs: () => [
    'Certifications & Education:',
    '  [✓] CompTIA A+ Certified',
    '  [✓] Google IT Support Professional Certificate',
    '  [◌] WGU B.S. Software Engineering (In Progress)',
    '  [✓] PerScholas — IT Support & Systems Administration',
  ],
  contact: () => [
    'Contact Information:',
    '  Phone:   313-646-7526',
    '  Email:   1karvsthecarver@gmail.com',
    '  Avail:   Evenings, weekends, holidays, on-call',
  ],
  projects: () => [
    'Projects:',
    '  1. Shujaa Collective Store (shujaacollective.store)',
    '     Shopify + Printify e-commerce storefront',
    '',
    '  2. Helm Bots — Telegram App',
    '     Frontend/UI, QA, bot development coordination',
    '',
    '  3. This Portfolio (Win97 OS Theme)',
    '     React, CSS Modules, Vite',
  ],
};

const INIT_LINES = [
  'Microsoft(R) Windows 97',
  '(C)Copyright Microsoft Corp 1981-1997.',
  '',
  'Type HELP for available commands.',
  '',
];

export default function CommandPrompt() {
  const [lines, setLines] = useState(INIT_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [lines]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    const newLines = [...lines, `${PROMPT} ${input}`];

    if (cmd === 'clear') {
      setLines(INIT_LINES);
    } else if (cmd === '') {
      setLines([...newLines, '']);
    } else if (COMMANDS[cmd]) {
      setLines([...newLines, ...COMMANDS[cmd](), '']);
    } else {
      setLines([...newLines, `'${cmd}' is not recognized as an internal or external command.`, '']);
    }

    if (cmd) setHistory(h => [cmd, ...h].slice(0, 50));
    setHistIdx(-1);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setInput(history[next] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = histIdx - 1;
      if (next < 0) { setHistIdx(-1); setInput(''); }
      else { setHistIdx(next); setInput(history[next]); }
    }
  };

  return (
    <div className={styles.root} onClick={() => inputRef.current?.focus()}>
      <div className={styles.output}>
        {lines.map((l, i) => <div key={i} className={styles.line}>{l || '\u00a0'}</div>)}
        <div ref={endRef} />
      </div>
      <form className={styles.inputRow} onSubmit={handleSubmit}>
        <span className={styles.prompt}>{PROMPT}&nbsp;</span>
        <input
          ref={inputRef}
          className={styles.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          spellCheck={false}
          autoComplete="off"
          maxLength={200}
        />
      </form>
    </div>
  );
}
