import React, { useState, useEffect } from 'react';
import './styles/win97.css';
import Boot from './components/Boot/Boot';
import Login from './components/Login/Login';
import Desktop from './components/Desktop/Desktop';
import { playSound } from './sounds';

// App state machine: boot → login → desktop
export default function App() {
  const [phase, setPhase] = useState('boot'); // 'boot' | 'login' | 'desktop'

  const handleBootDone = () => {
    setPhase('login');
  };

  const handleLogin = () => {
    playSound('login');
    setPhase('desktop');
  };

  const handleLogout = () => {
    setPhase('login');
  };

  return (
    <>
      {phase === 'boot'    && <Boot onDone={handleBootDone} />}
      {phase === 'login'   && <Login onLogin={handleLogin} />}
      {phase === 'desktop' && <Desktop onLogout={handleLogout} />}
    </>
  );
}
