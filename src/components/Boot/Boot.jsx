import React, { useEffect, useState } from 'react';
import styles from './Boot.module.css';

export default function Boot({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate chunky Win97-style loading bar
    const steps = [10, 25, 40, 55, 70, 82, 92, 100];
    let i = 0;
    const advance = () => {
      if (i >= steps.length) {
        setTimeout(onDone, 400);
        return;
      }
      setProgress(steps[i]);
      i++;
      setTimeout(advance, 380 + Math.random() * 200);
    };
    const timer = setTimeout(advance, 600);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className={styles.boot}>
      <div className={styles.center}>
        <div className={styles.logo}>
          <img src="/icons/win97-logo.svg" alt="" className={styles.logoImg} />
          <div className={styles.logoText}>
            <span className={styles.logoMicrosoft}>Microsoft</span>
            <span className={styles.logoWindows}>Windows<span className={styles.logo97}>97</span></span>
          </div>
        </div>

        <div className={styles.tagline}>Taqee Moore — IT Professional &amp; Web Developer</div>

        <div className={styles.barOuter}>
          <div className={styles.barInner} style={{ width: `${progress}%` }} />
        </div>

        <div className={styles.hint}>Press F11 for full screen experience</div>
      </div>

      <div className={styles.bottomText}>
        Copyright © 2025 Taqee Moore. All rights reserved.
      </div>
    </div>
  );
}
