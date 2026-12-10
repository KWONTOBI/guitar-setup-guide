import Svg, { Circle, Line, Path, Text as SvgText } from 'react-native-svg';

import { NOTE_NAMES } from '@/audio/pitch';
import { usePalette } from './theme';

export const IN_TUNE = 3; // ±센트

export function noteLabel(midi: number) {
  return `${NOTE_NAMES[((midi % 12) + 12) % 12]}${Math.floor(midi / 12) - 1}`;
}

/** -50 ~ +50 센트 바늘 */
export function Gauge({ cents, size = 300 }: { cents: number | null; size?: number }) {
  const p = usePalette();
  const c = cents === null ? 0 : Math.max(-50, Math.min(50, cents));
  const angle = (c / 50) * 60; // ±60°
  const rad = ((angle - 90) * Math.PI) / 180;
  const cx = 160;
  const cy = 150;
  const len = 110;
  const ok = cents !== null && Math.abs(cents) <= IN_TUNE;
  const color = cents === null ? p.border : ok ? p.tipText : p.accent;
  const tick = (v: number, long: boolean) => {
    const r2 = ((v / 50) * 60 - 90) * (Math.PI / 180);
    const r0 = long ? 112 : 118;
    return (
      <Line
        key={v}
        x1={cx + r0 * Math.cos(r2)}
        y1={cy + r0 * Math.sin(r2)}
        x2={cx + 126 * Math.cos(r2)}
        y2={cy + 126 * Math.sin(r2)}
        stroke={v === 0 ? p.tipText : p.muted}
        strokeWidth={v === 0 ? 3 : 1.5}
      />
    );
  };
  return (
    <Svg viewBox="0 0 320 170" style={{ width: '100%', maxWidth: size, aspectRatio: 320 / 170 }}>
      <Path d={`M ${cx - 126 * Math.sin(Math.PI / 3)} ${cy - 126 * Math.cos(Math.PI / 3)} A 126 126 0 0 1 ${cx + 126 * Math.sin(Math.PI / 3)} ${cy - 126 * Math.cos(Math.PI / 3)}`} stroke={p.border} strokeWidth={2} fill="none" />
      {[-50, -40, -30, -20, -10, 0, 10, 20, 30, 40, 50].map((v) => tick(v, v % 50 === 0 || v === 0))}
      <SvgText x={cx - 112} y={cy - 46} fill={p.muted} fontSize={12} textAnchor="middle">♭</SvgText>
      <SvgText x={cx + 112} y={cy - 46} fill={p.muted} fontSize={12} textAnchor="middle">♯</SvgText>
      <Line x1={cx} y1={cy} x2={cx + len * Math.cos(rad)} y2={cy + len * Math.sin(rad)} stroke={color} strokeWidth={4} strokeLinecap="round" />
      <Circle cx={cx} cy={cy} r={7} fill={color} />
    </Svg>
  );
}

