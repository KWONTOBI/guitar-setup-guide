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
      {/* 시계 방향: 12시 → 3시 */}
      <Path d="M160 52 A40 40 0 0 1 199 84" stroke={k.good} strokeWidth={3} fill="none" />
      <Polygon points="200,98 193,84 207,84" fill={k.good} />
      <Label x={250} y={60} color={k.good} bold>시계 방향 = 조이기</Label>
      <Label x={250} y={76} color={k.text} size={10}>넥이 펴짐 · 줄이 낮아짐</Label>
      {/* 반시계 방향: 9시 → 6시 */}
      <Path d="M120 92 A40 40 0 0 0 152 131" stroke={k.accent} strokeWidth={3} fill="none" />
      <Polygon points="166,132 152,125 152,139" fill={k.accent} />
      <Label x={70} y={128} color={k.accent} bold>반시계 = 풀기</Label>
      <Label x={70} y={144} color={k.text} size={10}>넥이 더 휨 · 줄이 높아짐</Label>
      <Label x={160} y={22} color={k.text} bold>렌치를 넣는 쪽에서 바라볼 때</Label>
      <Label x={160} y={172} color={k.bad} size={11} bold>한 번에 1/16바퀴(22.5°)씩만!</Label>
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
      <Label x={200} y={168} color={k.text}>12프렛 (기타는 17프렛에서 재기도 함)</Label>
      <Line x1={10} y1={84} x2={310} y2={84} stroke={k.string} strokeWidth={3} />
      <Label x={300} y={76} color={k.text} anchor="end">줄</Label>
      {/* 자: 0 눈금 끝이 프렛 윗면에 닿게 */}
      <Rect x={194} y={40} width={12} height={72} fill={k.metal} opacity={0.25} stroke={k.line} strokeWidth={1.5} />
      {Array.from({ length: 9 }, (_, i) => (
        <Line key={i} x1={194} y1={112 - i * 8} x2={i % 2 ? 199 : 202} y2={112 - i * 8} stroke={k.line} strokeWidth={1} />
      ))}
      <Arrow x1={182} y1={85.5} x2={182} y2={112} color={k.accent} both />
      <Label x={176} y={103} color={k.accent} anchor="end" bold>프렛 윗면 ↔ 줄 아랫면</Label>
      <Label x={200} y={30} color={k.text}>자를 프렛 위에 세우고</Label>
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

/** 옆에서 본 헤드와 너트. 너트 윗면이 줄감개에 감긴 줄보다 높다 */
function HeadSide({ k, nutLabel = true }: { k: Ink; nutLabel?: boolean }) {
  return (
    <G>
      <Rect x={20} y={126} width={222} height={16} fill={k.wood} />
      <Rect x={240} y={118} width={80} height={28} fill={k.wood} />
      <Rect x={252} y={110} width={68} height={8} fill={k.line} opacity={0.45} />
      <Rect x={240} y={100} width={12} height={18} rx={2} fill="#EFE8DA" stroke={k.line} strokeWidth={1} />
      {nutLabel ? <Label x={246} y={160} color={k.text} size={10}>너트</Label> : null}
    </G>
  );
}

/** 일반 줄감개: 위에서 아래로 감기 */
function WindStandard({ k }: { k: Ink }) {
  const wraps = [100, 107, 114];
  return (
    <G>
      <HeadSide k={k} />
      <Label x={110} y={160} color={k.text} size={10}>헤드</Label>
      <Post k={k} x={110} y={72} h={54} />
      {wraps.map((y) => (
        <Path key={y} d={`M101 ${y} Q110 ${y + 6} 119 ${y + 4}`} stroke={k.string} strokeWidth={2.4} fill="none" />
      ))}
      <Path d="M119 118 L241 100 L320 100" stroke={k.string} strokeWidth={2.4} fill="none" />
      <Arrow x1={134} y1={78} x2={134} y2={108} color={k.accent} />
      <Label x={142} y={84} color={k.accent} anchor="start" bold>위에서 아래로 차곡차곡</Label>
      <Label x={60} y={30} color={k.text} size={11} bold>감은 줄 2~3바퀴</Label>
      <Label x={60} y={46} color={k.text} size={11} bold>민 줄 3~5바퀴</Label>
      <Label x={160} y={176} color={k.text} size={10}>아래쪽에 감길수록 너트에서 내려오는 각도가 깊어져요</Label>
    </G>
  );
}

/** 빈티지(구멍이 가운데 수직으로 뚫린) 줄감개 */
function WindVintage({ k }: { k: Ink }) {
  const wraps = [100, 107, 114];
  return (
    <G>
      <HeadSide k={k} />
      <Post k={k} x={90} y={72} h={54} />
      <Rect x={87} y={68} width={6} height={30} fill={k.line} />
      <Line x1={90} y1={76} x2={90} y2={98} stroke={k.string} strokeWidth={2.4} />
      {wraps.map((y) => (
        <Path key={y} d={`M81 ${y} Q90 ${y + 6} 99 ${y + 4}`} stroke={k.string} strokeWidth={2.4} fill="none" />
      ))}
      <Path d="M99 118 L241 100 L320 100" stroke={k.string} strokeWidth={2.4} fill="none" />
      <Label x={90} y={160} color={k.text} size={10}>가운데 구멍 + 세로 홈</Label>
      <G>
        <Label x={118} y={30} color={k.accent} anchor="start" size={10} bold>① 다음 기둥쯤 길이에서 직각으로 꺾기</Label>
        <Label x={118} y={46} color={k.accent} anchor="start" size={10} bold>② 꺾은 곳에서 2~3cm 남기고 자르기</Label>
        <Label x={118} y={62} color={k.accent} anchor="start" size={10} bold>③ 구멍에 꽂고 아래로 감기</Label>
      </G>
      <Label x={160} y={176} color={k.text} size={10}>줄 끝이 구멍 안에 숨어 손을 찌르지 않는 방식</Label>
    </G>
  );
}

/** 락킹 줄감개 */
function WindLocking({ k }: { k: Ink }) {
  return (
    <G>
      <HeadSide k={k} nutLabel={false} />
      <Label x={24} y={122} color={k.text} size={9} anchor="start">헤드 앞면</Label>
      <Label x={24} y={153} color={k.text} size={9} anchor="start">헤드 뒷면</Label>
      <Post k={k} x={110} y={80} h={46} />
      {/* 헤드 뒷면의 몸통과 잠금 다이얼 */}
      <Rect x={98} y={142} width={24} height={8} fill={k.metal} />
      <Rect x={94} y={150} width={32} height={12} rx={4} fill={k.line} opacity={0.85} />
      {[100, 106, 112, 118].map((x) => (
        <Line key={x} x1={x + 2} y1={151} x2={x + 2} y2={161} stroke={k.metal} strokeWidth={1.2} />
      ))}
      <Arrow x1={160} y1={157} x2={132} y2={157} color={k.accent} />
      <Label x={164} y={161} color={k.accent} size={10} anchor="start" bold>뒷면 잠금 다이얼</Label>
      {/* 줄: 기둥 구멍을 지나 왼쪽으로 당김 */}
      <Line x1={30} y1={112} x2={241} y2={100} stroke={k.string} strokeWidth={2.4} />
      <Circle cx={110} cy={107.5} r={3} fill={k.line} />
      <Arrow x1={70} y1={98} x2={30} y2={100} color={k.accent} />
      <Label x={50} y={92} color={k.accent} size={10}>당기기</Label>
      <Label x={136} y={34} color={k.accent} anchor="start" size={10} bold>① 구멍에 통과시켜 팽팽하게 당기고</Label>
      <Label x={136} y={50} color={k.accent} anchor="start" size={10} bold>② 뒷면 다이얼을 돌려 잠그고</Label>
      <Label x={136} y={66} color={k.accent} anchor="start" size={10} bold>③ 1바퀴 미만만 감아 튜닝</Label>
      <Label x={160} y={177} color={k.text} size={10}>감는 양이 적어 튜닝이 빨리 안정됩니다</Label>
    </G>
  );
}

/* ---------- 줄 끼우기: 브릿지 종류 ---------- */

/** 스트랫 트레몰로 / 바디 관통형: 뒤에서 넣기 */
function BridgeThroughBody({ k }: { k: Ink }) {
  return (
    <G>
      <Rect x={20} y={70} width={280} height={60} fill={k.wood} />
      <Label x={30} y={104} color={k.text} anchor="start">바디 (옆에서 본 단면)</Label>
      {/* 뒷면 공간과 트레몰로 블록 */}
      <Rect x={160} y={72} width={44} height={58} fill={k.line} opacity={0.2} />
      <Rect x={150} y={60} width={56} height={12} fill={k.metal} />
      <Rect x={172} y={52} width={16} height={8} rx={2} fill={k.metal} />
      <Rect x={168} y={72} width={24} height={50} fill={k.metal} />
      <Rect x={178.5} y={72} width={3} height={36} fill={k.line} opacity={0.35} />
      <Rect x={174} y={108} width={12} height={14} fill={k.line} opacity={0.35} />
      <Circle cx={180} cy={114} r={5} fill={k.accent} />
      <Path d="M180 110 L180 52 L20 44" stroke={k.string} strokeWidth={2.2} fill="none" />
      {/* 표시 */}
      <Arrow x1={220} y1={108} x2={188} y2={114} color={k.accent} />
      <Label x={224} y={104} color={k.accent} anchor="start" size={10} bold>볼엔드가 여기,</Label>
      <Label x={224} y={118} color={k.accent} anchor="start" size={10} bold>블록 안에 걸려요</Label>
      <Arrow x1={214} y1={160} x2={184} y2={127} color={k.text} />
      <Label x={220} y={166} color={k.text} anchor="start" size={10}>뒷면에서 넣기</Label>
      <Label x={80} y={34} color={k.text} size={10}>← 넥 방향으로 당기기</Label>
      <Label x={160} y={16} color={k.text} size={10}>하드테일은 블록 대신 뒷면 페룰(쇠 컵)에 걸립니다</Label>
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
      <Rect x={20} y={112} width={280} height={30} fill={k.wood} />
      <Rect x={170} y={102} width={10} height={10} fill={k.line} opacity={0.7} />
      <Rect x={150} y={78} width={50} height={24} rx={10} fill={k.metal} />
      {/* 바 안을 지나는 부분 */}
      <Line x1={150} y1={92} x2={200} y2={92} stroke={k.string} strokeWidth={2.2} strokeDasharray="4 3" />
      <Circle cx={146} cy={92} r={4.5} fill={k.accent} />
      {/* 뒤로 나와 위로 감아 넘김 */}
      <Path d="M200 92 Q212 92 211 84 Q209 75 196 75 L158 75 L20 70" stroke={k.string} strokeWidth={2.2} fill="none" />
      <Arrow x1={96} y1={124} x2={138} y2={96} color={k.accent} />
      <Label x={86} y={160} color={k.accent} bold>① 앞(넥 쪽)에서 구멍으로 넣고</Label>
      <Arrow x1={244} y1={58} x2={216} y2={78} color={k.accent} />
      <Label x={256} y={34} color={k.accent} bold>② 뒤로 나온 줄을</Label>
      <Label x={256} y={50} color={k.accent} bold>위로 넘겨 앞으로</Label>
      <Label x={175} y={124} color={k.text} size={9}>바 브릿지</Label>
      <Label x={160} y={176} color={k.text} size={10}>볼엔드는 앞쪽 구멍에 걸리고, 줄은 바 윗면을 타고 넘어가요</Label>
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
  const frets = [80, 170, 250];
  const tape = '#E6D3A3';
  return (
    <G>
      {/* 위에서 내려다본 지판 */}
      <Rect x={20} y={50} width={280} height={76} fill={k.wood} />
      {/* 마스킹 테이프: 프렛 사이 나무를 덮음 */}
      {[
        [126, 40],
        [176, 70],
        [256, 40],
      ].map(([x, w]) => (
        <Rect key={x} x={x} y={50} width={w} height={76} fill={tape} opacity={0.92} stroke={k.line} strokeWidth={0.5} />
      ))}
      {/* 프렛 가드: 프렛 하나만 드러나는 홈 */}
      <Rect x={56} y={42} width={48} height={92} rx={4} fill={k.metal} opacity={0.55} stroke={k.line} strokeWidth={1.2} />
      <Rect x={75} y={52} width={10} height={72} fill={k.wood} />
      {frets.map((x) => (
        <Rect key={x} x={x - 3} y={50} width={6} height={76} fill={k.metal} stroke={k.line} strokeWidth={0.5} />
      ))}
      <Label x={80} y={32} color={k.text} size={10} bold>프렛 가드</Label>
      <Label x={213} y={32} color={k.text} size={10} bold>마스킹 테이프</Label>
      <Arrow x1={186} y1={58} x2={186} y2={118} color={k.accent} both />
      <Label x={160} y={148} color={k.accent} bold>프렛 길이 방향으로 문지르기</Label>
      <Label x={160} y={168} color={k.text} size={10}>지판 나무는 가리고 프렛만 드러나게 (위에서 본 모습)</Label>
    </G>
  );
}

/** 헐거운 스트랩 버튼: 옆에서 자른 모습 */
function StrapButton({ k }: { k: Ink }) {
  // 버섯 모양 버튼: 둥근 머리, 가는 목(스트랩이 걸리는 곳), 넓은 받침
  const button = (x: number) => (
    <G>
      <Path d={`M${x - 16} 40 Q${x} 20 ${x + 16} 40 Z`} fill={k.metal} stroke={k.line} strokeWidth={1.2} />
      <Rect x={x - 6} y={40} width={12} height={10} fill={k.metal} stroke={k.line} strokeWidth={1.2} />
      <Rect x={x - 13} y={50} width={26} height={7} rx={2} fill={k.metal} stroke={k.line} strokeWidth={1.2} />
      {/* 펠트 와셔: 버튼과 바디 사이 */}
      <Rect x={x - 12} y={57} width={24} height={7} fill="#8A837A" stroke={k.line} strokeWidth={0.8} />
    </G>
  );
  const screw = (x: number, y: number, len: number) => (
    <G>
      <Rect x={x - 2.5} y={y} width={5} height={len} fill={k.metal} stroke={k.line} strokeWidth={1} />
      {Array.from({ length: Math.floor(len / 6) }, (_, i) => (
        <Line key={i} x1={x - 4} y1={y + 4 + i * 6} x2={x + 4} y2={y + 7 + i * 6} stroke={k.line} strokeWidth={1} />
      ))}
    </G>
  );
  return (
    <G>
      {/* 왼쪽: 구멍 채우기 */}
      <Label x={80} y={18} color={k.text} bold>1. 헐거운 구멍 채우기</Label>
      <Rect x={20} y={64} width={120} height={80} fill={k.wood} />
      <Rect x={73} y={64} width={14} height={56} fill="#0000" stroke={k.line} strokeDasharray="3 3" />
      <Rect x={76} y={68} width={3} height={50} fill={k.accent} />
      <Rect x={81} y={68} width={3} height={50} fill={k.accent} />
      <Arrow x1={110} y1={100} x2={90} y2={100} color={k.accent} />
      <Label x={116} y={92} color={k.accent} anchor="start" size={10} bold>이쑤시개</Label>
      <Label x={116} y={105} color={k.accent} anchor="start" size={10} bold>+ 목공 풀</Label>
      <Label x={80} y={160} color={k.text} size={10}>마른 뒤 바디 면에 맞춰 잘라요</Label>

      {/* 오른쪽: 버튼 다시 달기 */}
      <Label x={240} y={18} color={k.text} bold>2. 버튼 다시 달기</Label>
      <Rect x={180} y={64} width={120} height={80} fill={k.wood} />
      {screw(240, 46, 64)}
      {button(240)}
      <Label x={274} y={34} color={k.text} anchor="start" size={10}>스트랩 버튼</Label>
      <Line x1={254} y1={36} x2={272} y2={31} stroke={k.line} strokeWidth={0.8} />
      <Label x={274} y={62} color={k.text} anchor="start" size={10}>펠트 와셔</Label>
      <Line x1={252} y1={60} x2={272} y2={59} stroke={k.line} strokeWidth={0.8} />
      <Label x={196} y={100} color={k.text} anchor="end" size={10}>나사</Label>
      <Line x1={198} y1={97} x2={236} y2={92} stroke={k.line} strokeWidth={0.8} />
      <Label x={240} y={160} color={k.text} size={10}>나사를 다시 박아 단단히</Label>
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
  const frets = [60, 140, 220, 290];
  return (
    <G>
      {/* 위에서 내려다본 지판, 아래쪽 가장자리가 지판 옆면 */}
      <Rect x={20} y={28} width={290} height={68} fill={k.wood} />
      {frets.map((x) => (
        <G key={x}>
          <Rect x={x - 2.5} y={28} width={5} height={68} fill={k.metal} />
          <Rect x={x - 2.5} y={96} width={5} height={6} fill={k.bad} />
        </G>
      ))}
      {/* 프렛 베벨링 툴: 바닥은 지판 위, 쇠줄 면이 옆면 가장자리에 걸침 */}
      <Rect x={34} y={58} width={170} height={36} rx={5} fill={k.line} opacity={0.85} />
      <Rect x={34} y={92} width={170} height={12} rx={2} fill={k.metal} stroke={k.line} strokeWidth={0.8} />
      {Array.from({ length: 20 }, (_, i) => (
        <Line key={i} x1={40 + i * 8} y1={103} x2={46 + i * 8} y2={93} stroke={k.line} strokeWidth={0.8} opacity={0.6} />
      ))}
      <T x={119} y={80} fill="#FFFFFF" fontSize={11} fontWeight="700" textAnchor="middle">
        프렛 베벨링 툴
      </T>
      <Label x={306} y={118} color={k.bad} size={10} anchor="end" bold>튀어나온 프렛 끝</Label>
      <Arrow x1={50} y1={122} x2={190} y2={122} color={k.accent} />
      <Label x={120} y={140} color={k.accent} bold>바닥을 지판에 붙인 채 한 방향으로</Label>
      <Label x={165} y={20} color={k.text} size={10}>위에서 내려다본 지판 (아래쪽 끝이 지판 옆면)</Label>
      <Label x={160} y={158} color={k.text} size={10}>각도(약 35°)는 툴이 잡아 주니 밀기만 하면 돼요</Label>
      <Label x={160} y={174} color={k.text} size={10}>지판 옆면과 바디는 마스킹 테이프로 보호</Label>
    </G>
  );
}

/** 넥 심: 포켓 전체 길이 쐐기형 */
function NeckShim({ k }: { k: Ink }) {
  return (
    <G>
      {/* 넥: 들어 올린 상태 */}
      <Polygon points="0,46 206,42 206,72 0,72" fill={k.wood} stroke={k.line} strokeWidth={1} />
      <Rect x={0} y={38} width={206} height={7} fill={k.line} opacity={0.4} />
      <Label x={110} y={63} color={k.text} size={10}>넥 힐 (아랫면)</Label>
      <Arrow x1={60} y1={76} x2={60} y2={92} color={k.text} />
      <Arrow x1={170} y1={76} x2={170} y2={92} color={k.text} />
      {/* 바디와 넥 포켓 */}
      <Polygon points="20,122 212,122 212,96 300,96 300,150 20,150" fill={k.wood} stroke={k.line} strokeWidth={1} />
      <Rect x={20} y={96} width={192} height={26} fill={k.line} opacity={0.12} />
      {Array.from({ length: 12 }, (_, i) => (
        <Line key={i} x1={28 + i * 16} y1={121} x2={40 + i * 16} y2={97} stroke={k.line} strokeWidth={0.6} opacity={0.35} />
      ))}
      <Line x1={20} y1={96} x2={212} y2={96} stroke={k.line} strokeWidth={1} strokeDasharray="4 3" />
      <Label x={110} y={110} color={k.text} size={11} bold>넥 포켓 (바디의 홈)</Label>
      <Label x={256} y={128} color={k.text} size={10}>바디</Label>
      {/* 쐐기 심: 포켓 바닥 전체 */}
      <Polygon points="22,122 210,122 210,115" fill={k.accent} />
      <Label x={26} y={138} color={k.accent} size={10} anchor="start" bold>쐐기형 심: 넥 쪽은 얇게 → 끝 0.5~1mm</Label>
      <Label x={160} y={172} color={k.text} size={10}>짧은 종이 조각은 빈 틈이 생겨 넥이 휠 수 있어요</Label>
    </G>
  );
}

/** 더블락킹 트레몰로: 새들 클램프와 락킹 너트 */
function FloydParts({ k }: { k: Ink }) {
  return (
    <G>
      {/* ① 새들 (옆에서 본 모습, 왼쪽이 넥 쪽) */}
      <Rect x={20} y={118} width={130} height={8} fill={k.metal} opacity={0.6} />
      <Path d="M30 118 L30 94 Q30 84 40 84 L62 84 L62 118 Z" fill={k.metal} />
      <Rect x={68} y={92} width={24} height={26} fill={k.line} opacity={0.5} />
      <Rect x={100} y={88} width={18} height={30} fill={k.metal} />
      <Rect x={92} y={100} width={38} height={7} fill={k.line} />
      <Rect x={130} y={95} width={8} height={17} rx={2} fill={k.line} />
      <Path d="M10 80 L40 84 Q60 84 65 94 L65 114" stroke={k.string} strokeWidth={2.2} fill="none" />
      <Arrow x1={160} y1={86} x2={142} y2={99} color={k.accent} />
      <Label x={86} y={58} color={k.accent} size={10} bold>뒤쪽 나사를 조이면</Label>
      <Label x={86} y={72} color={k.accent} size={10} bold>블록이 줄 끝을 물어요</Label>
      <Label x={86} y={144} color={k.text} size={10}>볼엔드를 잘라낸 줄 끝</Label>
      <Label x={86} y={162} color={k.text} size={10} bold>① 새들</Label>
      <Line x1={172} y1={40} x2={172} y2={168} stroke={k.line} strokeWidth={1} strokeDasharray="3 3" opacity={0.5} />
      {/* ② 락킹 너트 (옆에서 본 모습) */}
      <Rect x={182} y={110} width={128} height={22} fill={k.wood} />
      <Rect x={228} y={96} width={34} height={14} fill={k.metal} />
      <Line x1={182} y1={95} x2={310} y2={95} stroke={k.string} strokeWidth={2.2} />
      <Rect x={230} y={84} width={30} height={10} rx={2} fill={k.line} opacity={0.8} />
      <Rect x={242} y={72} width={6} height={12} fill={k.line} />
      <Rect x={237} y={66} width={16} height={6} rx={1.5} fill={k.line} />
      <Arrow x1={280} y1={56} x2={257} y2={68} color={k.accent} />
      <Label x={246} y={48} color={k.accent} size={10} bold>위에서 볼트로 눌러 잠금</Label>
      <Label x={246} y={144} color={k.text} size={10}>튜닝을 다 맞춘 뒤 잠금</Label>
      <Label x={246} y={162} color={k.text} size={10} bold>② 락킹 너트</Label>
      <Label x={160} y={24} color={k.text} bold>더블락킹 트레몰로는 줄을 양쪽에서 “잠가” 고정해요</Label>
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
  const copper = '#C77B30';
  const joint = (cx: number) => (
    <G>
      {/* 피복 선 → 벗긴 구리선 → 단자 구멍 */}
      <Line x1={cx} y1={36} x2={cx} y2={70} stroke={k.accent} strokeWidth={7} strokeLinecap="round" />
      <Line x1={cx} y1={70} x2={cx} y2={134} stroke={copper} strokeWidth={3} />
      <Rect x={cx - 42} y={118} width={84} height={8} rx={2} fill={k.metal} stroke={k.line} strokeWidth={0.8} />
    </G>
  );
  return (
    <G>
      {/* 좋은 납땜 */}
      {joint(85)}
      <Path d="M57 118 C73 117 80 108 82 86 L88 86 C90 108 97 117 113 118 Z" fill="#D9DEE3" stroke={k.line} strokeWidth={1} />
      <Path d="M80 112 C84 108 85 100 85 92" stroke="#FFFFFF" strokeWidth={2} fill="none" />
      <Label x={70} y={54} color={k.text} size={9} anchor="end">선</Label>
      <Label x={40} y={126} color={k.text} size={9} anchor="end">단자</Label>
      <Label x={85} y={22} color={k.good} bold>○ 좋은 납땜</Label>
      <Label x={85} y={150} color={k.text} size={10}>반짝이는 매끈한 원뿔</Label>
      <Label x={85} y={163} color={k.text} size={10}>단자와 선에 넓게 퍼져 붙음</Label>
      <Line x1={160} y1={14} x2={160} y2={166} stroke={k.line} strokeWidth={1} strokeDasharray="3 3" opacity={0.5} />
      {/* 냉납 */}
      {joint(235)}
      <Circle cx={235} cy={100} r={16} fill="#8E8C84" stroke={k.line} strokeWidth={1} />
      {[
        [228, 94],
        [242, 98],
        [232, 106],
        [240, 90],
        [226, 104],
      ].map(([x, y]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r={1.4} fill={k.line} opacity={0.45} />
      ))}
      <Path d="M219 117 L251 117" stroke={k.bad} strokeWidth={1.5} strokeDasharray="2 2" />
      <Label x={235} y={22} color={k.bad} bold>✕ 냉납</Label>
      <Label x={235} y={150} color={k.text} size={10}>탁한 회색 공처럼 얹혀 있음</Label>
      <Label x={235} y={163} color={k.text} size={10}>단자에 녹아 붙지 않음</Label>
      <Label x={160} y={178} color={k.text} size={9}>인두는 선과 단자에 함께 대고, 실납은 그 반대편에</Label>
    </G>
  );
}

/* ---------- 기초 지식 ---------- */

/** 포텐셔미터 안쪽 구조 (뒤 뚜껑을 연 모습) */
function PotStructure({ k }: { k: Ink }) {
  const cx = 78;
  const cy = 82;
  const r = 44;
  const pt = (deg: number) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
  const [lx, ly] = pt(120);
  const [rx, ry] = pt(60);
  const [wx, wy] = pt(320);
  return (
    <G>
      <Circle cx={cx} cy={cy} r={57} fill={k.metal} opacity={0.25} stroke={k.line} strokeWidth={1} />
      {/* 저항 트랙: 아래가 뚫린 말굽 모양 */}
      <Path d={`M${lx} ${ly} A${r} ${r} 0 1 1 ${rx} ${ry}`} stroke={k.wood} strokeWidth={10} fill="none" />
      {/* 단자 */}
      <Rect x={lx - 5} y={ly} width={10} height={162 - ly} fill={k.metal} stroke={k.line} strokeWidth={0.8} />
      <Rect x={rx - 5} y={ry} width={10} height={162 - ry} fill={k.metal} stroke={k.line} strokeWidth={0.8} />
      <Rect x={cx - 5} y={cy} width={10} height={80} fill={k.metal} stroke={k.line} strokeWidth={0.8} />
      {/* 와이퍼 */}
      <Line x1={cx} y1={cy} x2={wx} y2={wy} stroke={k.accent} strokeWidth={4} strokeLinecap="round" />
      <Circle cx={cx} cy={cy} r={9} fill={k.line} />
      <Path d={`M${cx + 30} ${cy - 66} A70 70 0 0 1 ${cx + 66} ${cy - 28}`} stroke={k.accent} strokeWidth={2} fill="none" strokeDasharray="3 3" />
      <Label x={160} y={34} color={k.wood} anchor="start" bold>저항 트랙</Label>
      <Label x={160} y={48} color={k.text} anchor="start" size={10}>양 끝 사이 저항값 (예: 500k)</Label>
      <Label x={160} y={72} color={k.accent} anchor="start" bold>와이퍼</Label>
      <Label x={160} y={86} color={k.text} anchor="start" size={10}>노브를 돌리면 트랙 위를 이동</Label>
      <Label x={160} y={110} color={k.text} anchor="start" bold>가운데 단자</Label>
      <Label x={160} y={124} color={k.text} anchor="start" size={10}>와이퍼와 연결된 출력</Label>
      <Label x={160} y={148} color={k.text} anchor="start" bold>양쪽 끝 단자</Label>
      <Label x={160} y={162} color={k.text} anchor="start" size={10}>트랙의 양 끝 (입력·접지)</Label>
      <Label x={78} y={176} color={k.text} size={10}>단자 쪽에서 본 모습</Label>
    </G>
  );
}

/** 스트랫 5단 셀렉터: 위치별로 켜지는 픽업 */
function Switch5Way({ k }: { k: Ink }) {
  const rows = [
    { n: '1', on: [false, false, true], note: '레버가 브릿지 쪽 끝' },
    { n: '2', on: [false, true, true], note: '두 픽업 함께' },
    { n: '3', on: [false, true, false], note: '가운데' },
    { n: '4', on: [true, true, false], note: '두 픽업 함께' },
    { n: '5', on: [true, false, false], note: '레버가 넥 쪽 끝' },
  ];
  const cols = [
    { x: 92, label: '넥' },
    { x: 142, label: '미들' },
    { x: 192, label: '브릿지' },
  ];
  return (
    <G>
      {cols.map((c) => (
        <Label key={c.label} x={c.x} y={22} color={k.text} size={10} bold>{c.label}</Label>
      ))}
      <Label x={36} y={22} color={k.text} size={10} bold>위치</Label>
      {rows.map((r, i) => {
        const y = 32 + i * 27;
        return (
          <G key={r.n}>
            <Label x={36} y={y + 15} color={k.accent} bold>{r.n}</Label>
            {cols.map((c, j) => (
              <Rect key={c.label} x={c.x - 18} y={y + 3} width={36} height={14} rx={7} fill={r.on[j] ? k.accent : 'none'} stroke={r.on[j] ? k.accent : k.metal} strokeWidth={1.5} />
            ))}
            <Label x={222} y={y + 15} color={k.text} size={10} anchor="start">{r.note}</Label>
          </G>
        );
      })}
      <Label x={160} y={175} color={k.good} size={10} bold>2·4번: 미들 픽업이 반대로 감겨 있으면 잡음이 줄어요</Label>
    </G>
  );
}

/** 픽업 구조: 싱글코일과 험버커 (옆에서 본 단면) */
function PickupStructure({ k }: { k: Ink }) {
  const copper = '#C77B30';
  const bobbin = (x: number, w: number, poles: number) => (
    <G>
      <Rect x={x} y={62} width={w} height={6} fill={k.line} />
      <Rect x={x} y={112} width={w} height={6} fill={k.line} />
      <Rect x={x + 8} y={68} width={w - 16} height={44} fill={copper} opacity={0.8} />
      {Array.from({ length: 5 }, (_, i) => (
        <Line key={i} x1={x + 8} y1={74 + i * 8} x2={x + w - 8} y2={74 + i * 8} stroke={k.line} strokeWidth={0.6} opacity={0.4} />
      ))}
      {Array.from({ length: poles }, (_, i) => {
        const px = x + 14 + (i * (w - 28)) / Math.max(1, poles - 1);
        return <Rect key={i} x={px - 2.5} y={54} width={5} height={64} fill={k.metal} stroke={k.line} strokeWidth={0.5} />;
      })}
    </G>
  );
  return (
    <G>
      {/* 싱글코일 */}
      {bobbin(20, 110, 6)}
      <Label x={75} y={30} color={k.text} bold>싱글코일</Label>
      <Label x={75} y={44} color={k.text} size={10}>자석 폴피스 6개 + 코일 하나</Label>
      <Label x={75} y={138} color={k.bad} size={10} bold>“지~” 잡음을 함께 잡음</Label>
      {/* 험버커 */}
      {bobbin(168, 64, 3)}
      {bobbin(236, 64, 3)}
      <Rect x={200} y={120} width={68} height={10} fill={k.metal} stroke={k.line} strokeWidth={0.6} />
      <Label x={234} y={146} color={k.text} size={9}>아래에 막대 자석</Label>
      <Label x={234} y={30} color={k.text} bold>험버커</Label>
      <Label x={234} y={44} color={k.text} size={10}>코일 두 개를 반대로 감음</Label>
      <Arrow x1={200} y1={164} x2={200} y2={150} color={k.accent} />
      <Arrow x1={268} y1={150} x2={268} y2={164} color={k.accent} />
      <Label x={234} y={176} color={k.good} size={10} bold>잡음은 서로 상쇄</Label>
      <Label x={75} y={162} color={k.text} size={9}>(옆에서 자른 단면)</Label>
    </G>
  );
}

/** 스케일 길이: 너트~새들, 12프렛은 정확히 절반 */
function ScaleLength({ k }: { k: Ink }) {
  const bars = [
    { mm: 610, label: '610mm · 숏 스케일 기타' },
    { mm: 628, label: '628mm · 깁슨 계열' },
    { mm: 648, label: '648mm · 펜더 계열' },
    { mm: 864, label: '864mm · 롱 스케일 베이스' },
  ];
  const sc = 0.3;
  return (
    <G>
      {/* 위: 길이 재는 법 */}
      <Rect x={20} y={50} width={230} height={10} fill={k.wood} />
      <Rect x={20} y={40} width={6} height={20} fill="#EFE8DA" stroke={k.line} strokeWidth={0.8} />
      <Rect x={280} y={44} width={12} height={16} rx={2} fill={k.metal} />
      <Line x1={23} y1={40} x2={286} y2={44} stroke={k.string} strokeWidth={1.6} />
      <Rect x={152} y={42} width={4} height={8} fill={k.accent} />
      <Arrow x1={23} y1={28} x2={286} y2={28} color={k.text} both />
      <Label x={154} y={22} color={k.text} size={10} bold>스케일 = 너트 ~ 새들 (12프렛 거리 × 2)</Label>
      <Label x={23} y={74} color={k.text} size={9} anchor="start">너트</Label>
      <Label x={154} y={74} color={k.accent} size={9} bold>12프렛 = 절반</Label>
      <Label x={286} y={74} color={k.text} size={9} anchor="end">새들</Label>
      {/* 아래: 길이 비교 (같은 비율) */}
      {bars.map((b, i) => (
        <G key={b.mm}>
          <Label x={20} y={92 + i * 22} color={k.text} size={9} anchor="start">{b.label}</Label>
          <Rect x={20} y={96 + i * 22} width={b.mm * sc} height={6} rx={2} fill={i === 3 ? k.metal : k.accent} opacity={0.85} />
        </G>
      ))}
    </G>
  );
}

const COPPER = '#C77B30';

/** 사인파 경로 */
function wave(x: number, y: number, w: number, amp: number, cycles: number, flip = false) {
  const pts = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    return `${i ? 'L' : 'M'}${(x + t * w).toFixed(1)} ${(y + (flip ? 1 : -1) * amp * Math.sin(t * cycles * 2 * Math.PI)).toFixed(1)}`;
  });
  return pts.join(' ');
}

/** 코일 감은 보빈 (옆모습) */
function Bobbin({ k, x, w, top = 60, bottom = 118, poles }: { k: Ink; x: number; w: number; top?: number; bottom?: number; poles: { x: number; h: number; screw?: boolean }[] }) {
  return (
    <G>
      <Rect x={x + 6} y={top + 6} width={w - 12} height={bottom - top - 12} fill={COPPER} opacity={0.85} />
      {Array.from({ length: Math.floor((bottom - top - 12) / 7) }, (_, i) => (
        <Line key={i} x1={x + 6} y1={top + 10 + i * 7} x2={x + w - 6} y2={top + 10 + i * 7} stroke={k.line} strokeWidth={0.5} opacity={0.35} />
      ))}
      <Rect x={x} y={top} width={w} height={6} fill={k.line} />
      <Rect x={x} y={bottom - 6} width={w} height={6} fill={k.line} />
      {poles.map((pl) => (
        <G key={pl.x}>
          <Rect x={pl.x - 2.5} y={top - pl.h} width={5} height={bottom - top + pl.h} fill={k.metal} stroke={k.line} strokeWidth={0.5} />
          {pl.screw ? <Rect x={pl.x - 4.5} y={top - pl.h - 3} width={9} height={3} rx={1} fill={k.metal} stroke={k.line} strokeWidth={0.5} /> : null}
        </G>
      ))}
    </G>
  );
}

/** 싱글코일: 위에서 본 모습과 옆에서 본 모습 */
function PickupSingleViews({ k }: { k: Ink }) {
  const xs = [38, 56, 74, 92, 110, 128];
  const stagger = [4, 6, 8, 8, 6, 2];
  return (
    <G>
      <Label x={83} y={24} color={k.text} bold>위에서 본 모습</Label>
      <Rect x={18} y={60} width={130} height={40} rx={20} fill={k.line} opacity={0.12} stroke={k.line} strokeWidth={1.2} />
      {xs.map((x) => (
        <Circle key={x} cx={x} cy={80} r={5} fill={k.metal} stroke={k.line} strokeWidth={0.8} />
      ))}
      <Circle cx={26} cy={80} r={2} fill={k.line} />
      <Circle cx={140} cy={80} r={2} fill={k.line} />
      <Label x={83} y={120} color={k.text} size={10}>줄 하나마다 자석 폴피스 하나</Label>
      <Label x={83} y={134} color={k.text} size={9}>양 끝 작은 구멍: 높이 조절 나사</Label>
      <Line x1={166} y1={36} x2={166} y2={150} stroke={k.line} strokeDasharray="3 3" opacity={0.4} />
      <Label x={243} y={24} color={k.text} bold>옆에서 본 모습</Label>
      <Bobbin k={k} x={184} w={118} poles={xs.map((x, i) => ({ x: x + 166, h: stagger[i] }))} />
      <Label x={243} y={138} color={k.text} size={9}>구리선을 수천 바퀴 감음</Label>
      <Label x={243} y={151} color={k.text} size={9}>폴피스 높이는 줄마다 다르기도</Label>
      <Label x={160} y={174} color={k.accent} size={10} bold>자석 막대 자체가 폴피스 · 코일은 그 둘레에 감김</Label>
    </G>
  );
}

/** 험버커: 위에서 본 모습과 옆(끝)에서 본 모습 */
function PickupHumbuckerViews({ k }: { k: Ink }) {
  const xs = [36, 54, 72, 90, 108, 126];
  return (
    <G>
      <Label x={81} y={22} color={k.text} bold>위에서 본 모습</Label>
      <Rect x={14} y={42} width={134} height={84} rx={6} fill={k.line} opacity={0.08} stroke={k.line} strokeWidth={1.2} />
      <Rect x={20} y={48} width={122} height={34} rx={14} fill="none" stroke={k.line} strokeWidth={1} />
      <Rect x={20} y={86} width={122} height={34} rx={14} fill="none" stroke={k.line} strokeWidth={1} />
      {xs.map((x) => (
        <G key={x}>
          <Circle cx={x} cy={65} r={5} fill={k.metal} stroke={k.line} strokeWidth={0.8} />
          <Line x1={x - 3.5} y1={65} x2={x + 3.5} y2={65} stroke={k.line} strokeWidth={1.2} />
          <Circle cx={x} cy={103} r={5} fill={k.metal} stroke={k.line} strokeWidth={0.8} />
        </G>
      ))}
      <Label x={81} y={142} color={k.text} size={9}>위: 나사 폴피스 · 아래: 슬러그</Label>
      <Line x1={162} y1={36} x2={162} y2={150} stroke={k.line} strokeDasharray="3 3" opacity={0.4} />
      <Label x={243} y={22} color={k.text} bold>끝에서 본 모습</Label>
      <Bobbin k={k} x={182} w={54} top={46} bottom={108} poles={[{ x: 209, h: 6, screw: true }]} />
      <Bobbin k={k} x={248} w={54} top={46} bottom={108} poles={[{ x: 275, h: 2 }]} />
      <Rect x={204} y={110} width={76} height={10} fill={k.metal} stroke={k.line} strokeWidth={0.6} />
      <Label x={223} y={118} color={k.bad} size={8} bold>N</Label>
      <Label x={262} y={118} color={k.accent} size={8} bold>S</Label>
      <Rect x={178} y={122} width={128} height={4} fill={k.line} />
      <Label x={243} y={140} color={k.text} size={9}>막대 자석 → 두 코일 극이 반대</Label>
      <Label x={160} y={170} color={k.accent} size={10} bold>코일 두 개 · 반대 방향으로 감고 · 반대 극</Label>
    </G>
  );
}

/** 잡음이 지워지는 원리 */
function HumCancel({ k }: { k: Ink }) {
  const rows = [
    { y: 52, label: '코일 1' },
    { y: 92, label: '코일 2' },
  ];
  return (
    <G>
      <Label x={130} y={22} color={k.text} bold>줄 소리</Label>
      <Label x={250} y={22} color={k.text} bold>잡음(험)</Label>
      {rows.map((r) => (
        <G key={r.label}>
          <Label x={34} y={r.y + 4} color={k.text} size={10} bold>{r.label}</Label>
          <Path d={wave(80, r.y, 100, 10, 2)} stroke={k.accent} strokeWidth={2} fill="none" />
          <Path d={wave(200, r.y, 100, 10, 2, r.label === '코일 2')} stroke={k.bad} strokeWidth={2} fill="none" />
        </G>
      ))}
      <Line x1={70} y1={114} x2={310} y2={114} stroke={k.line} strokeWidth={1} />
      <Label x={34} y={146} color={k.text} size={10} bold>합치면</Label>
      <Path d={wave(80, 142, 100, 20, 2)} stroke={k.accent} strokeWidth={2.4} fill="none" />
      <Line x1={200} y1={142} x2={300} y2={142} stroke={k.bad} strokeWidth={2.4} />
      <Label x={130} y={176} color={k.good} size={10} bold>더해져 커짐</Label>
      <Label x={250} y={176} color={k.good} size={10} bold>서로 지워짐</Label>
    </G>
  );
}

/** 싱글코일 크기의 잡음 없는 픽업 두 가지 */
function PickupStackedRail({ k }: { k: Ink }) {
  return (
    <G>
      <Label x={80} y={20} color={k.text} bold>스택형 (옆에서 본 모습)</Label>
      <Rect x={30} y={40} width={100} height={6} fill={k.line} />
      <Rect x={36} y={46} width={88} height={34} fill={COPPER} opacity={0.85} />
      <Rect x={30} y={80} width={100} height={6} fill={k.line} />
      <Rect x={36} y={86} width={88} height={34} fill={COPPER} opacity={0.55} />
      <Rect x={30} y={120} width={100} height={6} fill={k.line} />
      {[48, 64, 80, 96, 112].map((x) => (
        <Rect key={x} x={x - 2.5} y={34} width={5} height={52} fill={k.metal} stroke={k.line} strokeWidth={0.5} />
      ))}
      <Label x={136} y={66} color={k.text} size={9} anchor="start">위 코일</Label>
      <Label x={136} y={78} color={k.text} size={9} anchor="start">줄+잡음</Label>
      <Label x={136} y={104} color={k.text} size={9} anchor="start">아래 코일</Label>
      <Label x={136} y={116} color={k.text} size={9} anchor="start">잡음만(반대)</Label>
      <Label x={80} y={146} color={k.text} size={9}>자석은 위 코일에만 → 줄 소리는</Label>
      <Label x={80} y={158} color={k.text} size={9}>싱글코일처럼, 잡음은 상쇄</Label>
      <Line x1={192} y1={30} x2={192} y2={160} stroke={k.line} strokeDasharray="3 3" opacity={0.4} />
      <Label x={256} y={20} color={k.text} bold>레일형 (위에서 본 모습)</Label>
      <Rect x={200} y={56} width={112} height={44} rx={22} fill={k.line} opacity={0.1} stroke={k.line} strokeWidth={1.2} />
      <Rect x={214} y={67} width={84} height={7} rx={2} fill={k.metal} stroke={k.line} strokeWidth={0.6} />
      <Rect x={214} y={82} width={84} height={7} rx={2} fill={k.metal} stroke={k.line} strokeWidth={0.6} />
      <Label x={256} y={120} color={k.text} size={9}>가는 코일 두 개를 나란히</Label>
      <Label x={256} y={132} color={k.text} size={9}>= 싱글 자리에 들어가는</Label>
      <Label x={256} y={144} color={k.text} size={9}>작은 험버커</Label>
      <Label x={160} y={176} color={k.accent} size={10} bold>둘 다 싱글코일 자리에 그대로 들어가요</Label>
    </G>
  );
}

/** 공진 피크: 주파수 응답 곡선 */
function ResonantPeak({ k }: { k: Ink }) {
  const x0 = 40;
  const x1 = 300;
  const y0 = 140;
  const fx = (f: number) => x0 + ((Math.log10(f) - 2) / 2) * (x1 - x0); // 100Hz ~ 10kHz
  const curve = (peak: number, height: number) =>
    Array.from({ length: 60 }, (_, i) => {
      const f = 100 * Math.pow(100, i / 59);
      const r = f / peak;
      const g = 1 / Math.sqrt((1 - r * r) ** 2 + (r / height) ** 2);
      const db = 20 * Math.log10(g);
      return `${i ? 'L' : 'M'}${fx(f).toFixed(1)} ${Math.min(y0, 100 - db * 3.2).toFixed(1)}`;
    }).join(' ');
  return (
    <G>
      <Line x1={x0} y1={30} x2={x0} y2={y0} stroke={k.line} strokeWidth={1} />
      <Line x1={x0} y1={y0} x2={x1} y2={y0} stroke={k.line} strokeWidth={1} />
      {[100, 1000, 10000].map((f) => (
        <Label key={f} x={fx(f)} y={154} color={k.text} size={9}>{f >= 1000 ? `${f / 1000}kHz` : `${f}Hz`}</Label>
      ))}
      <Label x={36} y={26} color={k.text} size={9} anchor="start">소리 크기</Label>
      <Label x={170} y={168} color={k.text} size={9}>낮은 소리 ← 주파수 → 높은 소리</Label>
      <Path d={curve(4500, 3)} stroke={k.accent} strokeWidth={2.4} fill="none" />
      <Path d={curve(2400, 2.4)} stroke={k.line} strokeWidth={2.4} fill="none" strokeDasharray="6 3" />
      <Label x={fx(4500)} y={52} color={k.accent} size={10} bold>싱글코일</Label>
      <Label x={fx(2400) - 6} y={64} color={k.text} size={10} bold>험버커</Label>
      <Arrow x1={fx(4500) + 30} y1={40} x2={fx(2400) + 30} y2={40} color={k.bad} />
      <Label x={fx(3300) + 34} y={30} color={k.bad} size={9}>감은 수↑·케이블 길이↑</Label>
      <Label x={110} y={124} color={k.text} size={9}>피크 아래는 거의 평평</Label>
    </G>
  );
}

/** 여러 종류의 포트 (옆에서 본 모습) */
function PotTypes({ k }: { k: Ink }) {
  const body = (x: number, y: number) => <Rect x={x - 22} y={y} width={44} height={16} rx={3} fill={k.metal} stroke={k.line} strokeWidth={0.8} />;
  const lugs = (x: number, y: number) =>
    [-12, 0, 12].map((d) => <Rect key={d} x={x + d - 2} y={y} width={4} height={10} fill={k.metal} stroke={k.line} strokeWidth={0.5} />);
  const panels = [
    { x: 46, title: '듀얼 갱', sub: ['트랙 두 개를', '축 하나로 같이'] },
    { x: 126, title: '동심(겹노브)', sub: ['축 두 개가 겹쳐', '노브도 두 층'] },
    { x: 206, title: '푸시풀', sub: ['아래에 스위치', '당기면 바뀜'] },
    { x: 282, title: '블렌드', sub: ['가운데 딸깍', '두 픽업 섞기'] },
  ];
  return (
    <G>
      {panels.map((pn) => (
        <G key={pn.title}>
          <Label x={pn.x} y={20} color={k.text} size={10} bold>{pn.title}</Label>
          <Label x={pn.x} y={158} color={k.text} size={9}>{pn.sub[0]}</Label>
          <Label x={pn.x} y={170} color={k.text} size={9}>{pn.sub[1]}</Label>
        </G>
      ))}
      {/* 듀얼 갱 */}
      <Rect x={43} y={34} width={6} height={36} fill={k.metal} stroke={k.line} strokeWidth={0.5} />
      <Rect x={38} y={62} width={16} height={8} fill={k.metal} stroke={k.line} strokeWidth={0.5} />
      {body(46, 70)}
      {lugs(46, 86)}
      {body(46, 100)}
      {lugs(46, 116)}
      {/* 동심 */}
      <Rect x={114} y={28} width={24} height={10} rx={3} fill={k.line} opacity={0.85} />
      <Rect x={110} y={44} width={32} height={10} rx={3} fill={k.line} opacity={0.6} />
      <Rect x={124} y={38} width={4} height={32} fill={k.metal} stroke={k.line} strokeWidth={0.5} />
      <Rect x={120} y={54} width={12} height={16} fill={k.metal} stroke={k.line} strokeWidth={0.5} />
      {body(126, 70)}
      {lugs(126, 86)}
      {body(126, 100)}
      {lugs(126, 116)}
      {/* 푸시풀 */}
      <Rect x={203} y={34} width={6} height={36} fill={k.metal} stroke={k.line} strokeWidth={0.5} />
      <Arrow x1={222} y1={56} x2={222} y2={36} color={k.accent} />
      {body(206, 70)}
      {lugs(206, 86)}
      <Rect x={190} y={98} width={32} height={20} rx={2} fill={k.line} opacity={0.7} />
      {[-10, 0, 10].map((d) => (
        <G key={d}>
          <Rect x={206 + d - 1.5} y={118} width={3} height={8} fill={k.metal} />
          <Rect x={206 + d - 1.5} y={128} width={3} height={8} fill={k.metal} />
        </G>
      ))}
      {/* 블렌드 */}
      <Rect x={279} y={34} width={6} height={36} fill={k.metal} stroke={k.line} strokeWidth={0.5} />
      <Path d="M270 46 L282 40 L294 46" stroke={k.accent} strokeWidth={1.5} fill="none" />
      <Circle cx={282} cy={40} r={2.5} fill={k.accent} />
      {body(282, 70)}
      {lugs(282, 86)}
      {body(282, 100)}
      {lugs(282, 116)}
    </G>
  );
}

/** 블레이드 스위치 안쪽: 미끄러지는 접점 */
function BladeSwitch({ k }: { k: Ink }) {
  const pads = [110, 170, 230];
  const rows = [
    { n: '1', from: 0, to: 0 },
    { n: '2', from: 0, to: 1 },
    { n: '3', from: 1, to: 1 },
    { n: '4', from: 1, to: 2 },
    { n: '5', from: 2, to: 2 },
  ];
  return (
    <G>
      {['브릿지', '미들', '넥'].map((t, i) => (
        <Label key={t} x={pads[i]} y={22} color={k.text} size={10} bold>{`${t} 접점`}</Label>
      ))}
      <Label x={40} y={22} color={k.text} size={10} bold>위치</Label>
      {rows.map((r, i) => {
        const y = 32 + i * 24;
        return (
          <G key={r.n}>
            <Label x={40} y={y + 13} color={k.accent} bold>{r.n}</Label>
            {pads.map((x) => (
              <Rect key={x} x={x - 14} y={y + 2} width={28} height={12} rx={2} fill={k.metal} stroke={k.line} strokeWidth={0.6} />
            ))}
            <Rect x={pads[r.from] - 20} y={y + 5} width={pads[r.to] - pads[r.from] + 40} height={6} rx={3} fill={k.accent} opacity={0.9} />
          </G>
        );
      })}
      <Label x={160} y={162} color={k.text} size={10}>레버가 움직이면 접점 막대(주황)가 미끄러져요</Label>
      <Label x={160} y={176} color={k.good} size={10} bold>2·4번은 막대가 두 접점에 걸쳐 두 픽업이 함께</Label>
    </G>
  );
}

/** 토글 스위치 안쪽: 레버가 판 스프링을 밀어 떼어냄 */
function ToggleSwitch({ k }: { k: Ink }) {
  const panel = (cx: number, title: string, tilt: -1 | 0 | 1) => {
    const leftOpen = tilt === 1;
    const rightOpen = tilt === -1;
    return (
      <G>
        <Label x={cx} y={22} color={k.text} size={10} bold>{title}</Label>
        {/* 레버 */}
        <Line x1={cx} y1={96} x2={cx + tilt * 18} y2={36} stroke={k.line} strokeWidth={4} strokeLinecap="round" />
        <Circle cx={cx} cy={96} r={4} fill={k.line} />
        {/* 가운데 공통 접점 */}
        <Rect x={cx - 4} y={104} width={8} height={40} fill={k.metal} stroke={k.line} strokeWidth={0.6} />
        {/* 왼쪽·오른쪽 판 스프링 */}
        <Path d={`M${cx - 30} 146 L${cx - 30} 118 L${leftOpen ? cx - 14 : cx - 6} ${leftOpen ? 100 : 112}`} stroke={leftOpen ? k.bad : k.good} strokeWidth={3} fill="none" />
        <Path d={`M${cx + 30} 146 L${cx + 30} 118 L${rightOpen ? cx + 14 : cx + 6} ${rightOpen ? 100 : 112}`} stroke={rightOpen ? k.bad : k.good} strokeWidth={3} fill="none" />
        <Label x={cx - 30} y={160} color={k.text} size={9}>넥</Label>
        <Label x={cx + 30} y={160} color={k.text} size={9}>브릿지</Label>
      </G>
    );
  };
  return (
    <G>
      {panel(56, '위: 넥', -1)}
      {panel(160, '가운데: 둘 다', 0)}
      {panel(264, '아래: 브릿지', 1)}
      <Label x={160} y={176} color={k.text} size={10}>초록 = 닿음, 빨강 = 레버가 밀어 떨어짐</Label>
    </G>
  );
}

/** 블렌드 포트: 두 트랙이 반쪽씩만 저항 */
function PotBlend({ k }: { k: Ink }) {
  const horseshoe = (cx: number, resistLeft: boolean, label: string) => {
    const r = 34;
    const cy = 82;
    const pt = (deg: number) => `${cx + r * Math.cos((deg * Math.PI) / 180)} ${cy + r * Math.sin((deg * Math.PI) / 180)}`;
    const left = `M${pt(120)} A${r} ${r} 0 0 1 ${pt(270)}`;
    const right = `M${pt(270)} A${r} ${r} 0 0 1 ${pt(420)}`;
    return (
      <G>
        <Path d={left} stroke={resistLeft ? k.wood : k.metal} strokeWidth={9} fill="none" />
        <Path d={right} stroke={resistLeft ? k.metal : k.wood} strokeWidth={9} fill="none" />
        <Line x1={cx} y1={cy} x2={cx} y2={cy - r} stroke={k.accent} strokeWidth={3} />
        <Circle cx={cx} cy={cy} r={5} fill={k.line} />
        <Label x={cx} y={140} color={k.text} size={10} bold>{label}</Label>
      </G>
    );
  };
  return (
    <G>
      {horseshoe(90, true, '넥 픽업 트랙')}
      {horseshoe(230, false, '브릿지 픽업 트랙')}
      <Label x={160} y={24} color={k.text} size={10} bold>가운데(딸깍)에서는 두 와이퍼 모두 저항이 없는 쪽</Label>
      <Rect x={60} y={152} width={10} height={6} fill={k.wood} />
      <Label x={74} y={158} color={k.text} size={9} anchor="start">저항 구간</Label>
      <Rect x={150} y={152} width={10} height={6} fill={k.metal} />
      <Label x={164} y={158} color={k.text} size={9} anchor="start">저항 없는 구간</Label>
      <Label x={160} y={176} color={k.text} size={9}>한쪽으로 돌릴수록 반대쪽 픽업만 줄어들어요</Label>
    </G>
  );
}

/** 지판 곡률: 끝에서 본 지판과 새들 */
function Radius({ k }: { k: Ink }) {
  const arc = (cx: number, r: number, half: number, y: number) => {
    const sag = r - Math.sqrt(r * r - half * half);
    return `M${cx - half} ${y + sag} A${r} ${r} 0 0 1 ${cx + half} ${y + sag}`;
  };
  return (
    <G>
      <Label x={80} y={18} color={k.text} bold>둥근 지판 (184mm)</Label>
      <Path d={`${arc(80, 92, 56, 70)} L136 104 L24 104 Z`} fill={k.wood} stroke={k.line} />
      <Label x={240} y={18} color={k.text} bold>평평한 지판 (305mm)</Label>
      <Path d={`${arc(240, 152, 56, 70)} L296 104 L184 104 Z`} fill={k.wood} stroke={k.line} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = -45 + i * 18;
        const y1 = 70 + (92 - Math.sqrt(92 * 92 - x * x)) - 14;
        const y2 = 70 + (152 - Math.sqrt(152 * 152 - x * x)) - 14;
        return (
          <G key={i}>
            <Circle cx={80 + x} cy={y1} r={2.4} fill={k.string} />
            <Circle cx={240 + x} cy={y2} r={2.4} fill={k.string} />
          </G>
        );
      })}
      <Label x={160} y={128} color={k.accent} bold>줄(●)도 지판 곡선을 따라 놓여야</Label>
      <Label x={160} y={146} color={k.accent} bold>모든 줄 높이가 고르게 돼요</Label>
      <Label x={160} y={168} color={k.text} size={10}>숫자가 작을수록 더 둥글어요 (끝에서 본 모습)</Label>
    </G>
  );
}

/** 멀티미터 다이얼과 기호 */
function Multimeter({ k }: { k: Ink }) {
  const cx = 72;
  const cy = 86;
  // DC 기호: 실선 위, 점선 아래
  const dc = (x: number, y: number, w = 10) => (
    <G>
      <Line x1={x} y1={y} x2={x + w} y2={y} stroke={k.text} strokeWidth={1.2} />
      <Line x1={x} y1={y + 3} x2={x + w} y2={y + 3} stroke={k.text} strokeWidth={1.2} strokeDasharray="2 1.5" />
    </G>
  );
  const dial: { a: number; t: string; dc?: boolean }[] = [
    { a: -90, t: 'OFF' },
    { a: -50, t: 'V~' },
    { a: -10, t: 'V', dc: true },
    { a: 30, t: 'mV' },
    { a: 70, t: 'Ω' },
    { a: 110, t: ')))' },
    { a: 150, t: 'A' },
    { a: 190, t: 'mA' },
  ];
  const legend: { sym: string; dc?: boolean; desc: string }[] = [
    { sym: 'V~', desc: '교류 전압 (콘센트)' },
    { sym: 'V', dc: true, desc: '직류 전압 (9V 배터리)' },
    { sym: 'Ω', desc: '저항 (픽업, 포트)' },
    { sym: ')))', desc: '통하는지 (삐 소리)' },
    { sym: '→|', desc: '다이오드 검사' },
    { sym: 'A·mA', desc: '전류 (기타엔 안 써요)' },
    { sym: 'OL', desc: '끊김, 재는 범위 넘음' },
    { sym: 'COM', desc: '검은 리드선 꽂는 곳' },
  ];
  return (
    <G>
      <Rect x={14} y={8} width={116} height={166} rx={12} fill={k.metal} stroke={k.line} strokeWidth={1.2} />
      <Rect x={28} y={16} width={88} height={28} rx={4} fill="#C9D3C0" stroke={k.line} />
      <T x={92} y={38} fontSize={20} fontWeight="700" fill="#1F1F1F" textAnchor="end">OL</T>
      <T x={98} y={38} fontSize={13} fill="#1F1F1F">Ω</T>
      <Circle cx={cx} cy={cy} r={14} fill={k.line} />
      <Line x1={cx} y1={cy} x2={cx + 10 * Math.cos((70 * Math.PI) / 180)} y2={cy + 10 * Math.sin((70 * Math.PI) / 180)} stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" />
      {dial.map((d) => {
        const r = (d.a * Math.PI) / 180;
        const x = cx + 30 * Math.cos(r);
        const y = cy + 26 * Math.sin(r) + 4;
        return (
          <G key={d.t}>
            <T x={x} y={y} fontSize={10} fontWeight="700" fill={d.t === 'Ω' ? k.accent : k.text} textAnchor="middle">{d.t}</T>
            {d.dc ? dc(x + 5, y - 7, 8) : null}
          </G>
        );
      })}
      {[['10A', 36], ['COM', 72], ['VΩ', 108]].map(([t, x]) => (
        <G key={t as string}>
          <Circle cx={x as number} cy={160} r={6} fill={t === 'COM' ? '#222' : '#C0392B'} stroke={k.line} />
          <T x={x as number} y={150} fontSize={9} fill={k.text} textAnchor="middle">{t as string}</T>
        </G>
      ))}
      {legend.map((l, i) => {
        const y = 22 + i * 20;
        return (
          <G key={l.sym}>
            <T x={146} y={y} fontSize={11} fontWeight="700" fill={k.accent}>{l.sym}</T>
            {l.dc ? dc(156, y - 8) : null}
            <T x={186} y={y} fontSize={10.5} fill={k.text}>{l.desc}</T>
          </G>
        );
      })}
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
  'floyd-parts': { C: FloydParts, caption: '더블락킹 트레몰로(플로이드 로즈 등)의 두 잠금 장치' },
  'fret-rocker': { C: FretRocker, caption: '프렛 로커로 높은 프렛 찾기' },
  'solder-joint': { C: SolderJoint, caption: '좋은 납땜과 냉납' },
  'pot-structure': { C: PotStructure, caption: '포텐셔미터 안쪽 구조' },
  'switch-5way': { C: Switch5Way, caption: '5단 셀렉터: 위치별로 켜지는 픽업' },
  'pickup-structure': { C: PickupStructure, caption: '싱글코일과 험버커의 구조' },
  'scale-length': { C: ScaleLength, caption: '스케일 길이 재는 법과 길이 비교' },
  'pickup-single-views': { C: PickupSingleViews, caption: '싱글코일 픽업의 구조' },
  'pickup-humbucker-views': { C: PickupHumbuckerViews, caption: '험버커 픽업의 구조' },
  'hum-cancel': { C: HumCancel, caption: '험버커가 잡음을 지우는 원리' },
  'pickup-stacked-rail': { C: PickupStackedRail, caption: '싱글코일 크기의 잡음 없는 픽업' },
  'resonant-peak': { C: ResonantPeak, caption: '픽업의 공진 피크 (모양을 보기 쉽게 단순화)' },
  'pot-types': { C: PotTypes, caption: '여러 가지 포트' },
  'pot-blend': { C: PotBlend, caption: '블렌드 포트의 두 트랙' },
  'blade-switch': { C: BladeSwitch, caption: '블레이드 스위치 안쪽' },
  'toggle-switch': { C: ToggleSwitch, caption: '토글 스위치 안쪽' },
  radius: { C: Radius, caption: '지판 곡률과 줄의 곡선' },
  multimeter: { C: Multimeter, caption: '멀티미터 다이얼과 화면 기호' },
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
