// 용어 사전 그림: 부품은 기타 전체 그림에서 위치를 표시하고, 개념은 작은 도식으로 보여 줍니다
import type { ReactNode } from 'react';
import Svg, { Circle, G, Line, Path, Rect, Text as T } from 'react-native-svg';

import type { IllustrationKey } from '@/illustrations';
import type { ToolIcon as ToolKind } from '@/content/toolCatalog';
import { usePalette } from './theme';
import { ToolIcon } from './toolIcon';

interface C {
  s: string;
  a: string;
  m: string;
  w: string;
  n: string;
  f: string;
  mu: string;
}

/* ---------- 위치 표시용 기타 (viewBox 200x90, 헤드가 오른쪽) ---------- */

const BODY = 'M70 40 C78 36 90 25 95 19 C98 13 90 12 84 16 C76 22 70 24 60 20 C48 14 22 8 14 24 C8 36 8 56 14 66 C22 82 48 78 60 72 C70 68 76 70 84 74 C90 77 95 74 91 68 C85 58 78 52 70 50 Z';

function Guitar({ c, children }: { c: C; children?: ReactNode }) {
  return (
    <G>
      <Rect x={66} y={40} width={94} height={10} fill={c.n} stroke={c.s} strokeWidth={1} />
      {Array.from({ length: 12 }, (_, i) => (
        <Line key={i} x1={72 + i * 7.4} y1={40} x2={72 + i * 7.4} y2={50} stroke={c.m} strokeWidth={0.8} />
      ))}
      <Path d="M160 39 L176 36 C182 34 192 37 192 42 C192 47 188 48 184 49 L160 51 Z" fill={c.n} stroke={c.s} strokeWidth={1} />
      {[166, 172, 178, 184, 190].map((x) => (
        <Circle key={x} cx={x - 2} cy={38} r={1.6} fill={c.m} />
      ))}
      <Path d={BODY} fill={c.w} stroke={c.s} strokeWidth={1.2} />
      {[62, 50, 37].map((x) => (
        <Rect key={x} x={x} y={35} width={5} height={20} rx={1.5} fill={c.s} />
      ))}
      <Rect x={26} y={35} width={5} height={20} fill={c.m} />
      {[30, 38, 46].map((x, i) => (
        <Circle key={x} cx={x} cy={66 - i * 2} r={2.6} fill={c.f} stroke={c.s} strokeWidth={0.8} />
      ))}
      <Line x1={52} y1={62} x2={56} y2={58} stroke={c.s} strokeWidth={1.5} />
      <Circle cx={24} cy={72} r={2.4} fill={c.m} stroke={c.s} strokeWidth={0.8} />
      {Array.from({ length: 6 }, (_, i) => (
        <Line key={i} x1={28} y1={41 + i * 1.6} x2={162} y2={41 + i * 1.6} stroke={c.m} strokeWidth={0.4} />
      ))}
      <Rect x={159} y={40} width={2.5} height={10} fill={c.f} stroke={c.s} strokeWidth={0.6} />
      {children}
    </G>
  );
}

/** 강조 테두리 */
const Ring = ({ c, x, y, w, h }: { c: C; x: number; y: number; w: number; h: number }) => (
  <Rect x={x} y={y} width={w} height={h} rx={4} fill="none" stroke={c.a} strokeWidth={2.4} />
);

type Locate =
  | 'neck' | 'head' | 'board' | 'fret' | 'nut' | 'truss' | 'bridge' | 'saddle' | 'trem' | 'locking'
  | 'tuners' | 'pickups' | 'single' | 'pole' | 'pots' | 'selector' | 'jack' | 'scale' | 'open';

function locate(c: C, part: Locate): ReactNode {
  switch (part) {
    case 'neck':
      return <Ring c={c} x={64} y={37} w={99} h={16} />;
    case 'head':
      return <Ring c={c} x={159} y={32} w={36} h={22} />;
    case 'board':
      return <Rect x={66} y={40} width={94} height={10} fill={c.a} opacity={0.45} />;
    case 'fret':
      return <Ring c={c} x={124} y={36} w={14} h={18} />;
    case 'nut':
      return <Ring c={c} x={155} y={36} w={11} h={18} />;
    case 'truss':
      return (
        <G>
          <Line x1={70} y1={45} x2={160} y2={45} stroke={c.a} strokeWidth={2} strokeDasharray="4 2" />
          <Ring c={c} x={155} y={38} w={12} h={14} />
        </G>
      );
    case 'bridge':
    case 'saddle':
      return <Ring c={c} x={22} y={31} w={13} h={28} />;
    case 'trem':
      return (
        <G>
          <Path d="M28 56 Q30 66 40 72" stroke={c.s} strokeWidth={1.6} fill="none" />
          <Ring c={c} x={20} y={31} w={24} h={44} />
        </G>
      );
    case 'locking':
      return (
        <G>
          <Ring c={c} x={22} y={31} w={13} h={28} />
          <Ring c={c} x={155} y={36} w={11} h={18} />
        </G>
      );
    case 'tuners':
      return <Ring c={c} x={161} y={33} w={32} h={9} />;
    case 'pickups':
      return <Ring c={c} x={34} y={32} w={36} h={26} />;
    case 'single':
      return <Ring c={c} x={59} y={32} w={11} h={26} />;
    case 'pole':
      return (
        <G>
          <Ring c={c} x={59} y={32} w={11} h={26} />
          {[38, 41, 44, 47, 50, 53].map((y) => (
            <Circle key={y} cx={64.5} cy={y} r={1} fill={c.f} />
          ))}
        </G>
      );
    case 'pots':
      return <Ring c={c} x={25} y={57} w={27} h={14} />;
    case 'selector':
      return <Ring c={c} x={49} y={55} w={10} h={10} />;
    case 'jack':
      return <Ring c={c} x={19} y={67} w={10} h={10} />;
    case 'scale':
      return (
        <G>
          <Line x1={29} y1={30} x2={160} y2={30} stroke={c.a} strokeWidth={1.6} />
          <Line x1={29} y1={26} x2={29} y2={34} stroke={c.a} strokeWidth={1.6} />
          <Line x1={160} y1={26} x2={160} y2={34} stroke={c.a} strokeWidth={1.6} />
        </G>
      );
    case 'open':
      return <Path d="M30 41 Q95 34 160 41" stroke={c.a} strokeWidth={1.6} fill="none" />;
  }
}

/* ---------- 개념 그림 (viewBox 200x90) ---------- */

const concepts: Record<string, (c: C) => ReactNode> = {
  relief: (c) => (
    <G>
      <Path d="M20 50 Q100 66 180 50 L180 60 Q100 76 20 60 Z" fill={c.n} stroke={c.s} />
      <Line x1={20} y1={44} x2={180} y2={44} stroke={c.a} strokeWidth={1.5} />
      <Line x1={100} y1={46} x2={100} y2={56} stroke={c.a} strokeWidth={1.2} strokeDasharray="2 2" />
    </G>
  ),
  bolt: (c) => (
    <G>
      <Rect x={20} y={40} width={90} height={26} fill={c.w} stroke={c.s} />
      <Rect x={70} y={30} width={110} height={10} fill={c.n} stroke={c.s} />
      {[80, 96].map((x) => (
        <G key={x}>
          <Line x1={x} y1={66} x2={x} y2={34} stroke={c.m} strokeWidth={2.5} />
          <Rect x={x - 5} y={66} width={10} height={3} fill={c.m} />
        </G>
      ))}
    </G>
  ),
  setneck: (c) => (
    <G>
      <Rect x={20} y={40} width={90} height={26} fill={c.w} stroke={c.s} />
      <Path d="M70 30 L180 30 L180 40 L110 40 L110 50 L70 50 Z" fill={c.n} stroke={c.s} />
      <Path d="M70 50 L110 50" stroke={c.a} strokeWidth={3} />
    </G>
  ),
  neckthru: (c) => (
    <G>
      <Rect x={20} y={40} width={90} height={26} fill={c.w} stroke={c.s} />
      <Rect x={20} y={40} width={90} height={10} fill={c.n} stroke={c.s} />
      <Rect x={20} y={30} width={160} height={10} fill={c.n} stroke={c.s} />
      <Path d="M20 30 L180 30" stroke={c.a} strokeWidth={2} />
    </G>
  ),
  fretend: (c) => (
    <G>
      <Rect x={30} y={30} width={140} height={30} fill={c.n} stroke={c.s} />
      {[60, 100, 140].map((x) => (
        <Rect key={x} x={x} y={24} width={4} height={42} fill={c.m} />
      ))}
      <Circle cx={102} cy={66} r={9} fill="none" stroke={c.a} strokeWidth={2} />
    </G>
  ),
  shim: (c) => (
    <G>
      <Rect x={20} y={50} width={90} height={20} fill={c.w} stroke={c.s} />
      <Path d="M70 50 L110 50 L110 46 Z" fill={c.a} />
      <Path d="M70 50 L180 38 L180 28 L70 40 Z" fill={c.n} stroke={c.s} />
    </G>
  ),
  gauge: (c) => (
    <G>
      {[1, 1.6, 2.2, 2.8, 3.4, 4.2].map((w, i) => (
        <Line key={i} x1={20} y1={20 + i * 10} x2={180} y2={20 + i * 10} stroke={c.m} strokeWidth={w} />
      ))}
      <T x={186} y={24} fontSize={9} fill={c.mu}>10</T>
      <T x={186} y={74} fontSize={9} fill={c.mu}>46</T>
    </G>
  ),
  tension: (c) => (
    <G>
      <Line x1={30} y1={45} x2={170} y2={45} stroke={c.m} strokeWidth={2} />
      <Path d="M30 45 L14 45" stroke={c.a} strokeWidth={2} />
      <Path d="M14 41 L6 45 L14 49 Z" fill={c.a} />
      <Path d="M170 45 L186 45" stroke={c.a} strokeWidth={2} />
      <Path d="M186 41 L194 45 L186 49 Z" fill={c.a} />
    </G>
  ),
  round: (c) => (
    <G>
      <Rect x={20} y={36} width={160} height={18} fill={c.m} />
      {Array.from({ length: 20 }, (_, i) => (
        <Circle key={i} cx={24 + i * 8} cy={45} r={4} fill={c.f} stroke={c.s} strokeWidth={0.8} />
      ))}
    </G>
  ),
  flat: (c) => (
    <G>
      <Rect x={20} y={36} width={160} height={18} fill={c.m} />
      {Array.from({ length: 20 }, (_, i) => (
        <Rect key={i} x={20 + i * 8} y={37} width={7} height={16} fill={c.f} stroke={c.s} strokeWidth={0.6} />
      ))}
    </G>
  ),
  dropd: (c) => (
    <G>
      {['E', 'A', 'D', 'G', 'B', 'E'].map((n, i) => (
        <T key={i} x={30 + i * 28} y={40} fontSize={16} fontWeight="700" fill={i === 0 ? c.mu : c.s} textAnchor="middle">
          {n}
        </T>
      ))}
      <Path d="M30 48 L30 60" stroke={c.a} strokeWidth={2} />
      <Path d="M26 58 L30 64 L34 58 Z" fill={c.a} />
      <T x={30} y={82} fontSize={16} fontWeight="900" fill={c.a} textAnchor="middle">D</T>
    </G>
  ),
  hum: (c) => (
    <G>
      <Path d={Array.from({ length: 17 }, (_, i) => `${i ? 'L' : 'M'}${20 + i * 10} ${45 + (i % 2 ? -14 : 14)}`).join(' ')} stroke={c.a} strokeWidth={2} fill="none" />
    </G>
  ),
  ground: (c) => (
    <G>
      <Line x1={100} y1={14} x2={100} y2={46} stroke={c.s} strokeWidth={2} />
      <Line x1={76} y1={46} x2={124} y2={46} stroke={c.s} strokeWidth={2.5} />
      <Line x1={84} y1={56} x2={116} y2={56} stroke={c.s} strokeWidth={2.5} />
      <Line x1={92} y1={66} x2={108} y2={66} stroke={c.s} strokeWidth={2.5} />
    </G>
  ),
  shield: (c) => (
    <G>
      <Rect x={50} y={16} width={100} height={60} rx={14} fill={c.w} stroke={c.s} />
      <Rect x={60} y={26} width={80} height={40} rx={8} fill={c.m} stroke={c.a} strokeWidth={2} />
      <T x={100} y={50} fontSize={10} fill={c.s} textAnchor="middle">동판·도전 페인트</T>
    </G>
  ),
  split: (c) => (
    <G>
      <Rect x={60} y={20} width={80} height={22} rx={4} fill={c.s} />
      <Rect x={60} y={46} width={80} height={22} rx={4} fill={c.mu} opacity={0.35} />
      <T x={150} y={35} fontSize={16} fill={c.a}>켜짐</T>
      <T x={150} y={61} fontSize={16} fill={c.mu}>꺼짐</T>
    </G>
  ),
  active: (c) => (
    <G>
      <Rect x={70} y={22} width={60} height={46} rx={5} fill={c.f} stroke={c.s} strokeWidth={2} />
      <Rect x={84} y={14} width={10} height={8} fill={c.s} />
      <Rect x={106} y={14} width={10} height={8} fill={c.s} />
      <T x={100} y={52} fontSize={18} fontWeight="900" fill={c.a} textAnchor="middle">9V</T>
    </G>
  ),
  action: (c) => (
    <G>
      <Rect x={20} y={56} width={160} height={14} fill={c.n} stroke={c.s} />
      <Rect x={96} y={50} width={8} height={6} fill={c.m} />
      <Line x1={20} y1={34} x2={180} y2={34} stroke={c.m} strokeWidth={2} />
      <Line x1={112} y1={36} x2={112} y2={50} stroke={c.a} strokeWidth={1.5} />
      <T x={118} y={46} fontSize={16} fill={c.a}>줄 높이</T>
    </G>
  ),
  fbradius: (c) => (
    <G>
      <Path d="M30 46 A120 120 0 0 1 170 46 L170 76 L30 76 Z" fill={c.n} stroke={c.s} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 45 + i * 22;
        const y = 46 - (Math.sqrt(120 * 120 - (x - 100) ** 2) - Math.sqrt(120 * 120 - 70 * 70)) - 8;
        return <Circle key={i} cx={x} cy={y} r={3} fill={c.m} />;
      })}
      <Path d="M30 30 A120 120 0 0 1 170 30" stroke={c.a} strokeWidth={1.5} strokeDasharray="3 3" fill="none" />
    </G>
  ),
  bridgeradius: (c) => (
    <G>
      <Rect x={26} y={60} width={148} height={12} fill={c.m} stroke={c.s} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 32 + i * 24;
        const h = 14 + (Math.sqrt(150 * 150 - (x + 9 - 100) ** 2) - Math.sqrt(150 * 150 - 72 * 72));
        return <Rect key={i} x={x} y={60 - h} width={18} height={h} fill={c.f} stroke={c.s} />;
      })}
      <Path d="M30 44 A150 150 0 0 1 170 44" stroke={c.a} strokeWidth={1.5} strokeDasharray="3 3" fill="none" />
    </G>
  ),
  intonation: (c) => (
    <G>
      <Rect x={70} y={30} width={60} height={30} fill={c.m} stroke={c.s} />
      <Path d="M60 45 L40 45" stroke={c.a} strokeWidth={2} />
      <Path d="M42 40 L32 45 L42 50 Z" fill={c.a} />
      <Path d="M140 45 L160 45" stroke={c.a} strokeWidth={2} />
      <Path d="M158 40 L168 45 L158 50 Z" fill={c.a} />
    </G>
  ),
  buzz: (c) => (
    <G>
      <Rect x={20} y={56} width={160} height={14} fill={c.n} stroke={c.s} />
      {[60, 100, 140].map((x) => (
        <Rect key={x} x={x - 3} y={50} width={6} height={6} fill={c.m} />
      ))}
      <Path d="M20 40 Q100 62 180 40" stroke={c.m} strokeWidth={2} fill="none" />
      <Circle cx={100} cy={50} r={8} fill="none" stroke={c.a} strokeWidth={2} />
      <T x={100} y={22} fontSize={16} fill={c.a} textAnchor="middle">지르르</T>
    </G>
  ),
  cents: (c) => (
    <G>
      <Path d="M40 70 A60 60 0 0 1 160 70" stroke={c.s} strokeWidth={2} fill="none" />
      <Line x1={100} y1={70} x2={110} y2={18} stroke={c.a} strokeWidth={3} />
      <T x={40} y={86} fontSize={16} fill={c.mu} textAnchor="middle">-50</T>
      <T x={160} y={86} fontSize={16} fill={c.mu} textAnchor="middle">+50</T>
    </G>
  ),
  dead: (c) => (
    <G>
      <Path d="M20 45 Q30 15 40 45 Q50 72 60 45 Q66 34 72 45 Q76 52 80 45 L180 45" stroke={c.a} strokeWidth={2} fill="none" />
      <T x={130} y={36} fontSize={16} fill={c.mu} textAnchor="middle">금방 사라지는 음</T>
    </G>
  ),
  sustain: (c) => (
    <G>
      <Path d={Array.from({ length: 33 }, (_, i) => `${i ? 'L' : 'M'}${20 + i * 5} ${45 + (i % 2 ? -1 : 1) * 28 * Math.exp(-i / 22)}`).join(' ')} stroke={c.a} strokeWidth={1.6} fill="none" />
    </G>
  ),
  harmonics: (c) => (
    <G>
      <Path d="M20 45 Q60 20 100 45 Q140 70 180 45" stroke={c.m} strokeWidth={2} fill="none" />
      <Path d="M20 45 Q60 70 100 45 Q140 20 180 45" stroke={c.m} strokeWidth={2} fill="none" strokeDasharray="4 3" />
      <Circle cx={100} cy={45} r={6} fill="none" stroke={c.a} strokeWidth={2} />
    </G>
  ),
  output: (c) => (
    <G>
      {[16, 28, 42, 58].map((h, i) => (
        <Rect key={i} x={50 + i * 28} y={74 - h} width={18} height={h} fill={i === 3 ? c.a : c.mu} />
      ))}
    </G>
  ),
  peak: (c) => (
    <G>
      <Path d="M20 60 L90 58 Q120 52 130 24 Q140 52 160 72 L180 80" stroke={c.a} strokeWidth={2} fill="none" />
      <T x={130} y={18} fontSize={16} fill={c.mu} textAnchor="middle">강조되는 고음</T>
    </G>
  ),
  setup: (c) => (
    <G>
      <Path d="M20 45 Q100 52 180 45" stroke={c.m} strokeWidth={2} fill="none" />
      <Line x1={20} y1={58} x2={180} y2={58} stroke={c.n} strokeWidth={8} />
    </G>
  ),
};

type Art = { locate: Locate } | { concept: keyof typeof concepts } | { tool: ToolKind };

const termArts: Record<string, Art> = {
  넥: { locate: 'neck' },
  헤드: { locate: 'head' },
  지판: { locate: 'board' },
  프렛: { locate: 'fret' },
  너트: { locate: 'nut' },
  트러스로드: { locate: 'truss' },
  '넥 휨': { concept: 'relief' },
  '볼트 온': { concept: 'bolt' },
  '셋 넥': { concept: 'setneck' },
  '넥 스루': { concept: 'neckthru' },
  스케일: { locate: 'scale' },
  '프렛 끝 튀어나옴': { concept: 'fretend' },
  '지판 곡률': { concept: 'fbradius' },
  '브릿지 곡률': { concept: 'bridgeradius' },
  심: { concept: 'shim' },
  브릿지: { locate: 'bridge' },
  새들: { locate: 'saddle' },
  트레몰로: { locate: 'trem' },
  '더블락킹 트레몰로': { locate: 'locking' },
  튠오매틱: { locate: 'bridge' },
  줄감개: { locate: 'tuners' },
  '줄 굵기': { concept: 'gauge' },
  장력: { concept: 'tension' },
  '라운드 와운드': { concept: 'round' },
  '플랫 와운드': { concept: 'flat' },
  개방현: { locate: 'open' },
  '드롭 D': { concept: 'dropd' },
  픽업: { locate: 'pickups' },
  싱글코일: { locate: 'single' },
  험버커: { concept: 'split' },
  험: { concept: 'hum' },
  폴피스: { locate: 'pole' },
  포트: { locate: 'pots' },
  셀렉터: { locate: 'selector' },
  잭: { locate: 'jack' },
  접지: { concept: 'ground' },
  쉴딩: { concept: 'shield' },
  '코일 스플릿': { concept: 'split' },
  액티브: { concept: 'active' },
  납땜: { tool: 'iron' },
  셋업: { concept: 'setup' },
  '줄 높이': { concept: 'action' },
  인토네이션: { concept: 'intonation' },
  버징: { concept: 'buzz' },
  '필러 게이지': { tool: 'feeler' },
  센트: { concept: 'cents' },
  '데드 스팟': { concept: 'dead' },
  서스테인: { concept: 'sustain' },
  하모닉스: { concept: 'harmonics' },
  출력: { concept: 'output' },
  '공진 피크': { concept: 'peak' },
};

/** 용어마다 함께 볼 자세한 그림 */
export const termIllustrations: Record<string, IllustrationKey> = {
  트러스로드: 'truss-direction',
  '넥 휨': 'relief-states',
  스케일: 'scale-length',
  '지판 곡률': 'radius',
  '브릿지 곡률': 'radius',
  '프렛 끝 튀어나옴': 'fret-end',
  심: 'neck-shim',
  새들: 'saddle-height',
  트레몰로: 'trem-claw',
  '더블락킹 트레몰로': 'floyd-parts',
  튠오매틱: 'bridge-tom',
  줄감개: 'wind-standard',
  픽업: 'pickup-structure',
  싱글코일: 'pickup-single-views',
  험버커: 'pickup-humbucker-views',
  험: 'hum-cancel',
  포트: 'pot-structure',
  셀렉터: 'switch-5way',
  납땜: 'solder-joint',
  '줄 높이': 'action-measure',
  인토네이션: 'intonation',
  '공진 피크': 'resonant-peak',
  너트: 'nut-check',
};

export function hasTermArt(term: string) {
  return term in termArts;
}

/** 용어 옆 작은 그림 */
export function TermArt({ term, width = 96 }: { term: string; width?: number }) {
  const p = usePalette();
  const art = termArts[term];
  if (!art) return null;
  const dark = p.bg !== '#FAF7F2';
  const c: C = {
    s: p.text,
    a: p.accent,
    m: dark ? '#9AA3AD' : '#8C949C',
    w: dark ? '#6B4A2E' : '#D9B48A',
    n: dark ? '#8A6A48' : '#C89B6D',
    f: p.card,
    mu: p.muted,
  };
  if ('tool' in art) return <ToolIcon kind={art.tool} size={width * 0.45} />;
  return (
    <Svg viewBox="0 0 200 90" style={{ width, aspectRatio: 200 / 90 }}>
      {'locate' in art ? <Guitar c={c}>{locate(c, art.locate)}</Guitar> : concepts[art.concept](c)}
    </Svg>
  );
}
