// 인치 표기를 mm로 바꿔 보여 줍니다. (앱 전체 단위: 미터법)
// 원본 데이터는 출처와 대조할 수 있도록 인치 그대로 보관하고, 화면에 보여 줄 때만 변환합니다.
// 줄 굵기(.010, 10-46 같은 게이지)는 단위가 아니라 공통 제품 이름이라 바꾸지 않습니다.

const MM_PER_INCH = 25.4;

/** "5/64", "1 1/2", ".010", "9.5", "2.5/32" → 인치 숫자 */
function parseInch(raw: string): number | null {
  const s = raw.trim();
  const mixed = s.match(/^(\d+)\s+(\d+(?:\.\d+)?)\/(\d+)$/);
  if (mixed) return Number(mixed[1]) + Number(mixed[2]) / Number(mixed[3]);
  const frac = s.match(/^(\d*\.?\d+)\/(\d+)$/);
  if (frac) return Number(frac[1]) / Number(frac[2]);
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/** mm 숫자 보기 좋게: 작은 값은 소수 둘째 자리까지, 큰 값(지판 곡률, 자 길이)은 정수 */
export function fmtMm(mm: number): string {
  if (mm >= 20) return `${Math.round(mm + 1e-6)}mm`;
  // 3.175 같은 값이 부동소수점 때문에 3.17로 내려가지 않게 아주 작은 값을 더해 반올림
  return `${Math.round(mm * 100 + 1e-6) / 100}mm`;
}

function inchToMm(raw: string): string | null {
  const v = parseInch(raw);
  return v === null ? null : fmtMm(v * MM_PER_INCH);
}

// 숫자: 대분수(1 1/2), 분수(5/64, 2.5/32), 소수(.010, 0.012, 9.5), 정수
const NUM = String.raw`(?:\d+\s+\d+\/\d+|\d*\.?\d+\/\d+|\d*\.\d+|\d+)`;
// 인치 표시: " ” ″ inch(es) in. 인치  (예: 5/64", 9.5", 1/8 inch, 4/32인치)
const MARK = String.raw`\s?(?:"|”|″|-?inch(?:es)?\b|in\.(?=\s)|인치)`;

const rangeRe = new RegExp(String.raw`(${NUM})\s?(?:"|”|″)?\s?([-–~]|to|에서)\s?(${NUM})${MARK}`, 'g');
const singleRe = new RegExp(String.raw`(${NUM})${MARK}`, 'g');
// "5/32nds", "4/64ths", "64분의 5인치"
const ordinalRe = /(\d+)\/(\d+)(?:nds|ths|rds)\b/g;
const koFracRe = /(\d+)분의\s?(\d+)\s?인치/g;
// 표에서 인치 표시 없이 쓰인 64분의·32분의 값 (예: 'Electric Guitars 4/64 6/64')
const bareFracRe = /(?<![\d./])(\d+(?:\.\d+)?)\/(64|32)(?![\d"”″]|mm|인치|nds|ths)/g;

/** 문장 속 인치 값을 모두 mm로 */
export function toMetric(text: string): string {
  let s = text;
  s = s.replace(koFracRe, (m, den, num) => inchToMm(`${num}/${den}`) ?? m);
  s = s.replace(ordinalRe, (m, a, b) => inchToMm(`${a}/${b}`) ?? m);
  s = s.replace(rangeRe, (m, a, sep, b) => {
    const ma = inchToMm(a);
    const mb = inchToMm(b);
    if (!ma || !mb) return m;
    const join = sep === 'to' ? ' to ' : sep === '에서' ? '에서 ' : ` ${sep} `;
    return `${ma.replace('mm', '')}${join}${mb}`;
  });
  s = s.replace(singleRe, (m, a) => inchToMm(a) ?? m);
  s = s.replace(bareFracRe, (m, a, b) => inchToMm(`${a}/${b}`) ?? m);
  // "1.98mm (1.98mm)", "2.0 mm (1.98mm)" 처럼 같은 값이 겹치면 하나만
  s = s.replace(/(\d+(?:\.\d+)?)\s?mm\s?\((\d+(?:\.\d+)?)\s?mm\)/g, (m, a, b) =>
    Math.abs(Number(a) - Number(b)) <= 0.06 ? `${a}mm` : m,
  );
  return s;
}

/** 객체 안의 모든 문자열에 toMetric 적용 (줄 굵기·링크·제목 등은 제외) */
const SKIP_KEYS = new Set(['id', 'stringGauge', 'sourceUrls', 'url', 'title', 'brand', 'name', 'confidence', 'sourceType', 'instrument']);

export function deepMetric<T>(v: T, key?: string): T {
  if (key && SKIP_KEYS.has(key)) return v;
  if (typeof v === 'string') return toMetric(v) as T;
  if (Array.isArray(v)) return v.map((x) => deepMetric(x)) as T;
  if (v && typeof v === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v as Record<string, unknown>)) out[k] = deepMetric(x, k);
    return out as T;
  }
  return v;
}
