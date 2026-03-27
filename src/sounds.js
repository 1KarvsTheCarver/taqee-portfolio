import { Howl } from 'howler';

// Sounds loaded lazily — only plays if files exist
const make = (src, volume = 0.5) => new Howl({ src, volume, preload: false });

const sounds = {
  startup: make(['/sounds/startup.mp3', '/sounds/startup.wav']),
  login:   make(['/sounds/login.mp3', '/sounds/login.wav']),
  click:   make(['/sounds/click.mp3', '/sounds/click.wav'], 0.3),
  error:   make(['/sounds/error.mp3', '/sounds/error.wav'], 0.4),
};

export const playSound = (name) => {
  try { sounds[name]?.play(); } catch { /* sounds optional */ }
};
