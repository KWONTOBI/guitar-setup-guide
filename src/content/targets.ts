// 내 악기에 연결한 공장 출고 수치에서 비교용 목표값을 꺼냅니다.
import { factorySpecs, type FactorySpec, type Measure } from './references';

export interface Target {
  mm: number;
  fret?: number;
}

function num(m?: Measure | null): Target | undefined {
  if (!m || typeof m.mm !== 'number') return undefined;
  const fret = typeof m.fret === 'number' ? m.fret : undefined;
  return { mm: m.mm, fret };
}

export function specById(id?: string): FactorySpec | undefined {
  return id ? factorySpecs.find((s) => s.id === id) : undefined;
}

export function targetsOf(spec?: FactorySpec) {
  return {
    relief: num(spec?.neckRelief),
    actionBass: num(spec?.actionBass),
    actionTreble: num(spec?.actionTreble),
  };
}

/** 측정값과 목표값 비교 문장 */
export function compare(value: number | undefined, t: Target | undefined, tolerance = 0.15) {
  if (value === undefined || !t) return undefined;
  const d = Math.round((value - t.mm) * 100) / 100;
  if (Math.abs(d) <= tolerance) return { tone: 'ok' as const, text: '기준 근처' };
  return d > 0
    ? { tone: 'high' as const, text: `기준보다 ${d}mm 높음` }
    : { tone: 'low' as const, text: `기준보다 ${Math.abs(d)}mm 낮음` };
}
