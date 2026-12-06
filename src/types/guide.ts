// 가이드 콘텐츠의 데이터 구조.
// 앱의 모든 화면은 이 구조만 보고 그려지므로, 새 가이드는 데이터 파일만 추가하면 됩니다.

/** 이 가이드가 적용되는 악기 */
export type Instrument = 'electric-guitar' | 'acoustic-guitar' | 'bass';

export type Difficulty = 1 | 2 | 3; // 1: 처음이어도 OK, 2: 조심해서, 3: 숙련 필요

export interface Tool {
  name: string;
  /** 없으면 대체할 수 있는 것 */
  alternative?: string;
  optional?: boolean;
}

export interface Step {
  title: string;
  /** 해야 할 일 (짧은 문장 여러 개) */
  instructions: string[];
  /** 알아두면 좋은 팁 */
  tip?: string;
  /** 하면 안 되는 것, 위험 요소 */
  caution?: string;
  /** 이 단계가 끝났는지 스스로 확인하는 기준 */
  checkpoint?: string;
  /** 나중에 사진/영상 추가용 (assets 경로) */
  image?: string;
}

export interface Guide {
  id: string;
  title: string;
  summary: string;
  instruments: Instrument[];
  difficulty: Difficulty;
  /** 예상 소요 시간(분) */
  minutes: number;
  tools: Tool[];
  /** 시작 전에 반드시 읽어야 하는 경고 */
  beforeYouStart: string[];
  steps: Step[];
  /** 이런 경우엔 직접 하지 말고 수리점에 맡기기 */
  whenToStop?: string[];
}
