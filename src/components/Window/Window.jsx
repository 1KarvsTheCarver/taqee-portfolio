import React from 'react';
import { useDraggable } from '../../hooks/useDraggable';
import { useResizable } from '../../hooks/useResizable';
import styles from './Window.module.css';

export default function Window({ win, title, icon, onClose, onMinimize, onMaximize, onFocus, onMove, onResize, children }) {
  const { onMouseDown: dragStart } = useDraggable(
    (x, y) => onMove(win.id, x, y),
    () => onFocus(win.id)
  );

  const { onMouseDown: resizeStart } = useResizable(
    win,
    (w, h) => onResize(win.id, w, h),
    () => onFocus(win.id)
  );

  const style = win.maximized
    ? { position: 'fixed', top: 0, left: 0, width: '100vw', height: 'calc(100vh - 30px)', zIndex: win.zIndex }
    : {
        position: 'fixed',
        top: win.y,
        left: win.x,
        width: win.w,
        height: win.h,
        zIndex: win.zIndex,
        display: win.minimized ? 'none' : 'flex',
      };

  return (
    <div
      className={styles.window}
      style={style}
      data-window="true"
      onMouseDown={() => onFocus(win.id)}
    >
      {/* Title Bar */}
      <div className={styles.titleBar} onMouseDown={dragStart} onDoubleClick={() => onMaximize(win.id)}>
        {icon && <img src={icon} alt="" className={styles.titleIcon} draggable={false} />}
        <span className={styles.titleText}>{title}</span>
        <div className={styles.titleButtons}>
          <button className={`${styles.titleBtn} ${styles.minimize}`} onMouseDown={e => e.stopPropagation()} onClick={() => onMinimize(win.id)} title="Minimize">_</button>
          <button className={`${styles.titleBtn} ${styles.maximize}`} onMouseDown={e => e.stopPropagation()} onClick={() => onMaximize(win.id)} title="Maximize">{win.maximized ? '❐' : '□'}</button>
          <button className={`${styles.titleBtn} ${styles.close}`} onMouseDown={e => e.stopPropagation()} onClick={() => onClose(win.id)} title="Close">✕</button>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        {children}
      </div>

      {/* Resize Handles */}
      {!win.maximized && (
        <>
          <div className={`${styles.resize} ${styles.resizeE}`} onMouseDown={e => resizeStart(e, 'e')} />
          <div className={`${styles.resize} ${styles.resizeS}`} onMouseDown={e => resizeStart(e, 's')} />
          <div className={`${styles.resize} ${styles.resizeSE}`} onMouseDown={e => resizeStart(e, 'se')} />
        </>
      )}
    </div>
  );
}
