// 가이드 콘텐츠의 데이터 구조.
// 앱의 모든 화면은 이 구조만 보고 그려지므로, 새 가이드는 데이터 파일만 추가하면 됩니다.

import type { IllustrationKey } from '@/illustrations';

/** 이 가이드가 적용되는 악기 */
export type Instrument = 'electric-guitar' | 'bass';

/**
 * 난이도 레벨
 * 1: 처음이어도 OK  2: 조심해서  3: 숙련 필요  4: 알아만 두기(수리점 영역)
 */
export type Level = 1 | 2 | 3 | 4;

export interface Tool {
  name: string;
  /** 왜 필요한지, 무엇으로 대체할 수 있는지 */
  note?: string;
}

export interface ToolSet {
  /** 이것만 있으면 할 수 있는 최소한의 공구 */
  essential: Tool[];
  /** 있으면 더 편하고 정확해지는 공구 */
  upgrade?: Tool[];
}

export interface Video {
  youtubeId: string;
  title: string;
  /** 이 영상에서 무엇을 보면 좋은지 */
  note?: string;
}

export interface Source {
  title: string;
  url?: string;
}

/** 스텝의 본문. 선택지(브릿지 종류 등)에 따라 통째로 바뀔 수 있는 부분 */
export interface StepBody {
  /** 해야 할 일 (짧은 문장 여러 개) */
  instructions: string[];
  /** 알아두면 좋은 팁 */
  tip?: string;
  /** 하면 안 되는 것, 위험 요소 */
  caution?: string;
  /** 이 단계가 끝났는지 스스로 확인하는 기준 */
  checkpoint?: string;
  /** 설명 그림 */
  image?: IllustrationKey;
}

export interface Step extends StepBody {
  title: string;
  /** 이 단계만 해당하는 악기 (없으면 전부) */
  only?: Instrument;
  /**
   * 선택지에 따라 본문이 달라지는 단계.
   * 예: choice 'bridge' → byOption['tom-stopbar'] 의 내용으로 instructions 등을 교체.
   * 선택한 옵션이 byOption 에 없으면 위의 기본 본문을 씁니다.
   */
  variants?: {
    choice: string;
    byOption: Record<string, StepBody & { title?: string }>;
  };
}

/** 시작 전에 사용자가 고르는 선택지 (예: 브릿지 종류, 줄감개 종류) */
export interface Choice {
  id: string;
  question: string;
  options: { id: string; label: string; hint?: string; only?: Instrument }[];
}

export interface Guide {
  id: string;
  title: string;
  summary: string;
  level: Level;
  instruments: Instrument[];
  /** 예상 소요 시간(분) */
  minutes: number;
  /** 언제 하면 좋은지, 이런 증상일 때 */
  when?: string[];
  tools: ToolSet;
  /** 시작 전에 반드시 읽어야 하는 경고 */
  beforeYouStart: string[];
  choices?: Choice[];
  steps: Step[];
  /** 이런 경우엔 직접 하지 말고 수리점에 맡기기 */
  whenToStop?: string[];
  videos?: Video[];
  sources?: Source[];
}
