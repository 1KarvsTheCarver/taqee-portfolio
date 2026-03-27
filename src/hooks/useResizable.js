import { useCallback } from 'react';

export function useResizable(winData, onResize, onFocus) {
  const onMouseDown = useCallback((e, direction) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    onFocus?.();

    const startX = e.clientX;
    const startY = e.clientY;
    const startW = winData.w;
    const startH = winData.h;

    const onMouseMove = (me) => {
      const dx = me.clientX - startX;
      const dy = me.clientY - startY;
      let newW = startW;
      let newH = startH;

      if (direction.includes('e')) newW = startW + dx;
      if (direction.includes('s')) newH = startH + dy;
      if (direction.includes('w')) newW = startW - dx;
      if (direction.includes('n')) newH = startH - dy;

      onResize(Math.max(200, newW), Math.max(120, newH));
    };

    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  }, [winData, onResize, onFocus]);

  return { onMouseDown };
}
