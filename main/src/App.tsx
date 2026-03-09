import React, { useEffect, useMemo, useState } from 'react';
import { BackendSelector } from './components/BackendSelector';
import { SlideChat } from './components/SlideChat';
import { Avatar } from './components/Avatar';
import { targets, detectTargets } from './lib/api';
import { useVoiceTrigger } from './lib/voice';
import './styles/global.css';

export default function App() {
  const [open, setOpen] = useState(false);
  const [available, setAvailable] = useState<string[]>([]);
  const [mode, setMode] = useState<'ubuntu'|'termux'|'both'>('ubuntu');

  useEffect(() => { (async () => setAvailable(await detectTargets()))(); }, []);
  useVoiceTrigger(() => setOpen(true)); // say “llama chat” to open

  const status = useMemo((): { ubuntu: 'up'|'down', termux: 'up'|'down' } => {
    const up = new Set(available);
    return {
      ubuntu: up.has(targets.ubuntu) ? 'up' : 'down',
      termux: up.has(targets.termux) ? 'up' : 'down'
    };
  }, [available]);

  return (
    <div className="layout">
      <div className="smoke-bg" />
      <header className="topbar">
        <div className="brand">🔥 ForgeOS • Immersive</div>
        <div className="spacer" />
        <BackendSelector mode={mode} setMode={setMode} status={status} />
        <button className="btn ghost" onClick={() => setOpen(v => !v)}>
          {open ? 'Close Chat' : 'Open Chat'}
        </button>
      </header>

      <aside className="left-drawer">
        <Avatar />
        <div className="panel">
          <h3>Quick Actions</h3>
          <ul className="quick">
            <li>Press-and-hold anywhere for the App Palette</li>
            <li>Say “llama chat” to open chat</li>
            <li>Use Backend switch for Ubuntu/Termux/Both</li>
          </ul>
        </div>
      </aside>

      <main className="stage">
        <section className="cards">
          <div className="card">
            <h2>Status</h2>
            <p>Ubuntu: <b className={status.ubuntu}>{status.ubuntu}</b> @ 127.0.0.1:3000</p>
            <p>Termux: <b className={status.termux}>{status.termux}</b> @ 127.0.0.1:4000</p>
          </div>
          <div className="card">
            <h2>Broadcast Test</h2>
            <button className="btn" onClick={async () => {
              const r = await fetch('/api/ping', { method: 'POST', body: JSON.stringify({ t: Date.now(), mode }), headers: { 'Content-Type': 'application/json' }});
              alert('Sent /api/ping via local proxy idea.\nImplement server endpoints to receive.');
            }}>Send ping</button>
            <p>Wire your local servers to /health, /run, /update as needed.</p>
          </div>
        </section>
      </main>

      <SlideChat open={open} onClose={() => setOpen(false)} mode={mode} />
    </div>
  );
}
