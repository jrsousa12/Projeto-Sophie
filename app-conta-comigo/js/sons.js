// Sons e vibração ao responder (podem ser desligados em Ajustes).
import { A } from './ajustes.js';

let ctx = null;

function nota(freq, inicio, dur) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'sine';
  o.frequency.value = freq;
  const t = ctx.currentTime + inicio;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export function tocar(ok) {
  if (!A.sons) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ok) { nota(660, 0, 0.12); nota(880, 0.1, 0.18); }
    else { nota(300, 0, 0.16); nota(220, 0.14, 0.22); }
  } catch { /* sem áudio */ }
}

export function vibrar(ok) {
  if (A.vibrar && navigator.vibrate) navigator.vibrate(ok ? 30 : [60, 50, 60]);
}

// Acerto ou erro: som + vibração.
export function avisar(ok) {
  tocar(ok);
  vibrar(ok);
}
