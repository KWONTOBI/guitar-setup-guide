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
// 실제 셋업 순서: 점검 → 줄 교체(+청소) → 넥 휨 → 줄 높이 → 픽업 높이 → 인토네이션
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
  { level: 1, title: '레벨 1 · 처음이어도 OK', desc: '공구 몇 개면 실수해도 되돌릴 수 있는 작업' },
  { level: 2, title: '레벨 2 · 조심해서', desc: '셋업의 핵심. 조금씩 돌리고 자주 확인하기' },
  { level: 3, title: '레벨 3 · 숙련 필요', desc: '되돌리기 어려운 작업이 섞여 있어요. 순서와 주의를 꼭 읽고' },
  { level: 4, title: '레벨 4 · 알아만 두기', desc: '수리점에 맡기는 작업. 증상을 확인하고, 무엇을 하는지 알고 맡기기' },
];

export const instrumentLabel: Record<Instrument, string> = {
  'electric-guitar': '일렉기타',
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

/**
 * 무엇부터 사면 좋을까: 낮은 레벨부터, 같은 레벨에서는 공구가 적게 더 필요한 가이드부터 하나씩 열어 갑니다
 * (수리점 단계 가이드는 빼고)
 */
export function buyOrder(owned: string[]) {
  const have = new Set(owned);
  const list = guides
    .filter((g) => g.level < 4)
    .map((g) => ({ title: g.title, level: g.level, tools: g.tools.essential.map((t) => t.name) }));
  const missing = (g: (typeof list)[number]) => [...new Set(g.tools.filter((n) => !have.has(n)))];
  const order: { tools: string[]; unlocks: string[] }[] = [];
  for (;;) {
    const locked = list.filter((g) => missing(g).length > 0);
    if (!locked.length) break;
    const pick = locked.reduce((a, b) => {
      if (b.level !== a.level) return b.level < a.level ? b : a;
      return missing(b).length < missing(a).length ? b : a;
    });
    const tools = missing(pick);
    tools.forEach((t) => have.add(t));
    const unlocks = locked.filter((g) => missing(g).length === 0).map((g) => g.title);
    order.push({ tools, unlocks });
  }
  return order;
}
