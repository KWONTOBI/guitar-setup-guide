import { useState } from 'react';
import { Text, View } from 'react-native';
import Svg, { Circle, G, Line, Polyline, Text as SvgText } from 'react-native-svg';

import { usePalette } from './theme';

export interface Series {
  label: string;
  color: string;
  points: { date: string; v: number }[];
}

const day = (d: string) => {
  const [y, m, dd] = d.split('-').map(Number);
  return Date.UTC(y, m - 1, dd) / 86400000;
};

/** 날짜에 따라 값이 어떻게 변했는지 보여 주는 작은 선 그래프 */
export function Trend({ title, unit, series }: { title: string; unit: string; series: Series[] }) {
  const p = usePalette();
  const [w, setW] = useState(0);
  const all = series.flatMap((s) => s.points);
  if (all.length < 2) return null;

  const H = 120;
  const padL = 36;
  const padR = 10;
  const padT = 10;
  const padB = 22;
  const xs = all.map((q) => day(q.date));
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  let y0 = Math.min(...all.map((q) => q.v));
  let y1 = Math.max(...all.map((q) => q.v));
  if (y0 === y1) {
    y0 -= 1;
    y1 += 1;
  }
  const span = y1 - y0;
  y0 -= span * 0.1;
  y1 += span * 0.1;
  const X = (d: string) => padL + ((day(d) - x0) / Math.max(1, x1 - x0)) * (w - padL - padR);
  const Y = (v: number) => padT + (1 - (v - y0) / (y1 - y0)) * (H - padT - padB);
  const r = (v: number) => String(Math.round(v * 100) / 100);
  const first = all.reduce((a, b) => (a.date < b.date ? a : b)).date;
  const last = all.reduce((a, b) => (a.date > b.date ? a : b)).date;

  return (
    <View style={{ gap: 4 }} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
      <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
        <Text style={{ color: p.text, fontWeight: '700', fontSize: 14 }}>{`${title} (${unit})`}</Text>
        {series.length > 1
          ? series.map((s) => (
              <Text key={s.label} style={{ color: s.color, fontSize: 13, fontWeight: '600' }}>
                ● {s.label}
              </Text>
            ))
          : null}
      </View>
      {w > 0 ? (
        <Svg width={w} height={H} accessibilityLabel={`${title} 변화 그래프`}>
          {[y1 - span * 0.1, y0 + span * 0.1].map((v, i) => (
            <Line key={i} x1={padL} x2={w - padR} y1={Y(v)} y2={Y(v)} stroke={p.border} strokeWidth={1} />
          ))}
          <SvgText x={padL - 6} y={Y(y1 - span * 0.1) + 4} fontSize={11} fill={p.muted} textAnchor="end">
            {r(y1 - span * 0.1)}
          </SvgText>
          <SvgText x={padL - 6} y={Y(y0 + span * 0.1) + 4} fontSize={11} fill={p.muted} textAnchor="end">
            {r(y0 + span * 0.1)}
          </SvgText>
          <SvgText x={padL} y={H - 4} fontSize={11} fill={p.muted}>
            {first.slice(2)}
          </SvgText>
          <SvgText x={w - padR} y={H - 4} fontSize={11} fill={p.muted} textAnchor="end">
            {last.slice(2)}
          </SvgText>
          {series.map((s) => {
            const pts = [...s.points].sort((a, b) => a.date.localeCompare(b.date));
            return (
              <G key={s.label}>
                {pts.length > 1 ? (
                  <Polyline
                    points={pts.map((q) => `${X(q.date)},${Y(q.v)}`).join(' ')}
                    fill="none"
                    stroke={s.color}
                    strokeWidth={2}
                  />
                ) : null}
                {pts.map((q) => (
                  <Circle key={q.date + q.v} cx={X(q.date)} cy={Y(q.v)} r={3.5} fill={s.color} />
                ))}
              </G>
            );
          })}
        </Svg>
      ) : null}
    </View>
  );
}
