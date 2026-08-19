// Крошечный синтезатор интерфейсных звуков (WebAudio).
// Инициализируется лениво — после первого жеста пользователя.

let ctx: AudioContext | null = null;
let muted = false;

export function setMuted(m: boolean) {
  muted = m;
}
export function isMuted() {
  return muted;
}

function ac(): AudioContext | null {
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(
  freq: number,
  dur: number,
  gain: number,
  type: OscillatorType = "square",
  delay = 0,
  slideTo?: number
) {
  if (muted) return;
  const c = ac();
  if (!c) return;
  try {
    const t0 = c.currentTime + delay;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.03);
  } catch {
    /* без звука */
  }
}

export const sfx = {
  hover: () => tone(1900, 0.028, 0.012, "square"),
  click: () => {
    tone(340, 0.05, 0.045, "square");
    tone(120, 0.09, 0.05, "sine");
  },
  open: () => {
    tone(420, 0.09, 0.04, "sine");
    tone(660, 0.12, 0.035, "sine", 0.06);
  },
  close: () => {
    tone(520, 0.09, 0.035, "sine");
    tone(330, 0.12, 0.035, "sine", 0.05);
  },
  tab: () => tone(1200, 0.045, 0.02, "square", 0, 900),
  error: () => {
    tone(180, 0.16, 0.05, "sawtooth");
    tone(140, 0.2, 0.045, "sawtooth", 0.1);
  },
  found: () => {
    tone(523, 0.14, 0.05, "sine");
    tone(659, 0.14, 0.05, "sine", 0.12);
    tone(784, 0.24, 0.055, "sine", 0.24);
  },
  tick: () => tone(900, 0.03, 0.02, "square"),
};
