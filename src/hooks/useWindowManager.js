import { useState, useCallback } from 'react';

let nextZIndex = 100;

const DEFAULT_SIZES = {
  aboutme:    { w: 560, h: 520 },
  projects:   { w: 620, h: 460 },
  contact:    { w: 420, h: 380 },
  terminal:   { w: 560, h: 380 },
  resume:     { w: 540, h: 480 },
};

const DEFAULT_POSITIONS = () => ({
  aboutme:  { x: 60,  y: 40  },
  projects: { x: 120, y: 60  },
  contact:  { x: 180, y: 80  },
  terminal: { x: 100, y: 100 },
  resume:   { x: 140, y: 50  },
});

export function useWindowManager() {
  const [windows, setWindows] = useState({});

  const openWindow = useCallback((id) => {
    setWindows(prev => {
      if (prev[id]) {
        // Already exists — unminimize and bring to front
        return {
          ...prev,
          [id]: { ...prev[id], minimized: false, zIndex: ++nextZIndex }
        };
      }
      const pos = DEFAULT_POSITIONS()[id] || { x: 80 + Object.keys(prev).length * 20, y: 60 + Object.keys(prev).length * 20 };
      const size = DEFAULT_SIZES[id] || { w: 500, h: 400 };
      return {
        ...prev,
        [id]: {
          id,
          x: pos.x, y: pos.y,
          w: size.w, h: size.h,
          minimized: false,
          maximized: false,
          zIndex: ++nextZIndex,
        }
      };
    });
  }, []);

  const closeWindow = useCallback((id) => {
    setWindows(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const minimizeWindow = useCallback((id) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], minimized: true }
    }));
  }, []);

  const toggleMaximize = useCallback((id) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], maximized: !prev[id].maximized }
    }));
  }, []);

  const focusWindow = useCallback((id) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], zIndex: ++nextZIndex }
    }));
  }, []);

  const moveWindow = useCallback((id, x, y) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], x, y }
    }));
  }, []);

  const resizeWindow = useCallback((id, w, h) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], w: Math.max(200, w), h: Math.max(120, h) }
    }));
  }, []);

  return { windows, openWindow, closeWindow, minimizeWindow, toggleMaximize, focusWindow, moveWindow, resizeWindow };
}
