export function useVoiceTrigger(onWord: () => void) {
  // Web Speech API (Chrome/Edge/Android). No-op if unavailable.
  // Say "llama chat" to open SlideChat.
  if (typeof window === 'undefined') return () => {};
  const w = window as any;
  const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!SR) return () => {};

  let rec: any;
  try {
    rec = new SR();
    rec.lang = 'en-US';
    rec.continuous = true;
    rec.interimResults = false;
    rec.onresult = (ev: any) => {
      const last = ev.results[ev.results.length - 1][0].transcript.toLowerCase();
      if (last.includes('llama chat') || last.includes('lama chat')) onWord();
    };
    rec.onerror = () => {};
    rec.onend = () => { try { rec.start(); } catch {} };
    setTimeout(() => { try { rec.start(); } catch {} }, 800);
  } catch {}
  return () => { try { rec && rec.stop(); } catch {} };
}
