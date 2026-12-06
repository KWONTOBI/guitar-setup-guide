import { router, useFocusEffect } from 'expo-router';
import { useKeepAwake } from 'expo-keep-awake';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { centsBetween, midiToHz } from '@/audio/pitch';
import { useTuner } from '@/audio/useTuner';
import { tunings } from '@/content/tunings';
import { useInstrument } from '@/state/instrument';
import { IN_TUNE, noteLabel } from '@/ui/gauge';

// 어두운 무대에서도 눈부시지 않게 고정한 색
const C = { bg: '#000', card: '#111', line: '#333', text: '#f2f2f2', muted: '#8a8a8a', ok: '#3ddc84', off: '#ff9f43' };

const preshow = [
  '튜닝',
  '스트랩 버튼과 스트랩 락',
  '케이블 꽂고 흔들어 보기',
  '볼륨·톤 노브 위치',
  '여분 줄, 피크, 케이블',
  '이펙터 배터리나 전원',
];

/** 무대 모드: 큰 튜너와 공연 전 체크리스트, 화면이 꺼지지 않아요 */
export default function Stage() {
  useKeepAwake();
  const insets = useSafeAreaInsets();
  const { instrument } = useInstrument();
  const presets = tunings[instrument];
  const [tuningId, setTuningId] = useState(presets[0].id);
  const tuning = presets.find((t) => t.id === tuningId) ?? presets[0];
  const [done, setDone] = useState<number[]>([]);
  const { hz, isStreaming, start, stop } = useTuner(instrument === 'bass' ? 0.34 : 0.17);

  const stopRef = useRef(stop);
  useEffect(() => {
    stopRef.current = stop;
  });
  useFocusEffect(useCallback(() => () => stopRef.current(), []));

  let target: { midi: number; cents: number } | null = null;
  if (hz) {
    const list = tuning.strings.map((m) => ({ midi: m, cents: centsBetween(hz, midiToHz(m)) }));
    target = list.reduce((a, b) => (Math.abs(b.cents) < Math.abs(a.cents) ? b : a));
    if (Math.abs(target.cents) > 300) target = null;
  }
  const cents = target?.cents ?? null;
  const ok = cents !== null && Math.abs(cents) <= IN_TUNE;
  const color = cents === null ? C.muted : ok ? C.ok : C.off;
  const pos = cents === null ? 50 : 50 + Math.max(-50, Math.min(50, cents));

  return (
    <View style={[styles.root, { paddingTop: insets.top + 8 }]}>
      <StatusBar style="light" />
      <View style={styles.top}>
        <Pressable onPress={() => router.back()} hitSlop={12} accessibilityRole="button">
          <Text style={styles.close}>✕ 닫기</Text>
        </Pressable>
        <Text style={{ color: C.muted, fontSize: 13 }}>화면이 꺼지지 않아요</Text>
      </View>
      <ScrollView contentContainerStyle={[styles.page, { paddingBottom: insets.bottom + 24 }]}>
        <View style={styles.row}>
          {presets.map((t) => (
            <Pressable key={t.id} onPress={() => setTuningId(t.id)} style={[styles.chip, { borderColor: t.id === tuning.id ? C.text : C.line }]}>
              <Text style={{ color: t.id === tuning.id ? C.text : C.muted, fontSize: 14 }}>{t.label}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable onPress={isStreaming ? stop : start} style={[styles.tuner, { borderColor: color }]} accessibilityRole="button">
          <Text style={[styles.note, { color }]}>{target ? noteLabel(target.midi) : isStreaming ? '…' : '♪'}</Text>
          <View style={styles.scale}>
            <View style={[styles.center, { backgroundColor: C.ok }]} />
            <View style={[styles.needle, { left: `${pos}%`, backgroundColor: color }]} />
          </View>
          <Text style={[styles.hint, { color }]}>
            {!isStreaming ? '눌러서 튜너 켜기' : cents === null ? '줄을 쳐 주세요' : ok ? '맞았어요' : cents < 0 ? '낮아요 ▲ 조이기' : '높아요 ▼ 풀기'}
          </Text>
        </Pressable>

        <Text style={styles.h}>공연 전 점검</Text>
        {preshow.map((t, i) => {
          const on = done.includes(i);
          return (
            <Pressable
              key={t}
              onPress={() => setDone(on ? done.filter((d) => d !== i) : [...done, i])}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: on }}
              style={[styles.item, { borderColor: on ? C.ok : C.line }]}>
              <Text style={[styles.box, { color: on ? C.ok : C.muted }]}>{on ? '✓' : '○'}</Text>
              <Text style={[styles.itemText, { color: on ? C.muted : C.text }]}>{t}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 8 },
  close: { color: C.text, fontSize: 17, fontWeight: '700' },
  page: { padding: 16, gap: 12 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
  tuner: { borderWidth: 3, borderRadius: 24, paddingVertical: 24, paddingHorizontal: 16, alignItems: 'center', gap: 16, backgroundColor: C.card },
  note: { fontSize: 120, fontWeight: '900', lineHeight: 130 },
  scale: { width: '100%', height: 28, borderRadius: 14, backgroundColor: C.line, justifyContent: 'center' },
  center: { position: 'absolute', left: '50%', width: 4, marginLeft: -2, height: 28 },
  needle: { position: 'absolute', width: 14, height: 40, marginLeft: -7, borderRadius: 7 },
  hint: { fontSize: 26, fontWeight: '800' },
  h: { color: C.text, fontSize: 20, fontWeight: '800', marginTop: 8 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 14, borderWidth: 2, borderRadius: 16, padding: 18, backgroundColor: C.card },
  box: { fontSize: 26, fontWeight: '900', width: 28 },
  itemText: { fontSize: 22, fontWeight: '700', flex: 1 },
});
