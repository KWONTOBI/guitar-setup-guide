// 공장 출고 수치와 아티스트 셋업 데이터.
// 원본 조사 결과(출처 포함)를 그대로 JSON으로 두고, 여기서 타입만 붙입니다.
// needsCheck: 공식 페이지를 직접 열지 못하고 검색 결과 발췌로 확인한 값 → 앱에서 “확인 필요”로 표시.

import artistsKo from './data/artist-setups.ko.json';
import artistsRaw from './data/artist-setups.json';
import specsKo from './data/factory-specs.ko.json';
import specsRaw from './data/factory-specs.json';
import { deepMetric } from './metric';

export interface Measure {
  value?: string;
  mm?: number | string;
  fret?: number | string;
  measuredAt?: string;
  side?: string;
  method?: string;
}

export interface FactorySpec {
  id: string;
  brand: string;
  models: string;
  instrument: 'guitar' | 'bass';
  fingerboardRadius?: string | null;
  neckRelief?: Measure | null;
  actionBass?: Measure | null;
  actionTreble?: Measure | null;
  actionMethod?: string | null;
  pickupHeight?: {
    method?: string;
    values?: { pickupType?: string; bass?: string; treble?: string; bassMm?: number; trebleMm?: number }[];
  } | null;
  intonationMethod?: string | null;
  stringGauge?: string | null;
  tuning?: string | null;
  nutNotes?: string | null;
  otherSpecs?: Record<string, unknown> | null;
  sourceUrls?: string[];
  sourceType: 'official' | 'secondary';
  retrievedNote?: string;
  needsCheck: boolean;
}

export interface ArtistSetup {
  id: string;
  name: string;
  instrument: 'guitar' | 'bass';
  mainInstrument?: string;
  stringGauge?: string;
  tuning?: string;
  action?: string;
  neckRelief?: string;
  fretSize?: string;
  nutOrOther?: string;
  tremoloSetup?: string;
  pickupHeight?: string;
  otherNotes?: string;
  summaryKo: string;
  confidence: 'high' | 'medium';
  sources: { url?: string; title: string; quoteOrParaphrase?: string; viaSearch?: boolean }[];
  needsCheck: boolean;
}

/**
 * 한국어 번역(ko)을 원문 위에 겹칩니다. 번역이 없는 칸은 영어 원문 그대로.
 * 숫자·단위는 번역 과정에서 바뀌지 않았는지 따로 검사했습니다.
 */
function overlay<T>(base: T, ko: unknown): T {
  if (ko === undefined || ko === null) return base;
  if (typeof base === 'string') return (typeof ko === 'string' && ko.trim() ? ko : base) as T;
  if (Array.isArray(base)) {
    const arr = Array.isArray(ko) ? ko : [];
    return base.map((b, i) => overlay(b, arr[i])) as T;
  }
  if (base && typeof base === 'object' && typeof ko === 'object') {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(ko as Record<string, unknown>)) {
      if (k in out) out[k] = overlay(out[k], v);
    }
    return out as T;
  }
  return base;
}

function withKo<T extends { id: string }>(raw: T[], ko: unknown): T[] {
  const byId = new Map<string, unknown>();
  for (const e of (ko as { id: string; ko: unknown }[]) ?? []) byId.set(e.id, e.ko);
  return raw.map((r) => overlay(r, byId.get(r.id)));
}

// 화면에는 미터법(mm)으로: 한국어를 겹친 뒤 인치 값을 모두 mm로 바꿉니다.
export const factorySpecs = deepMetric(withKo(specsRaw as unknown as FactorySpec[], specsKo));
export const artistSetups = deepMetric(withKo(artistsRaw as unknown as ArtistSetup[], artistsKo));

/** otherSpecs 키 이름을 한국어로 */
export const otherSpecLabel: Record<string, string> = {
  tremoloFloat: '트레몰로 띄움',
  stringBreakAngle: '줄 꺾임 각도',
  note: '참고',
  olderOwnerManualValues: '예전 매뉴얼 값',
  tremoloSpringTension: '트레몰로 스프링',
  extendedRange: '다현 악기',
  trussRod: '트러스로드',
  lockingTremoloAxis: '락킹 트레몰로 모델 (Axis)',
  tremolo: '트레몰로',
  warranty: '보증',
  pickupNotes: '픽업 메모',
  action: '줄 높이',
};

/** “mm” 값 보기 좋게 */
export function mmText(m?: Measure | null): string | undefined {
  if (!m) return undefined;
  if (typeof m.mm === 'number') return `${m.mm.toFixed(2).replace(/0$/, '')}mm`;
  if (typeof m.mm === 'string') return m.mm;
  return undefined;
}

export function fretText(m?: Measure | null): string | undefined {
  if (!m) return undefined;
  if (m.fret !== undefined) return typeof m.fret === 'number' ? `${m.fret}프렛` : `${m.fret}`;
  return m.measuredAt;
}
