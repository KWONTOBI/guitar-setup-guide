// 공구 그림: 48x48 칸에 그린 단순한 도식
import type { ReactNode } from 'react';
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';

import type { ToolIcon as Kind } from '@/content/toolCatalog';
import { usePalette } from './theme';

interface C {
  s: string; // 선
  a: string; // 강조
  m: string; // 금속
  w: string; // 나무
  f: string; // 바탕
}

const draw: Record<Kind, (c: C) => ReactNode> = {
  tuner: (c) => (
    <G>
      <Rect x={10} y={8} width={28} height={32} rx={6} fill={c.f} stroke={c.s} strokeWidth={2} />
      <Path d="M16 30 A10 10 0 0 1 32 30" stroke={c.s} strokeWidth={1.5} fill="none" />
      <Line x1={24} y1={31} x2={28} y2={20} stroke={c.a} strokeWidth={2.5} strokeLinecap="round" />
      <Circle cx={24} cy={31} r={2} fill={c.a} />
    </G>
  ),
  neckrest: (c) => (
    <G>
      <Path d="M8 36 L8 26 Q24 14 40 26 L40 36 Z" fill={c.w} stroke={c.s} strokeWidth={2} />
      <Path d="M14 24 Q24 18 34 24" stroke={c.s} strokeWidth={1.5} fill="none" />
    </G>
  ),
  feeler: (c) => (
    <G>
      {[0, 1, 2, 3].map((i) => (
        <Path key={i} d={`M10 ${30 - i} L${38 - i * 2} ${12 + i * 3}`} stroke={c.m} strokeWidth={4 - i * 0.5} strokeLinecap="round" />
      ))}
      <Circle cx={10} cy={30} r={4} fill={c.f} stroke={c.s} strokeWidth={2} />
    </G>
  ),
  capo: (c) => (
    <G>
      <Path d="M10 30 L36 30 Q42 30 40 22 L34 12" stroke={c.s} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Rect x={8} y={30} width={24} height={6} rx={3} fill={c.a} />
      <Path d="M10 22 L30 22" stroke={c.s} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  screwdriver: (c) => (
    <G>
      <Rect x={6} y={20} width={16} height={8} rx={3} fill={c.a} />
      <Line x1={22} y1={24} x2={38} y2={24} stroke={c.m} strokeWidth={3} />
      <Path d="M38 21 L43 24 L38 27 Z" fill={c.m} />
    </G>
  ),
  hex: (c) => (
    <G>
      <Path d="M14 10 L14 36 L36 36" stroke={c.m} strokeWidth={5} fill="none" strokeLinejoin="round" />
      <Path d="M11 10 L17 10" stroke={c.s} strokeWidth={1.5} />
    </G>
  ),
  truss: (c) => (
    <G>
      <Path d="M10 34 L32 12" stroke={c.m} strokeWidth={5} strokeLinecap="round" />
      <Path d="M32 12 L38 6" stroke={c.s} strokeWidth={3} strokeLinecap="round" />
      <Path d="M30 30 A10 10 0 0 0 40 20" stroke={c.a} strokeWidth={2} fill="none" />
      <Path d="M40 20 L37 22 L41 24 Z" fill={c.a} />
    </G>
  ),
  wrench: (c) => (
    <G>
      <Line x1={12} y1={36} x2={30} y2={18} stroke={c.m} strokeWidth={6} strokeLinecap="round" />
      <Path d="M28 10 A9 9 0 1 0 38 20 L33 20 L28 15 Z" fill={c.m} />
    </G>
  ),
  ruler: (c) => (
    <G>
      <Rect x={4} y={18} width={40} height={12} fill={c.m} stroke={c.s} strokeWidth={1.5} />
      {Array.from({ length: 9 }, (_, i) => (
        <Line key={i} x1={8 + i * 4.5} y1={18} x2={8 + i * 4.5} y2={i % 2 ? 22 : 25} stroke={c.s} strokeWidth={1} />
      ))}
    </G>
  ),
  straightedge: (c) => (
    <G>
      <Path d="M4 20 L44 20 L44 28 L40 28 L40 25 L36 25 L36 28 L28 28 L28 25 L24 25 L24 28 L14 28 L14 25 L10 25 L10 28 L4 28 Z" fill={c.m} stroke={c.s} strokeWidth={1.5} />
    </G>
  ),
  gauge: (c) => (
    <G>
      <Rect x={10} y={8} width={20} height={32} fill={c.m} stroke={c.s} strokeWidth={1.5} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Line key={i} x1={10} y1={14 + i * 6} x2={16} y2={14 + i * 6} stroke={c.s} strokeWidth={1} />
      ))}
      <Line x1={34} y1={36} x2={44} y2={36} stroke={c.a} strokeWidth={2} />
    </G>
  ),
  radius: (c) => (
    <G>
      <Path d="M6 34 Q24 16 42 34 L42 38 L6 38 Z" fill={c.m} stroke={c.s} strokeWidth={1.5} />
    </G>
  ),
  nipper: (c) => (
    <G>
      <Path d="M18 10 L24 22 L30 10" stroke={c.m} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M24 22 L14 40 M24 22 L34 40" stroke={c.a} strokeWidth={5} strokeLinecap="round" />
    </G>
  ),
  winder: (c) => (
    <G>
      <Rect x={8} y={20} width={14} height={8} rx={2} fill={c.m} stroke={c.s} strokeWidth={1.5} />
      <Line x1={22} y1={24} x2={32} y2={24} stroke={c.s} strokeWidth={2} />
      <Line x1={32} y1={14} x2={32} y2={34} stroke={c.s} strokeWidth={2} />
      <Circle cx={32} cy={34} r={4} fill={c.a} />
    </G>
  ),
  cloth: (c) => (
    <G>
      <Path d="M8 14 Q16 10 24 14 Q32 18 40 14 L40 34 Q32 38 24 34 Q16 30 8 34 Z" fill={c.a} opacity={0.7} stroke={c.s} strokeWidth={1.5} />
    </G>
  ),
  tape: (c) => (
    <G>
      <Circle cx={22} cy={24} r={13} fill={c.w} stroke={c.s} strokeWidth={2} />
      <Circle cx={22} cy={24} r={6} fill={c.f} stroke={c.s} strokeWidth={1.5} />
      <Path d="M35 24 L44 24 L44 30 L34 30" fill={c.w} stroke={c.s} strokeWidth={1.5} />
    </G>
  ),
  iron: (c) => (
    <G>
      <Rect x={4} y={20} width={18} height={8} rx={4} fill={c.a} />
      <Line x1={22} y1={24} x2={38} y2={24} stroke={c.m} strokeWidth={3} />
      <Path d="M38 22 L44 24 L38 26 Z" fill={c.s} />
      <Path d="M40 16 Q42 13 40 10" stroke={c.s} strokeWidth={1.2} fill="none" />
    </G>
  ),
  solder: (c) => (
    <G>
      <Circle cx={22} cy={24} r={12} fill={c.f} stroke={c.s} strokeWidth={2} />
      <Circle cx={22} cy={24} r={8} fill="none" stroke={c.m} strokeWidth={3} />
      <Path d="M30 30 Q38 34 44 28" stroke={c.m} strokeWidth={2} fill="none" />
    </G>
  ),
  meter: (c) => (
    <G>
      <Rect x={12} y={6} width={24} height={36} rx={4} fill={c.a} />
      <Rect x={16} y={10} width={16} height={9} fill={c.f} />
      <Circle cx={24} cy={30} r={6} fill={c.f} stroke={c.s} strokeWidth={1.5} />
    </G>
  ),
  amp: (c) => (
    <G>
      <Rect x={8} y={10} width={32} height={30} rx={3} fill={c.s} />
      <Circle cx={24} cy={27} r={9} fill={c.m} />
      <Circle cx={14} cy={15} r={1.5} fill={c.a} />
      <Circle cx={20} cy={15} r={1.5} fill={c.a} />
    </G>
  ),
  spray: (c) => (
    <G>
      <Rect x={16} y={16} width={16} height={26} rx={3} fill={c.a} />
      <Rect x={20} y={10} width={8} height={6} fill={c.s} />
      <Line x1={28} y1={12} x2={40} y2={8} stroke={c.s} strokeWidth={1.5} />
    </G>
  ),
  bottle: (c) => (
    <G>
      <Path d="M18 18 L30 18 L32 40 L16 40 Z" fill={c.w} stroke={c.s} strokeWidth={1.5} />
      <Rect x={21} y={10} width={6} height={8} fill={c.s} />
    </G>
  ),
  glue: (c) => (
    <G>
      <Path d="M16 20 L32 20 L32 40 L16 40 Z" fill={c.f} stroke={c.s} strokeWidth={2} />
      <Path d="M20 20 L24 8 L28 20" fill={c.a} />
      <Circle cx={24} cy={44} r={1.5} fill={c.a} />
    </G>
  ),
  stick: (c) => (
    <G>
      <Line x1={10} y1={38} x2={38} y2={10} stroke={c.w} strokeWidth={4} strokeLinecap="round" />
      <Line x1={16} y1={40} x2={40} y2={16} stroke={c.w} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  pencil: (c) => (
    <G>
      <Path d="M10 38 L14 30 L36 8 L40 12 L18 34 Z" fill={c.a} stroke={c.s} strokeWidth={1.5} />
      <Path d="M10 38 L14 30 L18 34 Z" fill={c.s} />
    </G>
  ),
  strings: (c) => (
    <G>
      <Ellipse cx={24} cy={24} rx={15} ry={15} fill="none" stroke={c.m} strokeWidth={2} />
      <Ellipse cx={24} cy={24} rx={11} ry={11} fill="none" stroke={c.m} strokeWidth={2} />
      <Ellipse cx={24} cy={24} rx={7} ry={7} fill="none" stroke={c.m} strokeWidth={2} />
    </G>
  ),
  shim: (c) => (
    <G>
      <Path d="M8 32 L40 26 L40 32 L8 34 Z" fill={c.w} stroke={c.s} strokeWidth={1.5} />
    </G>
  ),
  spring: (c) => (
    <G>
      <Path d="M6 24 L10 24 L13 16 L17 32 L21 16 L25 32 L29 16 L33 32 L37 24 L42 24" stroke={c.m} strokeWidth={2.5} fill="none" />
    </G>
  ),
  glasses: (c) => (
    <G>
      <Rect x={6} y={18} width={15} height={12} rx={5} fill={c.f} stroke={c.s} strokeWidth={2} />
      <Rect x={27} y={18} width={15} height={12} rx={5} fill={c.f} stroke={c.s} strokeWidth={2} />
      <Path d="M21 22 Q24 19 27 22" stroke={c.s} strokeWidth={2} fill="none" />
    </G>
  ),
  file: (c) => (
    <G>
      <Rect x={6} y={21} width={14} height={6} rx={2} fill={c.w} />
      <Path d="M20 20 L42 22 L42 26 L20 28 Z" fill={c.m} stroke={c.s} strokeWidth={1} />
      {[24, 28, 32, 36].map((x) => (
        <Line key={x} x1={x} y1={21} x2={x - 2} y2={27} stroke={c.s} strokeWidth={0.8} />
      ))}
    </G>
  ),
  plate: (c) => (
    <G>
      <Rect x={6} y={16} width={36} height={16} rx={2} fill={c.m} stroke={c.s} strokeWidth={1.5} />
      <Rect x={14} y={22} width={20} height={4} rx={2} fill={c.f} />
    </G>
  ),
  phone: (c) => (
    <G>
      <Rect x={14} y={6} width={20} height={36} rx={4} fill={c.f} stroke={c.s} strokeWidth={2} />
      <Circle cx={24} cy={12} r={2.5} fill={c.a} />
    </G>
  ),
  notebook: (c) => (
    <G>
      <Rect x={12} y={8} width={24} height={32} rx={2} fill={c.f} stroke={c.s} strokeWidth={2} />
      {[16, 22, 28].map((y) => (
        <Line key={y} x1={17} y1={y} x2={31} y2={y} stroke={c.s} strokeWidth={1} />
      ))}
    </G>
  ),
  hygro: (c) => (
    <G>
      <Rect x={8} y={12} width={32} height={24} rx={4} fill={c.f} stroke={c.s} strokeWidth={2} />
      <Path d="M18 18 Q14 24 18 28 Q22 24 18 18 Z" fill={c.a} />
      <Line x1={25} y1={22} x2={34} y2={22} stroke={c.s} strokeWidth={2} />
      <Line x1={25} y1={28} x2={32} y2={28} stroke={c.s} strokeWidth={2} />
    </G>
  ),
  knife: (c) => (
    <G>
      <Rect x={6} y={20} width={24} height={9} rx={2} fill={c.a} />
      <Path d="M30 21 L42 21 L38 28 L30 28 Z" fill={c.m} />
    </G>
  ),
  strap: (c) => (
    <G>
      <Rect x={8} y={20} width={22} height={8} fill={c.s} />
      <Circle cx={34} cy={24} r={6} fill={c.m} stroke={c.s} strokeWidth={1.5} />
    </G>
  ),
  paper: (c) => (
    <G>
      <Rect x={10} y={14} width={28} height={20} fill={c.f} stroke={c.s} strokeWidth={1.5} />
      <Line x1={14} y1={20} x2={30} y2={20} stroke={c.s} strokeWidth={1} />
    </G>
  ),
  shop: (c) => (
    <G>
      <Path d="M8 22 L24 10 L40 22 L40 40 L8 40 Z" fill={c.f} stroke={c.s} strokeWidth={2} />
      <Path d="M18 40 L18 28 L30 28 L30 40" stroke={c.s} strokeWidth={2} fill="none" />
    </G>
  ),
};

/** 공구 종류에 맞는 작은 그림 */
export function ToolIcon({ kind, size = 40 }: { kind: Kind; size?: number }) {
  const p = usePalette();
  const dark = p.bg !== '#FAF7F2';
  const c: C = { s: p.text, a: p.accent, m: dark ? '#9AA3AD' : '#8C949C', w: dark ? '#6B4A2E' : '#C89B6D', f: p.card };
  return (
    <Svg viewBox="0 0 48 48" width={size} height={size}>
      {draw[kind](c)}
    </Svg>
  );
}
