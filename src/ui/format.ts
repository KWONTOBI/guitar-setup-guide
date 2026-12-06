/** mm 값 표시: 없으면 “–” */
export function fmt(v?: number, unit = 'mm'): string {
  return v === undefined ? '–' : `${v}${unit}`;
}

/** 이전 기록과의 차이: +0.05 / −0.1 */
export function delta(now?: number, prev?: number): string | undefined {
  if (now === undefined || prev === undefined) return undefined;
  const d = Math.round((now - prev) * 100) / 100;
  if (d === 0) return '변화 없음';
  return d > 0 ? `+${d}` : `−${Math.abs(d)}`;
}
