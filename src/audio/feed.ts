import { PolyAnalyzer, type PolyString } from './poly';
import { PitchTracker } from './tracker';

const POLY_EVERY_S = 0.3;
const HOLD_S = 5; // 소리가 끊긴 뒤에도 마지막 결과를 보여 주는 시간

/** stale: 지금 들리는 소리가 아니라 조금 전에 들은 결과예요 */
export type PolyResult = { level: number; strings: (PolyString | null)[]; stale: boolean };

/**
 * 마이크 조각을 받아 한 줄씩(단음) 또는 폴리(여러 줄 한꺼번에) 분석으로 보냅니다.
 * iOS·Android·웹 튜너가 함께 써요.
 */
export class TunerFeed {
  private pitch: PitchTracker;
  private poly = new PolyAnalyzer();
  private lastPoly = -1;
  private key = '';
  private held: { at: number; strings: (PolyString | null)[] } | null = null;

  constructor(seconds: number) {
    this.pitch = new PitchTracker(seconds);
  }

  /** targets가 있으면 폴리 분석, 없으면 단음 분석 */
  push(
    chunk: Float32Array,
    sampleRate: number,
    timestamp: number,
    targets: number[] | null,
  ): { hz: number | null } | { poly: PolyResult | null } | undefined {
    if (!targets) {
      const r = this.pitch.push(chunk, sampleRate, timestamp);
      return r ? { hz: r.hz } : undefined;
    }
    const key = targets.map((t) => t.toFixed(2)).join(',');
    if (key !== this.key) {
      this.key = key;
      this.held = null;
      this.poly.clearHistory();
    }
    this.poly.push(chunk, sampleRate);
    if (timestamp - this.lastPoly < POLY_EVERY_S && timestamp >= this.lastPoly) return undefined;
    this.lastPoly = timestamp;
    const r = this.poly.analyze(targets);
    const recent = this.held && timestamp - this.held.at < HOLD_S && timestamp >= this.held.at;
    if (!r) return { poly: recent && this.held ? { level: 0, strings: this.held.strings, stale: true } : null };
    const found = r.strings.filter(Boolean).length;
    // 절반 넘는 줄을 찾았을 때만 "지금 결과"로 보고, 아니면 조금 전 결과를 잠시 보여 줘요
    if (found * 2 > targets.length) {
      this.held = { at: timestamp, strings: r.strings };
      return { poly: { ...r, stale: false } };
    }
    if (recent && this.held) return { poly: { level: r.level, strings: this.held.strings, stale: true } };
    return { poly: { ...r, stale: false } };
  }
}
