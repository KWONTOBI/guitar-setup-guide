import type { Guide, Instrument, Step, StepBody } from '@/types/guide';

export type Selections = Record<string, string | undefined>;

export type ResolvedStep = StepBody & { title: string };

/** 악기와 선택지(브릿지 종류 등)에 맞춰 실제로 보여줄 단계 목록을 만듭니다. */
export function resolveSteps(guide: Guide, instrument: Instrument, sel: Selections): ResolvedStep[] {
  return guide.steps
    .filter((s) => !s.only || s.only === instrument)
    .map((s: Step) => {
      const { variants, only: _only, ...base } = s;
      const picked = variants ? sel[variants.choice] : undefined;
      const v = picked ? variants?.byOption[picked] : undefined;
      // 변형이 있으면 본문을 통째로 교체 (기본 본문의 팁 등이 섞이지 않게)
      return v ? { title: v.title ?? base.title, ...v } : base;
    });
}

/** 지금 악기에 해당하는 선택지 옵션만 */
export function choicesFor(guide: Guide, instrument: Instrument) {
  return (guide.choices ?? []).map((c) => ({
    ...c,
    options: c.options.filter((o) => !o.only || o.only === instrument),
  }));
}
