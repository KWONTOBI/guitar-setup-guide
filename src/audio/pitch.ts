// 마이크 소리에서 음높이(Hz)를 찾습니다. (YIN 알고리즘)
// 기타·베이스 기음은 30~1000Hz라서 약 12kHz로 줄여 계산량을 낮춥니다.

export interface PitchResult {
  hz: number;
  /** 0~1, 클수록 확실 */
  clarity: number;
}

/** 평균을 내며 샘플 수를 줄입니다 (간단한 저역 통과 겸용) */
export function downsample(input: Float32Array, factor: number): Float32Array {
  if (factor <= 1) return input;
  const n = Math.floor(input.length / factor);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let j = 0; j < factor; j++) s += input[i * factor + j];
    out[i] = s / factor;
  }
  return out;
}

export function rms(x: Float32Array): number {
  let s = 0;
  for (let i = 0; i < x.length; i++) s += x[i] * x[i];
  return Math.sqrt(s / Math.max(1, x.length));
}

/**
 * YIN: 신호를 자기 자신과 어긋나게 겹쳐 가장 잘 맞는 주기를 찾습니다.
 * @param x 모노 샘플
 * @param sampleRate x의 샘플레이트
 */
export function yin(x: Float32Array, sampleRate: number, minHz = 30, maxHz = 1100, threshold = 0.12): PitchResult | null {
  const tauMin = Math.max(2, Math.floor(sampleRate / maxHz));
  const tauMax = Math.min(Math.floor(sampleRate / minHz), Math.floor(x.length / 2));
  const w = x.length - tauMax;
  if (tauMax <= tauMin || w < tauMax) return null;

  const d = new Float32Array(tauMax + 1);
  for (let tau = 1; tau <= tauMax; tau++) {
    let s = 0;
    for (let i = 0; i < w; i++) {
      const diff = x[i] - x[i + tau];
      s += diff * diff;
    }
    d[tau] = s;
  }
  // 누적 평균으로 나눈 차이 함수 (CMNDF)
  const c = new Float32Array(tauMax + 1);
  c[0] = 1;
  let run = 0;
  for (let tau = 1; tau <= tauMax; tau++) {
    run += d[tau];
    c[tau] = run === 0 ? 1 : (d[tau] * tau) / run;
  }

  let best = -1;
  for (let tau = tauMin; tau <= tauMax; tau++) {
    if (c[tau] < threshold) {
      while (tau + 1 <= tauMax && c[tau + 1] < c[tau]) tau++;
      best = tau;
      break;
    }
  }
  if (best < 0) {
    // 기준을 넘는 곳이 없으면 가장 낮은 지점 (확실도 낮음)
    let min = Infinity;
    for (let tau = tauMin; tau <= tauMax; tau++) {
      if (c[tau] < min) {
        min = c[tau];
        best = tau;
      }
    }
    if (min > 0.35) return null;
  }

  // 포물선 보간으로 소수점 아래 주기까지
  let t = best;
  if (best > 1 && best < tauMax) {
    const a = c[best - 1];
    const b = c[best];
    const e = c[best + 1];
    const den = a + e - 2 * b;
    if (den !== 0) t = best + (a - e) / (2 * den);
  }
  return { hz: sampleRate / t, clarity: 1 - c[best] };
}

export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

/** 주파수 → 가장 가까운 음 이름, 옥타브, 센트 */
export function noteOf(hz: number, a4 = 440) {
  const midiFloat = 69 + 12 * Math.log2(hz / a4);
  const midi = Math.round(midiFloat);
  const cents = Math.round((midiFloat - midi) * 100);
  return { midi, name: NOTE_NAMES[((midi % 12) + 12) % 12], octave: Math.floor(midi / 12) - 1, cents };
}

export function midiToHz(midi: number, a4 = 440) {
  return a4 * 2 ** ((midi - 69) / 12);
}

/** 두 주파수 사이 센트 */
export function centsBetween(hz: number, target: number) {
  return 1200 * Math.log2(hz / target);
}
