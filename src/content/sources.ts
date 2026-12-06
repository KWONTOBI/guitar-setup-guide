// 가이드 내용의 근거가 된 자료 (사용자가 모은 NotebookLM 자료 중 셋업 관련)
import type { Source } from '@/types/guide';

export const SRC = {
  guitarPlayer12: { title: 'The 12-Step Guide to Electric and Acoustic Guitar Setup — GuitarPlayer' },
  stringjoy: { title: 'Ultimate Guide to Guitar Maintenance You Can Do At Home — Stringjoy' },
  benchGuide: { title: 'Guitar Repair Bench — Electric Guitar Setup Steps Guide' },
  solidBodyCare: { title: 'Solid Body Electric Guitar Maintenance and Care Guide' },
  commonIssues: { title: 'Identifying Common Guitar Issues: A Guitarist’s Guide' },
  hazeShielding: { title: 'Shielding and Static — Haze Guitars' },
  hazeShim: { title: 'Neck Shims — Haze Guitars' },
  tubeampdoctor: { title: 'Guitar repair — what can I do myself? — Tubeampdoctor Magazin' },
} satisfies Record<string, Source>;
