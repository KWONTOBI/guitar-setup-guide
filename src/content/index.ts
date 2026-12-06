import type { Guide, Instrument } from '@/types/guide';
import { neckRelief } from './guides/neck-relief';
import { restring } from './guides/restring';

// 셋업 순서대로 나열 (줄 교체 → 넥 → 줄 높이 → 인토네이션 ...)
export const guides: Guide[] = [restring, neckRelief];

export function getGuide(id: string): Guide | undefined {
  return guides.find((g) => g.id === id);
}

export const instrumentLabel: Record<Instrument, string> = {
  'electric-guitar': '일렉기타',
  'acoustic-guitar': '어쿠스틱',
  bass: '베이스',
};

export const difficultyLabel = ['', '쉬움', '보통', '어려움'] as const;
