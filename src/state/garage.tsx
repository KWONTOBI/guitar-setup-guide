import { createContext, useContext, useState, type ReactNode } from 'react';

import type { Instrument } from '@/types/guide';
import { load, save } from './storage';

/** 내 악기 한 대 */
export interface MyInstrument {
  id: string;
  name: string;
  kind: Instrument;
  brand?: string;
  model?: string;
  /** 공장 출고 수치 항목과 연결 (목표값 비교용) */
  specId?: string;
  stringGauge?: string;
  tuning?: string;
  /** 줄 교체 가이드의 브릿지·줄감개 선택지 id */
  bridge?: string;
  tuner?: string;
  memo?: string;
  createdAt: string;
}

/** 측정 기록 한 번 (값은 모두 mm) */
export interface Measurement {
  id: string;
  instrumentId: string;
  date: string; // YYYY-MM-DD
  relief?: number;
  actionBass?: number;
  actionTreble?: number;
  /** 줄 높이를 잰 프렛 (기본 12) */
  actionFret?: number;
  nutGap?: number;
  humidity?: number; // %
  /** 이날 한 작업 (가이드 id) */
  work?: string[];
  memo?: string;
}

interface Data {
  instruments: MyInstrument[];
  measurements: Measurement[];
}

const KEY = 'garage.v1';
const empty: Data = { instruments: [], measurements: [] };

function read(): Data {
  try {
    const raw = load(KEY);
    if (!raw) return empty;
    const d = JSON.parse(raw) as Partial<Data>;
    return { instruments: d.instruments ?? [], measurements: d.measurements ?? [] };
  } catch {
    return empty;
  }
}

export function newId(): string {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

export function today(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

interface Garage extends Data {
  saveInstrument: (i: MyInstrument) => void;
  removeInstrument: (id: string) => void;
  saveMeasurement: (m: Measurement) => void;
  removeMeasurement: (id: string) => void;
}

const Ctx = createContext<Garage | null>(null);

/** 내 악기와 측정 기록. 기기 안에만 저장됩니다. */
export function GarageProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Data>(read);

  const commit = (next: Data) => {
    setData(next);
    save(KEY, JSON.stringify(next));
  };

  const upsert = <T extends { id: string }>(list: T[], item: T) =>
    list.some((x) => x.id === item.id) ? list.map((x) => (x.id === item.id ? item : x)) : [...list, item];

  const value: Garage = {
    ...data,
    saveInstrument: (i) => commit({ ...data, instruments: upsert(data.instruments, i) }),
    removeInstrument: (id) =>
      commit({
        instruments: data.instruments.filter((x) => x.id !== id),
        measurements: data.measurements.filter((m) => m.instrumentId !== id),
      }),
    saveMeasurement: (m) => commit({ ...data, measurements: upsert(data.measurements, m) }),
    removeMeasurement: (id) => commit({ ...data, measurements: data.measurements.filter((m) => m.id !== id) }),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useGarage() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useGarage must be used inside GarageProvider');
  return v;
}

/** 한 악기의 기록, 최근 것부터 */
export function historyOf(all: Measurement[], instrumentId: string): Measurement[] {
  return all
    .filter((m) => m.instrumentId === instrumentId)
    .sort((a, b) => (a.date === b.date ? b.id.localeCompare(a.id) : b.date.localeCompare(a.date)));
}
