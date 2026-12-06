// 설명용 그림. 모두 이 앱을 위해 직접 그린 도식이며, 영상 캡처나 외부 이미지를 쓰지 않습니다.
// 각 그림은 viewBox 320x180 기준으로 그려지고, 화면 너비에 맞춰 늘어납니다.

import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, G, Line, Path, Polygon, Rect, Text as T } from 'react-native-svg';

import { usePalette } from '@/ui/theme';

interface Ink {
  line: string; // 기본 선
  wood: string; // 나무
  metal: string; // 금속(프렛, 새들)
  string: string; // 줄
  accent: string; // 강조(화살표, 측정값)
  good: string;
  bad: string;
  text: string;
}

function useInk(): Ink {
  const p = usePalette();
  const dark = p.bg !== '#FAF7F2';
  return {
    line: p.text,
    wood: dark ? '#6B4A2E' : '#C89B6D',
    metal: dark ? '#9AA3AD' : '#8C949C',
    string: dark ? '#D9D2C7' : '#4A4440',
    accent: p.accent,
    good: dark ? '#7FCB86' : '#2E7D32',
    bad: dark ? '#F08A7A' : '#C0392B',
    text: p.text,
  };
}

const W = 320;
const H = 180;

function Arrow({ x1, y1, x2, y2, color, both = false }: { x1: number; y1: number; x2: number; y2: number; color: string; both?: boolean }) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = (x: number, y: number, a: number) => {
    const s = 7;
    const p1 = `${x},${y}`;
    const p2 = `${x - s * Math.cos(a - 0.45)},${y - s * Math.sin(a - 0.45)}`;
    const p3 = `${x - s * Math.cos(a + 0.45)},${y - s * Math.sin(a + 0.45)}`;
    return <Polygon points={`${p1} ${p2} ${p3}`} fill={color} />;
  };
  return (
    <G>
      <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={2} />
      {head(x2, y2, ang)}
      {both ? head(x1, y1, ang + Math.PI) : null}
    </G>
  );
}

function Label({ x, y, children, color, size = 11, anchor = 'middle', bold = false }: { x: number; y: number; children: string; color: string; size?: number; anchor?: 'start' | 'middle' | 'end'; bold?: boolean }) {
  return (
    <T x={x} y={y} fill={color} fontSize={size} fontWeight={bold ? '700' : '400'} textAnchor={anchor}>
      {children}
    </T>
  );
}

/* ---------- 넥 ---------- */

/** 카포 + 마지막 프렛 누르고 가운데 틈 재기 */
function ReliefMeasure({ k }: { k: Ink }) {
  const frets = Array.from({ length: 12 }, (_, i) => 30 + i * 23);
  // 과장된 휨: 가운데가 아래로 처진 지판
  const boardY = (x: number) => 120 + 10 * Math.sin(((x - 20) / 280) * Math.PI);
  return (
    <G>
      <Path d={`M20 ${boardY(20)} ${frets.map((x) => `L${x} ${boardY(x)}`).join(' ')} L300 ${boardY(300)} L300 150 L20 150 Z`} fill={k.wood} />
      {frets.map((x) => (
        <Rect key={x} x={x - 2} y={boardY(x) - 6} width={4} height={6} fill={k.metal} />
      ))}
      {/* 줄: 1프렛과 마지막 프렛을 잇는 직선 */}
      <Line x1={15} y1={boardY(30) - 6} x2={305} y2={boardY(283) - 6} stroke={k.string} strokeWidth={1.6} />
      {/* 카포 */}
      <Rect x={22} y={boardY(30) - 26} width={14} height={20} rx={3} fill={k.line} />
      <Label x={29} y={boardY(30) - 32} color={k.text}>카포</Label>
      {/* 손가락 */}
      <Circle cx={283} cy={boardY(283) - 16} r={9} fill={k.accent} opacity={0.85} />
      <Label x={310} y={boardY(283) - 30} color={k.text} anchor="end">마지막 프렛 누르기</Label>
      {/* 가운데 틈 */}
      <Arrow x1={168} y1={boardY(168) - 6.5 - 13} x2={168} y2={boardY(168) - 6.5} color={k.accent} both />
      <Label x={168} y={176} color={k.accent} bold>7~9프렛: 이 틈을 잰다</Label>
      <Label x={160} y={22} color={k.text} size={10}>(휨은 이해하기 쉽게 과장해서 그렸습니다)</Label>
    </G>
  );
}

/** 넥 상태 세 가지 */
function ReliefStates({ k }: { k: Ink }) {
  const rows = [
    { y: 40, sag: -6, label: '역휨(백보우): 줄이 닿고 떨림 → 트러스로드 풀기', color: k.bad },
    { y: 95, sag: 4, label: '적당한 휨: 명함 한 장 정도 틈', color: k.good },
    { y: 150, sag: 14, label: '과한 휨: 틈이 큼, 줄이 높음 → 조이기', color: k.bad },
  ];
  return (
    <G>
      {rows.map((r) => (
        <G key={r.y}>
          <Path d={`M20 ${r.y} Q160 ${r.y + r.sag * 2} 300 ${r.y}`} stroke={k.wood} strokeWidth={9} fill="none" strokeLinecap="round" />
          <Line x1={20} y1={r.y - 8} x2={300} y2={r.y - 8} stroke={k.string} strokeWidth={1.4} strokeDasharray="4 3" />
          <Label x={160} y={r.y - 14} color={r.color} bold>{r.label}</Label>
        </G>
      ))}
    </G>
  );
}

/** 트러스로드 방향 (렌치를 넣는 쪽에서 볼 때) */
function TrussDirection({ k }: { k: Ink }) {
  return (
    <G>
      <Circle cx={160} cy={92} r={26} fill={k.metal} />
      <Polygon points="160,74 175,83 175,101 160,110 145,101 145,83" fill={k.line} opacity={0.75} />
      {/* 시계 방향 */}
      <Path d="M200 92 A40 40 0 0 0 160 52" stroke={k.good} strokeWidth={3} fill="none" />
      <Polygon points="160,52 170,46 170,58" fill={k.good} />
      <Label x={250} y={60} color={k.good} bold>시계 방향 = 조이기</Label>
      <Label x={250} y={76} color={k.text} size={10}>넥이 펴짐 · 줄이 낮아짐</Label>
      {/* 반시계 */}
      <Path d="M120 92 A40 40 0 0 0 160 132" stroke={k.accent} strokeWidth={3} fill="none" />
      <Polygon points="160,132 150,126 150,138" fill={k.accent} />
      <Label x={70} y={128} color={k.accent} bold>반시계 = 풀기</Label>
      <Label x={70} y={144} color={k.text} size={10}>넥이 더 휨 · 줄이 높아짐</Label>
      <Label x={160} y={22} color={k.text} bold>렌치를 넣는 쪽에서 바라볼 때</Label>
      <Label x={160} y={172} color={k.bad} size={11} bold>한 번에 1/8바퀴(45°)씩만!</Label>
    </G>
  );
}

/* ---------- 줄 높이, 인토네이션, 픽업 ---------- */

/** 12프렛에서 줄 높이 재기 */
function ActionMeasure({ k }: { k: Ink }) {
  return (
    <G>
      <Rect x={20} y={120} width={280} height={30} fill={k.wood} />
      {[60, 130, 200, 270].map((x) => (
        <Rect key={x} x={x - 3} y={112} width={6} height={8} rx={2} fill={k.metal} />
      ))}
      <Label x={130} y={168} color={k.text}>12프렛 (기타는 17프렛에서 재기도 함)</Label>
      <Line x1={10} y1={84} x2={310} y2={84} stroke={k.string} strokeWidth={3} />
      <Label x={300} y={76} color={k.text} anchor="end">줄</Label>
      {/* 자 */}
      <Rect x={150} y={40} width={12} height={72} fill="none" stroke={k.line} strokeWidth={1.5} />
      {Array.from({ length: 9 }, (_, i) => (
        <Line key={i} x1={150} y1={48 + i * 8} x2={i % 2 ? 155 : 158} y2={48 + i * 8} stroke={k.line} strokeWidth={1} />
      ))}
      <Arrow x1={178} y1={85.5} x2={178} y2={112} color={k.accent} both />
      <Label x={186} y={103} color={k.accent} anchor="start" bold>프렛 윗면 ↔ 줄 아랫면</Label>
      <Label x={60} y={30} color={k.text}>자를 프렛 위에 세우고</Label>
    </G>
  );
}

/** 개별 새들 높이 나사 */
function SaddleHeight({ k }: { k: Ink }) {
  return (
    <G>
      <Rect x={20} y={130} width={280} height={14} fill={k.metal} opacity={0.6} />
      <Label x={160} y={162} color={k.text}>브릿지 판</Label>
      <Rect x={95} y={92} width={130} height={30} rx={4} fill={k.metal} />
      <Line x1={20} y1={86} x2={300} y2={86} stroke={k.string} strokeWidth={2.5} />
      {[125, 195].map((x) => (
        <G key={x}>
          <Rect x={x - 5} y={104} width={10} height={30} fill={k.line} opacity={0.75} />
          <Circle cx={x} cy={98} r={6} fill={k.line} />
        </G>
      ))}
      <Label x={160} y={50} color={k.text} bold>양쪽 높이 나사를 같은 만큼 돌리기</Label>
      <Arrow x1={60} y1={110} x2={60} y2={72} color={k.good} />
      <Label x={60} y={64} color={k.good}>시계: 올라감</Label>
      <Arrow x1={260} y1={72} x2={260} y2={110} color={k.accent} />
      <Label x={260} y={64} color={k.accent}>반시계: 내려감</Label>
      <Label x={160} y={30} color={k.text} size={10}>(대부분의 육각 나사 기준. 새들이 기울지 않게)</Label>
    </G>
  );
}

/** 인토네이션: 샤프/플랫 판정과 새들 이동 방향 */
function Intonation({ k }: { k: Ink }) {
  return (
    <G>
      <Label x={70} y={24} color={k.text} size={10}>넥 쪽 ←</Label>
      <Label x={250} y={24} color={k.text} size={10}>→ 엔드핀 쪽</Label>
      {/* 위: 샤프 */}
      <Line x1={20} y1={60} x2={300} y2={60} stroke={k.string} strokeWidth={2} />
      <Rect x={190} y={56} width={36} height={14} rx={3} fill={k.metal} />
      <Arrow x1={232} y1={63} x2={272} y2={63} color={k.accent} />
      <Label x={160} y={88} color={k.accent} bold>12프렛 음이 높다(♯) → 새들을 뒤로 (줄을 길게)</Label>
      {/* 아래: 플랫 */}
      <Line x1={20} y1={120} x2={300} y2={120} stroke={k.string} strokeWidth={2} />
      <Rect x={190} y={116} width={36} height={14} rx={3} fill={k.metal} />
      <Arrow x1={184} y1={123} x2={144} y2={123} color={k.good} />
      <Label x={160} y={150} color={k.good} bold>12프렛 음이 낮다(♭) → 새들을 앞으로 (줄을 짧게)</Label>
      <Label x={160} y={172} color={k.text} size={10}>비교: 12프렛 하모닉(또는 개방현) vs 12프렛을 눌렀을 때</Label>
    </G>
  );
}

/** 픽업 높이 */
function PickupHeight({ k }: { k: Ink }) {
  return (
    <G>
      <Rect x={40} y={110} width={240} height={36} rx={8} fill={k.line} opacity={0.85} />
      {[70, 110, 150, 190, 230, 270].map((x) => (
        <Circle key={x} cx={x - 10} cy={110} r={4} fill={k.metal} />
      ))}
      {/* 줄: 왼쪽(굵은 줄)이 더 멀리 */}
      <Circle cx={60} cy={82} r={4} fill={k.string} />
      <Circle cx={260} cy={92} r={2.2} fill={k.string} />
      <Arrow x1={60} y1={88} x2={60} y2={109} color={k.accent} both />
      <Arrow x1={260} y1={96} x2={260} y2={109} color={k.accent} both />
      <Label x={60} y={70} color={k.text}>굵은 줄 쪽</Label>
      <Label x={60} y={170} color={k.accent} bold>조금 더 멀게</Label>
      <Label x={260} y={70} color={k.text}>얇은 줄 쪽</Label>
      <Label x={260} y={170} color={k.accent} bold>조금 더 가깝게</Label>
      <Label x={160} y={28} color={k.text} bold>마지막 프렛을 누른 상태에서</Label>
      <Label x={160} y={44} color={k.text} size={10}>폴피스 윗면 ↔ 줄 아랫면 거리를 잰다 (줄 방향에서 본 그림)</Label>
    </G>
  );
}

/* ---------- 줄 감기: 줄감개 종류 ---------- */

function Post({ k, x, y, h = 70 }: { k: Ink; x: number; y: number; h?: number }) {
  return <Rect x={x - 9} y={y} width={18} height={h} rx={3} fill={k.metal} />;
}

/** 일반 줄감개: 위에서 아래로 감기 */
function WindStandard({ k }: { k: Ink }) {
  const wraps = [70, 80, 90];
  return (
    <G>
      <Rect x={20} y={130} width={280} height={16} fill={k.wood} />
      <Label x={160} y={164} color={k.text}>헤드</Label>
      <Post k={k} x={110} y={56} />
      {wraps.map((y) => (
        <Path key={y} d={`M101 ${y} Q110 ${y + 6} 119 ${y + 4}`} stroke={k.string} strokeWidth={2.4} fill="none" />
      ))}
      <Line x1={119} y1={100} x2={300} y2={114} stroke={k.string} strokeWidth={2.4} />
      <Label x={250} y={102} color={k.text}>너트 방향 →</Label>
      <Arrow x1={145} y1={62} x2={145} y2={100} color={k.accent} />
      <Label x={152} y={60} color={k.accent} anchor="start" bold>위에서 아래로 차곡차곡</Label>
      <Label x={60} y={30} color={k.text} size={11} bold>감은 줄 2~3바퀴</Label>
      <Label x={60} y={46} color={k.text} size={11} bold>민 줄 3~5바퀴</Label>
      <Label x={160} y={178} color={k.text} size={10}>줄이 헤드 안쪽을 지나도록, 너트 쪽 각도가 깊어지게</Label>
    </G>
  );
}

/** 빈티지(구멍이 가운데 수직으로 뚫린) 줄감개 */
function WindVintage({ k }: { k: Ink }) {
  return (
    <G>
      <Rect x={20} y={130} width={280} height={16} fill={k.wood} />
      <Post k={k} x={90} y={56} />
      <Rect x={87} y={52} width={6} height={30} fill={k.line} />
      <Label x={90} y={140} color={k.text} size={10}>가운데 구멍 + 세로 홈</Label>
      <Path d="M90 62 L90 80 Q90 90 104 90" stroke={k.string} strokeWidth={2.4} fill="none" />
      <Line x1={104} y1={90} x2={300} y2={110} stroke={k.string} strokeWidth={2.4} />
      <G>
        <Label x={124} y={36} color={k.accent} anchor="start" size={10} bold>① 다음 기둥쯤 길이에서 직각으로 꺾기</Label>
        <Label x={124} y={54} color={k.accent} anchor="start" size={10} bold>② 꺾은 곳에서 2~3cm 남기고 자르기</Label>
        <Label x={124} y={72} color={k.accent} anchor="start" size={10} bold>③ 구멍에 꽂고 아래로 감기</Label>
      </G>
      <Label x={160} y={170} color={k.text} size={10}>줄 끝이 구멍 안에 숨어 손을 찌르지 않는 방식</Label>
    </G>
  );
}

/** 락킹 줄감개 */
function WindLocking({ k }: { k: Ink }) {
  return (
    <G>
      <Rect x={20} y={130} width={280} height={16} fill={k.wood} />
      <Post k={k} x={110} y={66} h={60} />
      <Rect x={98} y={40} width={24} height={22} rx={4} fill={k.line} opacity={0.8} />
      <Label x={110} y={32} color={k.text} size={10}>뒤쪽 잠금 다이얼</Label>
      <Line x1={40} y1={96} x2={300} y2={106} stroke={k.string} strokeWidth={2.4} />
      <Arrow x1={70} y1={84} x2={30} y2={84} color={k.accent} />
      <Label x={136} y={46} color={k.accent} anchor="start" size={10} bold>① 구멍에 통과시켜 팽팽하게 당기고</Label>
      <Label x={136} y={62} color={k.accent} anchor="start" size={10} bold>② 다이얼로 잠그고</Label>
      <Label x={136} y={78} color={k.accent} anchor="start" size={10} bold>③ 1바퀴 미만만 감아 튜닝</Label>
      <Label x={50} y={78} color={k.accent} size={10}>당기기</Label>
      <Label x={160} y={170} color={k.text} size={10}>감는 양이 적어 튜닝이 빨리 안정됩니다</Label>
    </G>
  );
}

/* ---------- 줄 끼우기: 브릿지 종류 ---------- */

/** 스트랫 트레몰로 / 바디 관통형: 뒤에서 넣기 */
function BridgeThroughBody({ k }: { k: Ink }) {
  return (
    <G>
      <Rect x={20} y={70} width={280} height={60} fill={k.wood} />
      <Label x={40} y={104} color={k.text} anchor="start">바디 (옆에서 본 단면)</Label>
      <Rect x={180} y={60} width={50} height={12} fill={k.metal} />
      <Rect x={196} y={72} width={24} height={50} fill={k.metal} opacity={0.75} />
      <Circle cx={208} cy={140} r={5} fill={k.accent} />
      <Path d="M208 136 L208 66 L160 50 L20 50" stroke={k.string} strokeWidth={2.2} fill="none" />
      <Arrow x1={240} y1={160} x2={214} y2={142} color={k.accent} />
      <Label x={252} y={166} color={k.accent} anchor="start" bold>뒷면에서 넣기</Label>
      <Label x={90} y={40} color={k.text}>← 넥 방향으로 당기기</Label>
      <Label x={160} y={22} color={k.text} size={10}>볼엔드(동그란 끝)가 블록·페룰에 걸릴 때까지</Label>
    </G>
  );
}

/** 튠오매틱 + 스톱테일 */
function BridgeTOM({ k }: { k: Ink }) {
  return (
    <G>
      <Rect x={20} y={110} width={280} height={30} fill={k.wood} />
      {/* 브릿지 */}
      <Rect x={110} y={86} width={30} height={10} fill={k.metal} />
      <Rect x={118} y={96} width={6} height={14} fill={k.line} opacity={0.7} />
      <Label x={125} y={80} color={k.text} size={10}>튠오매틱 브릿지</Label>
      {/* 스톱바 */}
      <Rect x={200} y={88} width={34} height={16} rx={8} fill={k.metal} />
      <Rect x={212} y={104} width={10} height={6} fill={k.line} opacity={0.7} />
      <Label x={217} y={80} color={k.text} size={10}>스톱바 테일피스</Label>
      <Circle cx={244} cy={96} r={4} fill={k.accent} />
      <Path d="M240 96 L130 86 L20 86" stroke={k.string} strokeWidth={2.2} fill="none" />
      <Arrow x1={290} y1={70} x2={250} y2={92} color={k.accent} />
      <Label x={260} y={58} color={k.accent} bold>뒤쪽에서 넣어 앞으로</Label>
      <Label x={160} y={170} color={k.text} size={10}>줄을 갈 때 브릿지가 빠져 떨어지지 않게 한 줄씩!</Label>
    </G>
  );
}

/** 랩어라운드(바 브릿지) */
function BridgeWrap({ k }: { k: Ink }) {
  return (
    <G>
      <Rect x={20} y={110} width={280} height={30} fill={k.wood} />
      <Rect x={150} y={80} width={44} height={22} rx={10} fill={k.metal} />
      <Rect x={166} y={102} width={10} height={8} fill={k.line} opacity={0.7} />
      <Circle cx={140} cy={94} r={4} fill={k.accent} />
      <Path d="M144 94 L152 92 Q172 70 194 84 L196 80 Q172 62 150 80 L20 80" stroke={k.string} strokeWidth={2.2} fill="none" />
      <Arrow x1={90} y1={130} x2={132} y2={100} color={k.accent} />
      <Label x={80} y={150} color={k.accent} bold>앞(넥 쪽)에서 넣어</Label>
      <Label x={200} y={52} color={k.accent} bold>위로 감아 넘기기</Label>
      <Label x={160} y={172} color={k.text} size={10}>스톱바와 넣는 방향이 반대인 경우가 많아요</Label>
    </G>
  );
}

/** 베이스 브릿지 (탑로드) */
function BridgeBass({ k }: { k: Ink }) {
  return (
    <G>
      <Rect x={20} y={100} width={280} height={40} fill={k.wood} />
      <Path d="M150 100 L150 78 L280 78 L280 100" fill={k.metal} />
      <Rect x={170} y={70} width={30} height={10} rx={3} fill={k.line} opacity={0.6} />
      <Circle cx={262} cy={89} r={6} fill={k.accent} />
      <Path d="M256 89 L200 70 L20 64" stroke={k.string} strokeWidth={3.4} fill="none" />
      <Arrow x1={300} y1={60} x2={270} y2={84} color={k.accent} />
      <Label x={240} y={48} color={k.accent} bold>브릿지 뒤 구멍으로 넣기</Label>
      <Label x={160} y={164} color={k.text} size={10}>바디 관통형 베이스는 뒷면에서 넣습니다</Label>
    </G>
  );
}

/* ---------- 관리 ---------- */

/** 프렛 광택: 지판 보호 */
function FretGuard({ k }: { k: Ink }) {
  return (
    <G>
      <Rect x={20} y={90} width={280} height={50} fill={k.wood} />
      {[70, 160, 250].map((x) => (
        <Rect key={x} x={x - 3} y={82} width={6} height={8} rx={2} fill={k.metal} />
      ))}
      <Rect x={130} y={84} width={60} height={20} fill={k.line} opacity={0.35} />
      <Rect x={130} y={84} width={60} height={20} fill="none" stroke={k.line} strokeWidth={1.5} />
      <Label x={160} y={124} color={k.text}>프렛 가드 / 마스킹 테이프</Label>
      <Arrow x1={120} y1={60} x2={200} y2={60} color={k.accent} both />
      <Label x={160} y={48} color={k.accent} bold>프렛 방향으로 문지르기</Label>
      <Label x={160} y={164} color={k.text} size={10}>지판 나무는 가리고 프렛만 드러나게</Label>
    </G>
  );
}

/** 헐거운 스트랩 버튼 */
function StrapButton({ k }: { k: Ink }) {
  return (
    <G>
      <Rect x={20} y={40} width={140} height={110} fill={k.wood} />
      <Rect x={60} y={86} width={100} height={12} fill="#0000" stroke={k.line} strokeDasharray="3 3" />
      <Label x={90} y={130} color={k.text}>헐거워진 나사 구멍</Label>
      <Rect x={70} y={89} width={80} height={6} fill={k.accent} opacity={0.8} />
      <Label x={110} y={80} color={k.accent} bold>이쑤시개 + 목공 풀</Label>
      <Rect x={190} y={80} width={20} height={24} rx={8} fill={k.metal} />
      <Path d="M210 92 L260 92" stroke={k.line} strokeWidth={4} />
      <Label x={240} y={128} color={k.text}>마른 뒤 잘라내고</Label>
      <Label x={240} y={144} color={k.text}>나사 다시 박기</Label>
    </G>
  );
}

/* ---------- 레벨 3 ---------- */

/** 트레몰로 스프링 클로 (뒷면 공간) */
function TremClaw({ k }: { k: Ink }) {
  return (
    <G>
      <Rect x={20} y={30} width={280} height={120} rx={10} fill={k.wood} />
      <Rect x={60} y={50} width={200} height={80} rx={6} fill={k.line} opacity={0.15} />
      {/* 트레몰로 블록 */}
      <Rect x={210} y={62} width={30} height={56} fill={k.metal} />
      <Label x={225} y={58} color={k.text} size={10}>블록</Label>
      {/* 스프링 */}
      {[74, 90, 106].map((y) => (
        <Path key={y} d={`M210 ${y} ${Array.from({ length: 10 }, (_, i) => `L${200 - i * 9} ${y + (i % 2 ? -4 : 4)}`).join(' ')} L110 ${y}`} stroke={k.line} strokeWidth={1.6} fill="none" />
      ))}
      {/* 클로 */}
      <Rect x={96} y={64} width={14} height={52} fill={k.metal} />
      <Line x1={96} y1={68} x2={70} y2={68} stroke={k.line} strokeWidth={3} />
      <Line x1={96} y1={112} x2={70} y2={112} stroke={k.line} strokeWidth={3} />
      <Label x={103} y={130} color={k.text} size={10}>클로</Label>
      <Label x={46} y={72} color={k.accent} size={10} bold>나사</Label>
      <Label x={46} y={116} color={k.accent} size={10} bold>나사</Label>
      <Label x={160} y={22} color={k.text} bold>기타 뒷면 커버를 연 모습</Label>
      <Label x={160} y={166} color={k.accent} size={11} bold>조이면 브릿지 뒤쪽이 내려가고, 풀면 올라가요</Label>
    </G>
  );
}

/** 너트 높이 점검: 3프렛 누르고 1프렛 위 틈 */
function NutCheck({ k }: { k: Ink }) {
  return (
    <G>
      <Rect x={20} y={110} width={280} height={30} fill={k.wood} />
      <Rect x={20} y={86} width={22} height={24} fill={k.metal} opacity={0.9} />
      <Label x={31} y={80} color={k.text} size={10}>너트</Label>
      {[100, 180, 260].map((x, i) => (
        <G key={x}>
          <Rect x={x - 3} y={102} width={6} height={8} rx={2} fill={k.metal} />
          <Label x={x} y={156} color={k.text} size={10}>{`${i + 1}프렛`}</Label>
        </G>
      ))}
      <Line x1={42} y1={88} x2={300} y2={101} stroke={k.string} strokeWidth={2.2} />
      <Circle cx={230} cy={92} r={9} fill={k.accent} opacity={0.85} />
      <Label x={230} y={76} color={k.text} size={10}>2·3프렛 사이를 누름</Label>
      <Arrow x1={100} y1={92} x2={100} y2={101.5} color={k.accent} both />
      <Label x={100} y={56} color={k.accent} bold>1프렛 위 틈</Label>
      <Label x={100} y={70} color={k.accent} size={10}>종이 한 장 정도면 정상</Label>
      <Label x={160} y={176} color={k.text} size={10}>틈이 없으면 너트가 낮고, 크면 너트가 높아요</Label>
    </G>
  );
}

/** 프렛 끝 정리: 줄 방향으로 비스듬히 */
function FretEnd({ k }: { k: Ink }) {
  return (
    <G>
      {/* 넥 단면 */}
      <Path d="M60 120 Q160 150 260 120 L260 150 L60 150 Z" fill={k.wood} />
      <Path d="M60 120 Q160 104 260 120" stroke={k.metal} strokeWidth={8} fill="none" />
      <Path d="M260 120 L276 118" stroke={k.bad} strokeWidth={6} />
      <Label x={272} y={142} color={k.bad} size={10} bold>튀어나옴</Label>
      {/* 줄 */}
      <G transform="rotate(-35 250 80)">
        <Rect x={200} y={70} width={110} height={14} rx={3} fill={k.line} opacity={0.8} />
      </G>
      <Label x={120} y={40} color={k.accent} bold>쇠줄을 약 35° 기울여서</Label>
      <Label x={120} y={56} color={k.accent} size={10}>넥 옆면을 따라 가볍게 한 방향으로</Label>
      <Label x={160} y={172} color={k.text} size={10}>지판 옆면과 바디는 마스킹 테이프로 보호 (넥을 옆에서 본 단면)</Label>
    </G>
  );
}

/** 넥 심: 포켓 전체 길이 쐐기형 */
function NeckShim({ k }: { k: Ink }) {
  return (
    <G>
      <Rect x={20} y={110} width={280} height={40} fill={k.wood} />
      <Label x={250} y={140} color={k.text} size={10}>바디</Label>
      {/* 쐐기 심 */}
      <Polygon points="40,110 200,110 200,104" fill={k.accent} />
      <Label x={120} y={98} color={k.accent} bold>쐐기형 심 (포켓 전체 길이)</Label>
      <Label x={206} y={106} color={k.accent} size={10} anchor="start">끝 0.5~1mm</Label>
      <Label x={40} y={128} color={k.text} size={10} anchor="start">← 넥 쪽(얇게)</Label>
      {/* 넥 힐 */}
      <Polygon points="20,70 200,64 200,104 40,110 20,110" fill={k.wood} opacity={0.65} />
      <Label x={110} y={60} color={k.text} size={10}>넥 힐</Label>
      <Label x={160} y={172} color={k.text} size={10}>짧은 종이 조각은 빈 틈이 생겨 넥이 휠 수 있어요</Label>
    </G>
  );
}

/** 플로이드로즈: 새들 클램프와 락킹 너트 */
function FloydParts({ k }: { k: Ink }) {
  return (
    <G>
      {/* 새들 */}
      <Rect x={30} y={80} width={110} height={30} rx={4} fill={k.metal} />
      <Rect x={44} y={70} width={20} height={12} fill={k.line} opacity={0.8} />
      <Label x={54} y={64} color={k.accent} size={10} bold>클램프 볼트</Label>
      <Line x1={70} y1={90} x2={160} y2={90} stroke={k.string} strokeWidth={2.2} />
      <Label x={85} y={130} color={k.text} size={10}>볼엔드를 잘라낸 줄 끝을 끼움</Label>
      <Label x={85} y={146} color={k.text} size={10} bold>① 새들</Label>
      {/* 너트 */}
      <Rect x={200} y={84} width={90} height={14} fill={k.metal} />
      <Rect x={210} y={70} width={30} height={14} rx={3} fill={k.line} opacity={0.8} />
      <Rect x={250} y={70} width={30} height={14} rx={3} fill={k.line} opacity={0.8} />
      <Line x1={160} y1={90} x2={300} y2={90} stroke={k.string} strokeWidth={2.2} />
      <Label x={245} y={62} color={k.accent} size={10} bold>너트 잠금 블록</Label>
      <Label x={245} y={130} color={k.text} size={10}>튜닝을 다 맞춘 뒤 마지막에 잠금</Label>
      <Label x={245} y={146} color={k.text} size={10} bold>② 락킹 너트</Label>
      <Label x={160} y={24} color={k.text} bold>플로이드로즈는 줄을 양쪽에서 “잠가” 고정해요</Label>
    </G>
  );
}

/** 프렛 로커: 프렛 3개에 걸쳐 흔들리는지 */
function FretRocker({ k }: { k: Ink }) {
  const xs = [60, 120, 180, 240];
  return (
    <G>
      <Rect x={20} y={110} width={280} height={30} fill={k.wood} />
      {xs.map((x, i) => (
        <Rect key={x} x={x - 4} y={i === 2 ? 96 : 100} width={8} height={i === 2 ? 14 : 10} rx={3} fill={i === 2 ? k.bad : k.metal} />
      ))}
      <G transform="rotate(-4 180 90)">
        <Rect x={110} y={86} width={140} height={8} rx={2} fill={k.line} opacity={0.85} />
      </G>
      <Arrow x1={118} y1={70} x2={118} y2={84} color={k.accent} />
      <Arrow x1={244} y1={64} x2={244} y2={78} color={k.accent} />
      <Label x={180} y={40} color={k.accent} bold>양 끝을 번갈아 눌러 “딸깍” 흔들리면</Label>
      <Label x={180} y={56} color={k.accent} size={10}>가운데 프렛이 높은 것</Label>
      <Label x={180} y={160} color={k.bad} size={10} bold>높은 프렛</Label>
      <Label x={160} y={176} color={k.text} size={10}>프렛 3개씩 옮겨 가며 넥 전체를 확인</Label>
    </G>
  );
}

/** 좋은 납땜과 냉납 */
function SolderJoint({ k }: { k: Ink }) {
  const lug = (x: number) => (
    <G>
      <Rect x={x - 10} y={96} width={20} height={50} rx={3} fill={k.metal} />
      <Circle cx={x} cy={108} r={4} fill={k.line} opacity={0.5} />
    </G>
  );
  return (
    <G>
      {/* 좋은 납땜 */}
      {lug(90)}
      <Line x1={30} y1={70} x2={88} y2={106} stroke={k.accent} strokeWidth={3} />
      <Path d="M72 120 Q90 86 108 120 Z" fill={k.metal} stroke={k.line} strokeWidth={1} opacity={0.95} />
      <Path d="M82 112 Q88 100 94 108" stroke="#ffffff" strokeWidth={2} fill="none" opacity={0.9} />
      <Label x={90} y={40} color={k.good} bold>좋은 납땜</Label>
      <Label x={90} y={164} color={k.text} size={10}>반짝이고 매끈한 산 모양</Label>
      {/* 냉납 */}
      {lug(230)}
      <Line x1={170} y1={70} x2={228} y2={106} stroke={k.accent} strokeWidth={3} />
      <Circle cx={232} cy={104} r={14} fill={k.line} opacity={0.45} />
      <Circle cx={226} cy={100} r={2} fill={k.line} opacity={0.4} />
      <Circle cx={238} cy={108} r={2} fill={k.line} opacity={0.4} />
      <Label x={230} y={40} color={k.bad} bold>냉납</Label>
      <Label x={230} y={164} color={k.text} size={10}>회색 방울처럼 얹혀 있음</Label>
      <Label x={160} y={178} color={k.text} size={9}>인두는 선과 단자에 함께 대고, 실납은 그 반대편에</Label>
    </G>
  );
}

/* ---------- 레지스트리 ---------- */

const registry = {
  'relief-measure': { C: ReliefMeasure, caption: '줄을 직선자로 만들어 넥 휨 재기' },
  'relief-states': { C: ReliefStates, caption: '넥 상태 세 가지' },
  'truss-direction': { C: TrussDirection, caption: '트러스로드 돌리는 방향 (대부분의 경우)' },
  'action-measure': { C: ActionMeasure, caption: '줄 높이(액션) 재기' },
  'saddle-height': { C: SaddleHeight, caption: '개별 새들 높이 조절' },
  intonation: { C: Intonation, caption: '인토네이션: 새들을 어느 쪽으로?' },
  'pickup-height': { C: PickupHeight, caption: '픽업 높이 재기' },
  'wind-standard': { C: WindStandard, caption: '일반 줄감개에 감기' },
  'wind-vintage': { C: WindVintage, caption: '빈티지 스타일 줄감개' },
  'wind-locking': { C: WindLocking, caption: '락킹 줄감개' },
  'bridge-through-body': { C: BridgeThroughBody, caption: '스트랫 트레몰로 / 바디 관통형' },
  'bridge-tom': { C: BridgeTOM, caption: '튠오매틱 + 스톱바' },
  'bridge-wrap': { C: BridgeWrap, caption: '랩어라운드 브릿지' },
  'bridge-bass': { C: BridgeBass, caption: '베이스 브릿지' },
  'fret-guard': { C: FretGuard, caption: '프렛 광택 낼 때 지판 보호' },
  'strap-button': { C: StrapButton, caption: '헐거운 스트랩 버튼 고치기' },
  'trem-claw': { C: TremClaw, caption: '트레몰로 스프링과 클로 나사' },
  'nut-check': { C: NutCheck, caption: '너트 높이 점검' },
  'fret-end': { C: FretEnd, caption: '튀어나온 프렛 끝 다듬기' },
  'neck-shim': { C: NeckShim, caption: '볼트온 넥 심(shim)' },
  'floyd-parts': { C: FloydParts, caption: '플로이드로즈의 두 잠금 장치' },
  'fret-rocker': { C: FretRocker, caption: '프렛 로커로 높은 프렛 찾기' },
  'solder-joint': { C: SolderJoint, caption: '좋은 납땜과 냉납' },
} satisfies Record<string, { C: (p: { k: Ink }) => ReactNode; caption: string }>;

export type IllustrationKey = keyof typeof registry;

export function Illustration({ name }: { name: IllustrationKey }) {
  const k = useInk();
  const p = usePalette();
  const { C, caption } = registry[name];
  return (
    <View style={[styles.box, { backgroundColor: p.card, borderColor: p.border }]}>
      <Svg width="100%" height={undefined} viewBox={`0 0 ${W} ${H}`} style={{ aspectRatio: W / H }}>
        <C k={k} />
      </Svg>
      <Text style={[styles.caption, { color: p.muted }]}>{caption}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderWidth: 1, borderRadius: 14, padding: 8, gap: 4 },
  caption: { fontSize: 13, textAlign: 'center', paddingBottom: 4 },
});
