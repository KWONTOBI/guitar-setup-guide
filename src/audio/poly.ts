// 폴리 튜닝: 개방현을 한꺼번에 쳤을 때 줄마다 음이 얼마나 벗어났는지 찾아요.
// 약 2초 동안의 소리를 주파수별로 나눠(FFT), 줄마다 기대하는 음 근처에서 가장 센 봉우리를 찾습니다.
// 다른 줄의 배음과 겹치는 자리는 건너뛰어 서로 헷갈리지 않게 해요.

const TARGET_RATE = 8000;
const SPAN_CENTS = 60; // 기대 음에서 위아래로 찾는 범위
const MIN_SECONDS = 0.9; // 새로 친 뒤 이만큼 모이면 첫 결과를 내요
const ONSET_RATIO = 2.5; // 소리가 갑자기 이만큼 커지면 새로 친 것으로 봐요

export interface PolyString {
  /** 기대 음과의 차이(센트). 범위를 넘으면 ±SPAN_CENTS 근처 */
  cents: number;
  /** 범위 끝에 걸렸는지 (많이 벗어남) */
  far: boolean;
}

function fft(re: Float64Array, im: Float64Array) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      [re[i], re[j]] = [re[j], re[i]];
      [im[i], im[j]] = [im[j], im[i]];
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (-2 * Math.PI) / len;
    const wr = Math.cos(ang);
    const wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1;
      let ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const a = i + k;
        const b = a + len / 2;
        const tr = re[b] * cr - im[b] * ci;
        const ti = re[b] * ci + im[b] * cr;
        re[b] = re[a] - tr;
        im[b] = im[a] - ti;
        re[a] += tr;
        im[a] += ti;
        const nr = cr * wr - ci * wi;
        ci = cr * wi + ci * wr;
        cr = nr;
      }
    }
  }
}

const ratio = (c: number) => 2 ** (c / 1200);

let winCache: Float64Array | null = null;
function hann(n: number) {
  if (winCache?.length !== n) {
    winCache = new Float64Array(n);
    for (let i = 0; i < n; i++) winCache[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (n - 1));
  }
  return winCache;
}

export class PolyAnalyzer {
  private ring: Float32Array | null = null;
  private write = 0;
  private filled = 0;
  private rate = 0;
  private history: (number | null)[][] = [];
  private seconds: number;
  /** 마지막으로 새로 친 뒤 모인 샘플 수 */
  private sinceOnset = 0;
  private env = 0;

  constructor(seconds = 2.1) {
    this.seconds = seconds;
  }

  reset() {
    this.ring = null;
    this.write = 0;
    this.filled = 0;
    this.sinceOnset = 0;
    this.env = 0;
    this.history = [];
  }

  /** 맞출 음이 바뀌었을 때 이전 결과를 잊어요 */
  clearHistory() {
    this.history = [];
  }

  push(chunk: Float32Array, sampleRate: number) {
    const size = Math.round(sampleRate * this.seconds);
    if (!this.ring || this.rate !== sampleRate) {
      this.ring = new Float32Array(size);
      this.rate = sampleRate;
      this.write = 0;
      this.filled = 0;
      this.sinceOnset = 0;
    }
    const r = this.ring;
    let sq = 0;
    for (let i = 0; i < chunk.length; i++) {
      r[this.write] = chunk[i];
      this.write = (this.write + 1) % r.length;
      sq += chunk[i] * chunk[i];
    }
    this.filled = Math.min(r.length, this.filled + chunk.length);
    // 줄을 새로 치면 그 전 소리와 섞이지 않게 새 소리만 분석해요
    const level = Math.sqrt(sq / Math.max(1, chunk.length));
    if (level > 0.01 && level > this.env * ONSET_RATIO) {
      this.sinceOnset = chunk.length;
      this.history = [];
    } else {
      this.sinceOnset = Math.min(r.length, this.sinceOnset + chunk.length);
    }
    const k = Math.min(1, chunk.length / (sampleRate * 0.15));
    this.env += (level - this.env) * k;
  }

  /**
   * @param targets 줄마다 기대하는 기본음(Hz), 낮은 줄부터
   * @returns 준비가 안 됐으면 null. 줄 소리를 못 찾으면 그 줄은 null
   */
  analyze(targets: number[]): { level: number; strings: (PolyString | null)[] } | null {
    const r = this.ring;
    if (!r) return null;
    const usable = Math.min(this.filled, this.sinceOnset);
    if (usable < this.rate * MIN_SECONDS) return null;
    const factor = Math.max(1, Math.floor(this.rate / TARGET_RATE));
    const fs = this.rate / factor;
    let n = 1;
    while (n * 2 <= Math.floor(usable / factor)) n *= 2;

    // 가장 최근 n개를 시간 순서대로, 평균을 내며 줄여서 가져와요
    const re = new Float64Array(n);
    const im = new Float64Array(n);
    const startRaw = (this.write - n * factor + r.length * 2) % r.length;
    let sq = 0;
    const win = hann(n);
    const len = r.length;
    let pos = startRaw;
    for (let i = 0; i < n; i++) {
      let s = 0;
      for (let j = 0; j < factor; j++) {
        s += r[pos];
        pos = pos + 1 === len ? 0 : pos + 1;
      }
      s /= factor;
      sq += s * s;
      re[i] = s * win[i];
    }
    const level = Math.sqrt(sq / n);
    if (level < 0.004) {
      this.history = [];
      return { level, strings: targets.map(() => null) };
    }
    fft(re, im);
    const half = n / 2;
    const mag = new Float64Array(half);
    for (let k = 0; k < half; k++) mag[k] = Math.sqrt(re[k] * re[k] + im[k] * im[k]) + 1e-12;
    const df = fs / n;

    // 잡음 바닥: 40~1200Hz 크기의 중앙값
    const band = Array.from(mag.subarray(Math.floor(40 / df), Math.min(half, Math.ceil(1200 / df)))).sort((a, b) => a - b);
    const floor = band[Math.floor(band.length / 2)] ?? 1e-9;

    const H = [1, 2, 3];
    const near = (a: number, b: number) => Math.abs(1200 * Math.log2(a / b)) < SPAN_CENTS;

    const result = targets.map((f, si) => {
      const ests: { cents: number; w: number; far: boolean }[] = [];
      const usable = H.filter((h) => {
        const c = h * f;
        if (c > fs * 0.45) return false;
        return !targets.some((g, gi) => gi !== si && H.some((h2) => near(c, h2 * g)));
      });
      for (const h of usable.length ? usable : [1]) {
        const center = h * f;
        const lo = Math.max(1, Math.ceil((center / ratio(SPAN_CENTS)) / df));
        const hi = Math.min(half - 2, Math.floor((center * ratio(SPAN_CENTS)) / df));
        let k = -1;
        let best = 0;
        for (let i = lo; i <= hi; i++) {
          if (mag[i] > best && mag[i] >= mag[i - 1] && mag[i] >= mag[i + 1]) {
            best = mag[i];
            k = i;
          }
        }
        if (k < 0 || best < floor * 10) continue;
        const a = Math.log(mag[k - 1]);
        const b = Math.log(mag[k]);
        const c = Math.log(mag[k + 1]);
        const den = a - 2 * b + c;
        const p = den !== 0 ? (0.5 * (a - c)) / den : 0;
        const cents = 1200 * Math.log2(((k + p) * df) / center);
        ests.push({ cents, w: best, far: Math.abs(cents) > SPAN_CENTS - 8 });
      }
      if (!ests.length) return null;
      const w = ests.reduce((s, e) => s + e.w, 0);
      return { cents: ests.reduce((s, e) => s + e.cents * e.w, 0) / w, far: ests.every((e) => e.far) };
    });

    // 최근 3번 결과의 중앙값으로 흔들림을 줄여요
    this.history = [...this.history, result.map((x) => (x ? x.cents : null))].slice(-3);
    const strings = result.map((x, i) => {
      if (!x) return null;
      const vals = this.history.map((h) => h[i]).filter((v): v is number => v !== null).sort((a, b) => a - b);
      return { cents: vals[Math.floor(vals.length / 2)], far: x.far };
    });
    return { level, strings };
  }
}
