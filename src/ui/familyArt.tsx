// 계열별 기타 모양 그림 (옆으로 눕힌 모습, 헤드가 오른쪽). 실제 제품을 본뜬 사진이 아니라 특징만 살린 단순한 그림이에요.
import Svg, { G, Line, Path, Rect } from 'react-native-svg';

import { usePalette } from './theme';

type Pickup = { x: number; w: number; tilt?: number; split?: boolean };

interface Shape {
  body: string;
  pickups: Pickup[];
  bass?: boolean;
  head: 'strat' | 'tele' | 'gibson' | 'pointy' | 'bass' | 'mm' | 'violin';
  fHoles?: boolean;
  bridgeX: number;
}

const strat = 'M70 40 C78 36 90 25 95 19 C98 13 90 12 84 16 C76 22 70 24 60 20 C48 14 22 8 14 24 C8 36 8 56 14 66 C22 82 48 78 60 72 C70 68 76 70 84 74 C90 77 95 74 91 68 C85 58 78 52 70 50 Z';
const offset = 'M70 40 C80 34 92 24 96 20 C98 14 90 14 84 18 C74 26 64 26 54 20 C40 12 18 14 14 28 C10 40 14 52 20 60 C26 70 28 82 46 82 C60 82 70 72 80 70 C88 70 92 66 88 62 C82 56 76 52 70 50 Z';

const shapes: Record<string, Shape> = {
  strat: { body: strat, pickups: [{ x: 62, w: 5 }, { x: 50, w: 5 }, { x: 37, w: 5, tilt: -8 }], head: 'strat', bridgeX: 26 },
  tele: {
    body: 'M70 40 C66 30 62 22 50 18 C36 12 16 14 12 30 C8 44 10 60 16 68 C26 80 50 78 62 72 C70 68 78 70 86 72 C92 74 94 70 92 66 L84 52 L70 50 Z',
    pickups: [{ x: 62, w: 5 }, { x: 30, w: 6, tilt: -10 }],
    head: 'tele',
    bridgeX: 22,
  },
  lp: {
    body: 'M70 40 C64 26 54 18 40 18 C22 18 10 28 10 45 C10 64 24 74 42 74 C56 74 62 68 72 66 C80 64 84 60 82 56 L78 50 L70 50 Z',
    pickups: [{ x: 58, w: 9 }, { x: 34, w: 9 }],
    head: 'gibson',
    bridgeX: 26,
  },
  sg: {
    body: 'M70 40 L94 22 C86 22 74 26 64 28 C50 22 22 18 14 32 C8 42 8 50 14 58 C22 72 50 68 64 62 C74 64 86 68 94 68 L70 50 Z',
    pickups: [{ x: 58, w: 9 }, { x: 34, w: 9 }],
    head: 'gibson',
    bridgeX: 26,
  },
  offset: { body: offset, pickups: [{ x: 60, w: 8 }, { x: 36, w: 8 }], head: 'strat', bridgeX: 24 },
  superstrat: {
    body: 'M70 40 C80 34 94 22 100 14 C96 14 88 16 82 18 C74 22 68 24 58 20 C46 14 22 10 14 26 C8 38 8 54 14 64 C22 80 48 78 60 72 C70 68 80 72 92 78 C94 72 86 60 70 50 Z',
    pickups: [{ x: 60, w: 9 }, { x: 34, w: 9 }],
    head: 'pointy',
    bridgeX: 24,
  },
  semi: {
    body: 'M70 40 C76 36 84 30 86 24 C87 18 80 16 74 20 C66 24 58 18 48 14 C30 8 6 16 6 45 C6 74 30 82 48 76 C58 72 66 66 74 70 C80 74 87 72 86 66 C84 60 76 54 70 50 Z',
    pickups: [{ x: 58, w: 9 }, { x: 36, w: 9 }],
    head: 'gibson',
    fHoles: true,
    bridgeX: 26,
  },
  pbass: { body: strat, pickups: [{ x: 50, w: 6, split: true }], bass: true, head: 'bass', bridgeX: 24 },
  jbass: { body: offset, pickups: [{ x: 52, w: 5 }, { x: 34, w: 5 }], bass: true, head: 'bass', bridgeX: 22 },
  mmbass: {
    body: 'M70 40 C80 34 90 26 92 20 C93 14 86 14 80 18 C72 24 64 22 54 18 C40 12 14 16 12 36 C10 54 14 70 28 76 C44 82 60 74 70 72 C78 70 86 72 88 66 C88 60 78 52 70 50 Z',
    pickups: [{ x: 34, w: 10 }],
    bass: true,
    head: 'mm',
    bridgeX: 20,
  },
  shortbass: {
    body: 'M70 40 C66 30 60 26 56 28 C50 30 48 20 36 18 C18 16 10 28 10 45 C10 62 18 74 36 72 C48 70 50 60 56 62 C60 64 66 60 70 50 Z',
    pickups: [{ x: 58, w: 6 }, { x: 42, w: 6 }],
    bass: true,
    head: 'violin',
    bridgeX: 28,
  },
};

const heads: Record<Shape['head'], string> = {
  strat: 'M0 -6 L16 -9 C22 -11 30 -8 30 -3 C30 2 26 3 22 4 L0 6 Z',
  tele: 'M0 -6 L22 -8 C27 -8 28 -4 26 0 L24 6 L0 6 Z',
  gibson: 'M0 -6 L26 -9 L24 0 L26 9 L0 6 Z',
  pointy: 'M0 -6 L30 -2 L32 4 L0 6 Z',
  bass: 'M0 -6 L18 -10 C26 -12 34 -8 33 -3 C32 2 28 3 24 4 L0 6 Z',
  mm: 'M0 -6 L14 -9 C26 -12 34 -6 32 0 C30 6 20 8 12 7 L0 6 Z',
  violin: 'M0 -5 L22 -6 C28 -6 28 6 22 6 L0 5 Z',
};

/** 계열 모양 그림 */
export function FamilyArt({ id, width = 120 }: { id: string; width?: number }) {
  const p = usePalette();
  const s = shapes[id];
  if (!s) return null;
  const dark = p.bg !== '#FAF7F2';
  const wood = dark ? '#6B4A2E' : '#D9B48A';
  const neck = dark ? '#8A6A48' : '#C89B6D';
  const metal = dark ? '#9AA3AD' : '#8C949C';
  const neckEnd = s.bass ? 178 : 160;
  const strings = s.bass ? 4 : 6;
  return (
    <Svg viewBox={s.bass ? '0 0 216 90' : '0 0 200 90'} style={{ width, aspectRatio: s.bass ? 216 / 90 : 200 / 90 }}>
      <Rect x={66} y={40} width={neckEnd - 66} height={10} fill={neck} stroke={p.text} strokeWidth={1} />
      <G transform={`translate(${neckEnd} 45)`}>
        <Path d={heads[s.head]} fill={neck} stroke={p.text} strokeWidth={1} />
      </G>
      <Path d={s.body} fill={wood} stroke={p.text} strokeWidth={1.4} strokeLinejoin="round" />
      {s.fHoles ? (
        <G stroke={p.text} strokeWidth={1.4} fill="none">
          <Path d="M44 24 C40 26 46 30 42 32" />
          <Path d="M44 58 C40 60 46 64 42 66" />
        </G>
      ) : null}
      {s.pickups.map((pk) =>
        pk.split ? (
          <G key={pk.x}>
            <Rect x={pk.x} y={36} width={pk.w} height={9} fill={p.text} />
            <Rect x={pk.x + pk.w + 1} y={45} width={pk.w} height={9} fill={p.text} />
          </G>
        ) : (
          <Rect key={pk.x} x={pk.x} y={34} width={pk.w} height={22} rx={2} fill={p.text} transform={pk.tilt ? `rotate(${pk.tilt} ${pk.x + pk.w / 2} 45)` : undefined} />
        ),
      )}
      <Rect x={s.bridgeX} y={35} width={5} height={20} fill={metal} />
      {Array.from({ length: strings }, (_, i) => {
        const y = 41 + ((i + 0.5) * 8) / strings;
        return <Line key={i} x1={s.bridgeX + 2} y1={y} x2={neckEnd + 4} y2={y} stroke={metal} strokeWidth={0.6} />;
      })}
    </Svg>
  );
}
