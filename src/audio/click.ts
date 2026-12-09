// 메트로놈 소리 만들기: 한 마디(또는 몇 마디)를 통째로 소리 파일로 만들어 반복 재생해요.
// 클릭 위치를 샘플 단위로 박아 넣기 때문에 박자가 흔들리지 않아요.

export type ClickSound = 'wood' | 'beep' | 'cowbell' | 'stick';

/** 한 박을 몇 개로 나눠 칠지: 1 = 4분음표만, 2 = 8분, 3 = 셋잇단, 4 = 16분, 6 = 여섯잇단 */
export type Subdivision = 1 | 2 | 3 | 4 | 6;

export interface BarOptions {
  bpm: number;
  beats: number;
  sub: Subdivision;
  sound: ClickSound;
  accent: boolean;
  sampleRate?: number;
}

type Level = 'accent' | 'beat' | 'sub';

const VOLUME: Record<Level, number> = { accent: 1, beat: 0.72, sub: 0.38 };

/** 클릭 하나의 파형. t는 초, 돌려주는 값은 -1~1 */
function voice(sound: ClickSound, level: Level): { length: number; at: (t: number, noise: () => number) => number } {
  const up = level === 'accent';
  switch (sound) {
    case 'wood': {
      const f = up ? 1650 : level === 'beat' ? 1200 : 1000;
      return {
        length: 0.07,
        at: (t) => Math.sin(2 * Math.PI * f * t) * Math.exp(-t / 0.012) + 0.35 * Math.sin(2 * Math.PI * f * 2.7 * t) * Math.exp(-t / 0.005),
      };
    }
    case 'beep': {
      const f = up ? 1760 : level === 'beat' ? 880 : 660;
      const len = 0.05;
      return {
        length: len,
        at: (t) => {
          const env = Math.min(1, t / 0.003, (len - t) / 0.006);
          return Math.sin(2 * Math.PI * f * t) * Math.max(0, env);
        },
      };
    }
    case 'cowbell': {
      const k = up ? 1.25 : level === 'beat' ? 1 : 0.9;
      const f1 = 562 * k;
      const f2 = 845 * k;
      const sq = (f: number, t: number) => (Math.sin(2 * Math.PI * f * t) >= 0 ? 1 : -1);
      return {
        length: 0.18,
        at: (t) => 0.45 * (sq(f1, t) + sq(f2, t)) * (t < 0.01 ? Math.exp(-t / 0.02) : 0.6 * Math.exp(-t / 0.05)),
      };
    }
    case 'stick': {
      const f = up ? 4200 : level === 'beat' ? 3200 : 2600;
      return {
        length: 0.04,
        at: (t, noise) => 0.8 * noise() * Math.exp(-t / 0.003) + 0.6 * Math.sin(2 * Math.PI * f * t) * Math.exp(-t / 0.008),
      };
    }
  }
}

/** 마디 안에서 클릭이 나는 위치와 세기 */
export function clickPlan(beats: number, sub: Subdivision, accent: boolean): { pos: number; level: Level }[] {
  const out: { pos: number; level: Level }[] = [];
  for (let b = 0; b < beats; b++) {
    out.push({ pos: b, level: b === 0 && accent ? 'accent' : 'beat' });
    for (let j = 1; j < sub; j++) out.push({ pos: b + j / sub, level: 'sub' });
  }
  return out;
}

/** 한 마디 길이(초) */
export function barSeconds(bpm: number, beats: number) {
  return (beats * 60) / bpm;
}

/**
 * 반복 재생할 소리를 16비트 모노 샘플로 만들어요.
 * 너무 짧으면 반복할 때 끊길 수 있어서, 2초가 넘을 때까지 같은 마디를 이어 붙여요.
 */
export function renderLoop(o: BarOptions): { samples: Int16Array; sampleRate: number; bars: number } {
  const sr = o.sampleRate ?? 44100;
  const bar = barSeconds(o.bpm, o.beats);
  const bars = Math.max(1, Math.ceil(2 / bar));
  const total = Math.round(bar * bars * sr);
  const buf = new Float32Array(total);
  let seed = 12345;
  const noise = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return (seed / 0x7fffffff) * 2 - 1;
  };
  const beatLen = 60 / o.bpm;
  for (let m = 0; m < bars; m++) {
    for (const c of clickPlan(o.beats, o.sub, o.accent)) {
      const start = Math.round((m * bar + c.pos * beatLen) * sr);
      const v = voice(o.sound, c.level);
      const n = Math.min(Math.round(v.length * sr), total - start);
      const vol = VOLUME[c.level];
      for (let i = 0; i < n; i++) buf[start + i] += vol * v.at(i / sr, noise);
    }
  }
  let peak = 0;
  for (let i = 0; i < total; i++) peak = Math.max(peak, Math.abs(buf[i]));
  const gain = peak > 0 ? 0.9 / peak : 1;
  const samples = new Int16Array(total);
  for (let i = 0; i < total; i++) samples[i] = Math.round(Math.max(-1, Math.min(1, buf[i] * gain)) * 32767);
  return { samples, sampleRate: sr, bars };
}

/** 16비트 모노 샘플을 WAV 파일 바이트로 */
export function toWav(samples: Int16Array, sampleRate: number): Uint8Array {
  const data = samples.length * 2;
  const out = new Uint8Array(44 + data);
  const v = new DataView(out.buffer);
  const str = (o: number, s: string) => {
    for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i));
  };
  str(0, 'RIFF');
  v.setUint32(4, 36 + data, true);
  str(8, 'WAVE');
  str(12, 'fmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, sampleRate, true);
  v.setUint32(28, sampleRate * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  str(36, 'data');
  v.setUint32(40, data, true);
  for (let i = 0; i < samples.length; i++) v.setInt16(44 + i * 2, samples[i], true);
  return out;
}

/** 탭 템포: 최근 두드린 시각(ms)들로 BPM 계산. 2초 넘게 쉬면 새로 시작해요 */
export function tapTempo(taps: number[], now: number): { taps: number[]; bpm: number | null } {
  const kept = taps.length && now - taps[taps.length - 1] > 2000 ? [] : taps;
  const next = [...kept, now].slice(-6);
  if (next.length < 2) return { taps: next, bpm: null };
  const gaps = next.slice(1).map((t, i) => t - next[i]);
  const avg = gaps.reduce((a, b) => a + b, 0) / gaps.length;
  return { taps: next, bpm: Math.round(60000 / avg) };
}
