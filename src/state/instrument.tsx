import { createContext, useContext, useState, type ReactNode } from 'react';

import type { Instrument } from '@/types/guide';

const Ctx = createContext<{ instrument: Instrument; setInstrument: (i: Instrument) => void } | null>(null);

/** 지금 보고 있는 악기 (일렉기타 / 베이스). 가이드의 단계와 선택지를 이 값으로 거릅니다. */
export function InstrumentProvider({ children }: { children: ReactNode }) {
  const [instrument, setInstrument] = useState<Instrument>('electric-guitar');
  return <Ctx.Provider value={{ instrument, setInstrument }}>{children}</Ctx.Provider>;
}

export function useInstrument() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useInstrument must be used inside InstrumentProvider');
  return v;
}
