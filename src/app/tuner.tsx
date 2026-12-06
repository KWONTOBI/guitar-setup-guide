import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Line, Path, Text as SvgText } from 'react-native-svg';

import { centsBetween, midiToHz, noteOf, NOTE_NAMES } from '@/audio/pitch';
import { useTuner } from '@/audio/useTuner';
import { tunings } from '@/content/tunings';
import { useInstrument } from '@/state/instrument';
import { Callout } from '@/ui/callout';
import { Button, Chips } from '@/ui/form';
import { InstrumentToggle } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

const IN_TUNE = 3; // ±센트

function noteLabel(midi: number) {
  return `${NOTE_NAMES[((midi % 12) + 12) % 12]}${Math.floor(midi / 12) - 1}`;
}

/** -50 ~ +50 센트 바늘 */
function Gauge({ cents }: { cents: number | null }) {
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
    <Svg viewBox="0 0 320 170" style={{ width: '100%', maxWidth: 300, aspectRatio: 320 / 170 }}>
      <Path d={`M ${cx - 126 * Math.sin(Math.PI / 3)} ${cy - 126 * Math.cos(Math.PI / 3)} A 126 126 0 0 1 ${cx + 126 * Math.sin(Math.PI / 3)} ${cy - 126 * Math.cos(Math.PI / 3)}`} stroke={p.border} strokeWidth={2} fill="none" />
      {[-50, -40, -30, -20, -10, 0, 10, 20, 30, 40, 50].map((v) => tick(v, v % 50 === 0 || v === 0))}
      <SvgText x={cx - 112} y={cy - 46} fill={p.muted} fontSize={12} textAnchor="middle">♭</SvgText>
      <SvgText x={cx + 112} y={cy - 46} fill={p.muted} fontSize={12} textAnchor="middle">♯</SvgText>
      <Line x1={cx} y1={cy} x2={cx + len * Math.cos(rad)} y2={cy + len * Math.sin(rad)} stroke={color} strokeWidth={4} strokeLinecap="round" />
      <Circle cx={cx} cy={cy} r={7} fill={color} />
    </Svg>
  );
}

/** 내장 튜너 */
export default function Tuner() {
  const p = usePalette();
  const { instrument } = useInstrument();
  const presets = tunings[instrument];
  const [tuningId, setTuningId] = useState(presets[0].id);
  const [a4, setA4] = useState(440);
  const [locked, setLocked] = useState<number | null>(null); // 고정한 줄 (인덱스)
  const tuning = presets.find((t) => t.id === tuningId) ?? presets[0];
  const { hz, status, isStreaming, start, stop } = useTuner(instrument === 'bass' ? 0.34 : 0.17);

  // 화면을 떠나면 마이크를 끕니다
  const stopRef = useRef(stop);
  useEffect(() => {
    stopRef.current = stop;
  });
  useFocusEffect(useCallback(() => () => stopRef.current(), []));

  // 가장 가까운 줄 (고정한 줄이 있으면 그 줄)
  let target: { index: number; midi: number; cents: number } | null = null;
  if (hz) {
    const list = tuning.strings.map((m, i) => ({ index: i, midi: m, cents: centsBetween(hz, midiToHz(m, a4)) }));
    target = locked !== null ? list[locked] : list.reduce((a, b) => (Math.abs(b.cents) < Math.abs(a.cents) ? b : a));
    if (locked === null && Math.abs(target.cents) > 300) target = null;
  }
  const note = hz ? noteOf(hz, a4) : null;
  const cents = target ? target.cents : (note?.cents ?? null);
  const ok = cents !== null && Math.abs(cents) <= IN_TUNE;
  const advice =
    cents === null
      ? isStreaming
        ? '줄 하나를 쳐 주세요'
        : ''
      : ok
        ? '맞았어요'
        : cents < 0
          ? '음이 낮아요 · 줄을 조이세요'
          : '음이 높아요 · 줄을 풀었다가 아래에서 올려 맞추세요';

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <InstrumentToggle />
      <Chips
        options={presets.map((t) => ({ id: t.id, label: t.label }))}
        selected={[tuning.id]}
        onToggle={(id) => {
          setTuningId(id);
          setLocked(null);
        }}
      />

      <View style={[styles.display, { backgroundColor: p.card, borderColor: ok ? p.tipText : p.border }]}>
        <Text style={[styles.note, { color: ok ? p.tipText : p.text }]}>
          {target ? noteLabel(target.midi) : note ? `${note.name}${note.octave}` : '–'}
        </Text>
        <Gauge cents={cents} />
        <Text style={[styles.cents, { color: p.muted }]}>
          {cents === null ? ' ' : `${cents > 0 ? '+' : ''}${Math.round(cents)} 센트${hz ? ` · ${hz.toFixed(1)}Hz` : ''}`}
        </Text>
        <Text style={[styles.advice, { color: ok ? p.tipText : p.text }]}>{advice || ' '}</Text>
      </View>

      <Text style={[styles.label, { color: p.muted }]}>줄을 누르면 그 줄만 봐요 (다시 누르면 자동)</Text>
      <View style={styles.strings}>
        {tuning.strings.map((m, i) => {
          const active = target?.index === i;
          const isLocked = locked === i;
          return (
            <Pressable
              key={`${i}-${m}`}
              onPress={() => setLocked(isLocked ? null : i)}
              accessibilityRole="button"
              accessibilityLabel={`${tuning.strings.length - i}번 줄 ${noteLabel(m)}`}
              style={[
                styles.string,
                { borderColor: isLocked ? p.accent : p.border, backgroundColor: active ? (ok ? p.tipBg : p.checkBg) : p.card },
                isLocked && { borderWidth: 2 },
              ]}>
              <Text style={[styles.stringNo, { color: p.muted }]}>{tuning.strings.length - i}번</Text>
              <Text style={[styles.stringNote, { color: p.text }]}>{noteLabel(m)}</Text>
            </Pressable>
          );
        })}
      </View>

      {status === 'denied' ? (
        <Callout kind="caution">마이크 권한이 꺼져 있어요. 설정 앱에서 이 앱의 마이크를 허용해 주세요.</Callout>
      ) : null}
      {status === 'error' ? <Callout kind="caution">마이크를 열지 못했어요. 다른 앱이 마이크를 쓰고 있는지 확인해 주세요.</Callout> : null}

      <Button label={isStreaming ? '멈추기' : '튜너 시작'} kind={isStreaming ? 'secondary' : 'primary'} onPress={isStreaming ? stop : start} />

      <View style={styles.a4row}>
        <Text style={[styles.label, { color: p.text }]}>기준음 A4</Text>
        <Pressable onPress={() => setA4(Math.max(430, a4 - 1))} style={[styles.step, { borderColor: p.border }]}>
          <Text style={{ color: p.text, fontSize: 18 }}>−</Text>
        </Pressable>
        <Text style={[styles.a4, { color: p.text }]}>{a4}Hz</Text>
        <Pressable onPress={() => setA4(Math.min(450, a4 + 1))} style={[styles.step, { borderColor: p.border }]}>
          <Text style={{ color: p.text, fontSize: 18 }}>＋</Text>
        </Pressable>
      </View>

      <Callout kind="tip">
        조용한 곳에서 휴대폰을 사운드홀이 아닌 넥 끝이나 앰프 가까이에 두세요. 줄은 한 번만 치고 소리가 이어지는 동안 보면 가장 정확해요.
      </Callout>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 14, paddingBottom: 48 },
  display: { borderWidth: 2, borderRadius: 20, padding: 16, alignItems: 'center', gap: 4 },
  note: { fontSize: 56, fontWeight: '800' },
  cents: { fontSize: 14 },
  advice: { fontSize: 17, fontWeight: '700', textAlign: 'center' },
  label: { fontSize: 13, fontWeight: '600' },
  strings: { flexDirection: 'row', gap: 6 },
  string: { flex: 1, borderWidth: 1, borderRadius: 12, paddingVertical: 10, alignItems: 'center' },
  stringNo: { fontSize: 11 },
  stringNote: { fontSize: 16, fontWeight: '800' },
  a4row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  step: { borderWidth: 1, borderRadius: 10, width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  a4: { fontSize: 16, fontWeight: '700', minWidth: 64, textAlign: 'center' },
});
