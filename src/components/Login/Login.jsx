import React, { useState } from 'react';
import styles from './Login.module.css';

export default function Login({ onLogin }) {
  const [clicked, setClicked] = useState(false);

  const handleLogin = () => {
    setClicked(true);
    setTimeout(onLogin, 800);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') handleLogin();
  };

  return (
    <div className={styles.screen}>
      <div className={styles.topBar} />

      <div className={styles.content}>
        {/* Left: branding */}
        <div className={styles.left}>
          <img src="/icons/win97-logo.svg" alt="Windows 97" className={styles.brandLogo} />
          <div className={styles.brandText}>
            <span className={styles.brandWindows}>Windows</span>
            <span className={styles.brand97}>97</span>
          </div>
          <span className={styles.brandSub}>Portfolio Edition</span>
        </div>

        {/* Vertical divider */}
        <div className={styles.vDivider} />

        {/* Right: user */}
        <div className={styles.right}>
          <p className={styles.instruction}>To begin, click on Taqee Moore to log in</p>

          <button
            className={`${styles.userBtn} ${clicked ? styles.userBtnActive : ''}`}
            onClick={handleLogin}
            onKeyDown={handleKey}
          >
            <div className={styles.avatar}>
              <img src="/icons/user-avatar.svg" alt="Taqee Moore" className={styles.avatarImg} />
            </div>
            <div className={styles.userInfo}>
              <span className={styles.userName}>Taqee Moore</span>
              <span className={styles.userTitle}>IT Professional &amp; Web Developer</span>
            </div>
          </button>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <button className={styles.bottomBtn} onClick={() => window.location.reload()}>
          <img src="/icons/shutdown.svg" alt="" className={styles.bottomBtnIcon} />
          Restart
        </button>
        <span className={styles.bottomRight}>Click to explore the portfolio</span>
      </div>
    </div>
  );
}
