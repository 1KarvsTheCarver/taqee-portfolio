import { useRef, useCallback } from 'react';

export function useDraggable(onMove, onFocus) {
  const dragging = useRef(false);
  const startPos = useRef({ mx: 0, my: 0, wx: 0, wy: 0 });

  const onMouseDown = useCallback((e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    onFocus?.();
    dragging.current = true;
    startPos.current = {
      mx: e.clientX,
      my: e.clientY,
      wx: e.currentTarget.closest('[data-window]')?.offsetLeft ?? 0,
      wy: e.currentTarget.closest('[data-window]')?.offsetTop ?? 0,
    };

    const onMouseMove = (me) => {
      if (!dragging.current) return;
      const dx = me.clientX - startPos.current.mx;
      const dy = me.clientY - startPos.current.my;
      const newX = Math.max(0, startPos.current.wx + dx);
      const newY = Math.max(0, startPos.current.wy + dy);
      onMove(newX, newY);
    };

    const onMouseUp = () => {
      dragging.current = false;
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  }, [onMove, onFocus]);

  return { onMouseDown };
}
