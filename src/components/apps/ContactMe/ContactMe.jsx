import React, { useState, useRef } from 'react';
import styles from './ContactMe.module.css';

// Replace YOUR_FORM_ID with your Formspree form ID after signup at formspree.io
const FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORM_ID';

export default function ContactMe() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = 'Name is required';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Valid email required';
    if (!message.trim() || message.trim().length < 10) e.message = 'Message must be at least 10 characters';
    return e;
  };

  const handleSend = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
      });
      if (res.ok) {
        setStatus('success');
        setName(''); setEmail(''); setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const handleCancel = () => {
    setName(''); setEmail(''); setMessage('');
    setErrors({}); setStatus('idle');
  };

  return (
    <div className={styles.root}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <img src="/icons/contact.svg" alt="" className={styles.headerIcon} />
          <div>
            <div className={styles.headerTitle}>Send a Message</div>
            <div className={styles.headerSub}>Taqee Moore — 313-646-7526</div>
          </div>
        </div>

        <div className={styles.separator} />

        {status === 'success' ? (
          <div className={styles.successBox}>
            <div className={styles.successIcon}>✓</div>
            <div className={styles.successTitle}>Message Sent!</div>
            <div className={styles.successText}>Thanks for reaching out. I'll get back to you soon.</div>
            <button className={styles.btn} onClick={() => setStatus('idle')}>OK</button>
          </div>
        ) : (
          <div className={styles.form}>
            <div className={styles.field}>
              <label className={styles.label}>Name:</label>
              <input
                className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                maxLength={80}
                autoComplete="off"
              />
              {errors.name && <span className={styles.errorText}>{errors.name}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Email Address:</label>
              <input
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                maxLength={120}
                autoComplete="off"
              />
              {errors.email && <span className={styles.errorText}>{errors.email}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Message:</label>
              <textarea
                className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                value={message}
                onChange={e => setMessage(e.target.value)}
                maxLength={2000}
                rows={5}
              />
              {errors.message && <span className={styles.errorText}>{errors.message}</span>}
            </div>

            {status === 'error' && (
              <div className={styles.errorBox}>Failed to send. Please email directly: 1karvsthecarver@gmail.com</div>
            )}

            <div className={styles.separator} />

            <div className={styles.btnRow}>
              <button
                className={`${styles.btn} ${styles.btnPrimary}`}
                onClick={handleSend}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending...' : 'Send'}
              </button>
              <button className={styles.btn} onClick={handleCancel} disabled={status === 'sending'}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
