import type { Guide, Instrument, Level } from '@/types/guide';
import { clean } from './guides/l1-clean';
import { inspect } from './guides/l1-inspect';
import { restring } from './guides/l1-restring';
import { noise, strapButton } from './guides/l1-small-fixes';
import { action, intonation, pickupHeight } from './guides/l2-bridge';
import { neckRelief } from './guides/l2-neck';
import { fretEnds, neckShim, nutCheck } from './guides/l3-nut-frets';
import { soldering } from './guides/l3-solder';
import { floydRestring, tremSprings } from './guides/l3-tremolo';
import { choosingShop, cracks, electronics, finishChip, fretWork, neckIssues, nutWork, screwHoles } from './guides/l4-shop';

// 레벨 안에서는 셋업 순서대로 나열합니다.
// 실제 셋업 순서: 점검 → 청소 → 줄 교체 → (트레몰로 스프링) → 넥 휨 → 줄 높이 → 너트 → 인토네이션 → 픽업 높이 (setupFlow.ts와 같게)
export const guides: Guide[] = [
  inspect,
  restring,
  clean,
  noise,
  strapButton,
  neckRelief,
  action,
  pickupHeight,
  intonation,
  floydRestring,
  tremSprings,
  nutCheck,
  neckShim,
  fretEnds,
  soldering,
  choosingShop,
  fretWork,
  nutWork,
  neckIssues,
  cracks,
  screwHoles,
  electronics,
  finishChip,
];

export function getGuide(id: string): Guide | undefined {
  return guides.find((g) => g.id === id);
}

export const levels: { level: Level; title: string; desc: string }[] = [
  { level: 1, title: '레벨 1 · 처음이어도 OK', desc: '공구 몇 개로 충분하고, 실수해도 되돌릴 수 있는 작업이에요.' },
  { level: 2, title: '레벨 2 · 조심해서', desc: '셋업의 핵심이에요. 나사를 조금씩 돌리고, 돌릴 때마다 다시 재며 진행해요.' },
  { level: 3, title: '레벨 3 · 숙련 필요', desc: '되돌리기 어려운 작업이 섞여 있어요. 시작 전에 순서와 주의할 점을 꼭 읽어요.' },
  { level: 4, title: '레벨 4 · 알아만 두기', desc: '수리점에 맡기는 작업이에요. 증상을 확인하고, 수리점에서 무엇을 하는지 알고 맡겨요.' },
];

export const instrumentLabel: Record<Instrument, string> = {
  'electric-guitar': '기타',
  bass: '베이스',
};

/** 모든 가이드의 공구를 모아 “필수 / 업그레이드” 로 정리 (중복 제거) */
export function allTools() {
  const essential = new Map<string, { note?: string; guides: string[] }>();
  const upgrade = new Map<string, { note?: string; guides: string[] }>();
  for (const g of guides) {
    for (const [list, map] of [
      [g.tools.essential, essential],
      // 레벨 4의 업그레이드 목록은 수리점 공구라 공구 모음에서 뺍니다
      [g.level === 4 ? [] : (g.tools.upgrade ?? []), upgrade],
    ] as const) {
      for (const t of list) {
        const cur = map.get(t.name) ?? { note: t.note, guides: [] };
        cur.guides.push(g.title);
        map.set(t.name, cur);
      }
    }
  }
  return { essential, upgrade };
}
