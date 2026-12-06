import { downsample, rms, yin } from './pitch';

const TARGET_RATE = 12000; // 계산용 샘플레이트
const ANALYZE_EVERY_S = 0.08;

/** 마이크 조각을 모아 일정 간격으로 음높이를 계산합니다 (iOS·Android·웹 공용) */
export class PitchTracker {
  private ring: Float32Array | null = null;
  private filled = 0;
  private last = -1;
  private recent: number[] = [];

  constructor(private seconds: number) {}

  reset() {
    this.ring = null;
    this.filled = 0;
    this.last = -1;
    this.recent = [];
  }

  /** 새 조각을 넣고, 계산할 때가 되면 결과를 돌려줍니다 */
  push(chunk: Float32Array, sampleRate: number, timestamp: number): { hz: number | null; level: number } | undefined {
    const size = Math.round(sampleRate * this.seconds);
    if (!this.ring || this.ring.length !== size) {
      this.ring = new Float32Array(size);
      this.filled = 0;
    }
    const r = this.ring;
    if (chunk.length >= r.length) r.set(chunk.subarray(chunk.length - r.length));
    else {
      r.copyWithin(0, chunk.length);
      r.set(chunk, r.length - chunk.length);
    }
    this.filled = Math.min(r.length, this.filled + chunk.length);
    if (this.filled < r.length || timestamp - this.last < ANALYZE_EVERY_S) return undefined;
    this.last = timestamp;

    const factor = Math.max(1, Math.round(sampleRate / TARGET_RATE));
    const x = downsample(r, factor);
    const level = rms(x);
    if (level < 0.006) {
      this.recent = [];
      return { hz: null, level };
    }
    const p = yin(x, sampleRate / factor);
    if (!p || p.clarity < 0.8) return undefined;
    // 최근 값의 중앙값으로 흔들림을 줄임
    this.recent = [...this.recent, p.hz].slice(-5);
    const sorted = [...this.recent].sort((a, b) => a - b);
    return { hz: sorted[Math.floor(sorted.length / 2)], level };
  }
}

export type TunerStatus = 'idle' | 'listening' | 'denied' | 'error';
