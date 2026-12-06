// 공장 출고 수치와 아티스트 셋업 데이터.
// 원본 조사 결과(출처 포함)를 그대로 JSON으로 두고, 여기서 타입만 붙입니다.
// needsCheck: 공식 페이지를 직접 열지 못하고 검색 결과 발췌로 확인한 값 → 앱에서 “확인 필요”로 표시.

import artistsRaw from './data/artist-setups.json';
import specsRaw from './data/factory-specs.json';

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

export const factorySpecs = specsRaw as unknown as FactorySpec[];
export const artistSetups = artistsRaw as unknown as ArtistSetup[];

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
