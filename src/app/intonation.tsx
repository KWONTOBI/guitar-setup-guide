import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { centsBetween, midiToHz } from '@/audio/pitch';
import { useTuner } from '@/audio/useTuner';
import { tunings } from '@/content/tunings';
import { useInstrument } from '@/state/instrument';
import { Callout } from '@/ui/callout';
import { Button, Chips } from '@/ui/form';
import { Gauge, IN_TUNE, noteLabel } from '@/ui/gauge';
import { Columns, usePageWidth, useWide } from '@/ui/layout';
import { InstrumentToggle } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

type Phase = 'open' | 'fret';
const OK = 5; // 12프렛이 개방현 대비 ±5센트 안이면 맞은 것으로

function advice(c: number) {
  if (Math.abs(c) <= OK) return { tone: 'ok' as const, text: '맞았어요(±5센트 안). “이 값 기록하기”를 누르고 다음 줄로 넘어가세요.' };
  return c > 0
    ? { tone: 'high' as const, text: '12프렛 음이 높아요 → 새들을 넥에서 멀어지는 쪽(브릿지 뒤쪽)으로 조금 옮기세요.' }
    : { tone: 'low' as const, text: '12프렛 음이 낮아요 → 새들을 넥 쪽으로 조금 옮기세요.' };
}

/** 인토네이션 도우미: 줄마다 개방현을 맞추고 12프렛을 눌러 비교 */
export default function Intonation() {
  const p = usePalette();
  const { instrument } = useInstrument();
  const presets = tunings[instrument];
  const [tuningId, setTuningId] = useState(presets[0].id);
  const tuning = presets.find((t) => t.id === tuningId) ?? presets[0];
  const n = tuning.strings.length;
  const [idx, setIdx] = useState(n - 1); // 1번 줄(가장 높은 줄)부터
  const [phase, setPhase] = useState<Phase>('open');
  const [results, setResults] = useState<Record<number, number>>({});
  const { hz, status, isStreaming, start, stop } = useTuner(instrument === 'bass' ? 0.34 : 0.17);

  const stopRef = useRef(stop);
  useEffect(() => {
    stopRef.current = stop;
  });
  useFocusEffect(useCallback(() => () => stopRef.current(), []));

  const midi = tuning.strings[Math.min(idx, n - 1)] + (phase === 'fret' ? 12 : 0);
  const cents = hz ? centsBetween(hz, midiToHz(midi)) : null;
  const valid = cents !== null && Math.abs(cents) < 80;

  // 최근 값 몇 개의 중앙값으로 기록 (손이 떨려도 안정적으로)
  const recent = useRef<number[]>([]);
  useEffect(() => {
    if (valid && cents !== null) recent.current = [...recent.current.slice(-9), cents];
  }, [hz]); // eslint-disable-line react-hooks/exhaustive-deps
  const median = () => {
    const a = [...recent.current].sort((x, y) => x - y);
    return a.length ? a[Math.floor(a.length / 2)] : null;
  };

  const choose = (i: number) => {
    setIdx(i);
    setPhase('open');
    recent.current = [];
  };
  const record = () => {
    const m = median();
    if (m === null) return;
    setResults({ ...results, [idx]: Math.round(m) });
  };
  const no = (i: number) => n - i; // 줄 번호 (1번이 가장 높은 줄)

  const live =
    cents === null || !valid
      ? isStreaming
        ? phase === 'open'
          ? `${no(idx)}번 줄을 개방현으로 쳐 주세요`
          : `${no(idx)}번 줄 12프렛을 눌러서 쳐 주세요`
        : ''
      : phase === 'open'
        ? Math.abs(cents) <= IN_TUNE
          ? '개방현이 맞았어요. 아래 버튼을 눌러 12프렛으로 넘어가세요'
          : cents < 0
            ? '개방현이 낮아요 · 줄을 조이세요'
            : '개방현이 높아요 · 풀었다가 아래에서 올려 맞추세요'
        : advice(cents).text;

  const summary = Object.entries(results)
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .map(([i, c]) => `${no(Number(i))}번 ${c > 0 ? '+' : ''}${c}센트`)
    .join(', ');

  const wide = useWide();
  const pageWidth = usePageWidth();

  const setup = (
    <>
      <Text style={[styles.intro, { color: p.muted }]}>
        인토네이션은 높은 프렛을 눌러도 음이 맞는지를 말해요. 줄마다 두 번 쳐요. 먼저 개방현을 정확히 맞추고, 그다음 12프렛을 눌러 쳐서 정확히 한 옥타브 위가 나오는지 봐요. 12프렛 음이 높으면 새들을 뒤로(넥에서 멀어지게), 낮으면 앞으로(넥 쪽으로) 옮겨요. 도우미는 ±5센트 안이면 맞았다고 보여 주는데, 여유가 있다면 ±2~3센트까지 맞춰 보세요.
      </Text>
      <InstrumentToggle />
      <Chips
        options={presets.map((t) => ({ id: t.id, label: t.label }))}
        selected={[tuning.id]}
        onToggle={(id) => {
          setTuningId(id);
          setResults({});
          choose((presets.find((t) => t.id === id)?.strings.length ?? 6) - 1);
        }}
      />
    </>
  );

  const work = (
    <>
      <View style={styles.strings}>
        {tuning.strings.map((m, i) => {
          const r = results[i];
          const tone = r === undefined ? undefined : Math.abs(r) <= OK ? 'ok' : 'off';
          return (
            <Pressable
              key={`${i}-${m}`}
              onPress={() => choose(i)}
              accessibilityRole="button"
              accessibilityLabel={`${no(i)}번 줄`}
              style={[
                styles.string,
                {
                  borderColor: idx === i ? p.accent : p.border,
                  backgroundColor: tone === 'ok' ? p.tipBg : tone === 'off' ? p.cautionBg : p.card,
                },
                idx === i && { borderWidth: 2 },
              ]}>
              <Text style={[styles.stringNo, { color: p.muted }]}>{no(i)}번</Text>
              <Text style={[styles.stringNote, { color: p.text }]}>{noteLabel(m)}</Text>
              <Text style={{ fontSize: 11, color: tone === 'ok' ? p.tipText : tone === 'off' ? p.cautionText : p.muted }}>
                {r === undefined ? ' ' : `${r > 0 ? '+' : ''}${r}`}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Chips
        options={[
          { id: 'open' as const, label: '① 개방현 맞추기' },
          { id: 'fret' as const, label: '② 12프렛 눌러 치기' },
        ]}
        selected={[phase]}
        onToggle={(ph) => {
          setPhase(ph);
          recent.current = [];
        }}
      />

      <View style={[styles.display, { backgroundColor: p.card, borderColor: p.border }]}>
        <Text style={[styles.target, { color: p.muted }]}>
          {`${no(idx)}번 줄 ${phase === 'open' ? '개방현' : '12프렛'} · 목표 ${noteLabel(midi)}`}
        </Text>
        <Gauge cents={valid ? cents : null} size={wide ? 480 : 300} />
        <Text style={[styles.cents, { color: p.muted }]}>
          {valid && cents !== null ? `${cents > 0 ? '+' : ''}${Math.round(cents)} 센트` : ' '}
        </Text>
        <Text style={[styles.advice, { color: p.text }]}>{live || ' '}</Text>
      </View>

      {phase === 'open' ? (
        <Button kind="secondary" label="개방현 맞췄어요 → 12프렛으로" onPress={() => setPhase('fret')} disabled={!isStreaming} />
      ) : (
        <Button kind="secondary" label="이 값 기록하기" onPress={record} disabled={!isStreaming || !valid} />
      )}

      {status === 'denied' ? (
        <Callout kind="caution">마이크 권한이 꺼져 있어요. 설정 앱에서 이 앱의 마이크를 허용해 주세요.</Callout>
      ) : null}
      <Button label={isStreaming ? '멈추기' : '듣기 시작'} kind={isStreaming ? 'secondary' : 'primary'} onPress={isStreaming ? stop : start} />

      {summary ? (
        <>
          <Text style={[styles.label, { color: p.text }]}>기록한 값 (12프렛이 한 옥타브보다 몇 센트 높은지)</Text>
          <Text style={{ color: p.text, fontSize: 15 }}>{summary}</Text>
          <Button
            kind="secondary"
            label="셋업 노트에 남기기"
            onPress={() => router.push({ pathname: '/my/log', params: { work: 'intonation', memo: `인토네이션 (12프렛): ${summary}` } })}
          />
        </>
      ) : null}
    </>
  );

  const tips = (
    <>
      <Callout kind="tip">
        새들을 옮기면 줄이 조금 풀리거나 조여지니, 옮길 때마다 개방현부터 다시 맞추고 12프렛을 확인하세요. 새 줄로, 평소 치는 자세(앉거나 서서)로 하는 게 가장 정확해요.
      </Callout>
      <Callout kind="caution">
        새들 나사를 돌리기 전에 줄을 조금 풀어 장력을 줄이세요. 팽팽한 상태로 억지로 돌리면 나사 머리가 뭉개질 수 있어요.
      </Callout>
    </>
  );

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
      {wide ? (
        <Columns weights={[3, 2]}>
          {work}
          <>
            {setup}
            {tips}
          </>
        </Columns>
      ) : (
        <>
          {setup}
          {work}
          {tips}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 14, paddingBottom: 48 },
  intro: { fontSize: 15, lineHeight: 22 },
  display: { borderWidth: 2, borderRadius: 20, padding: 16, alignItems: 'center', gap: 4 },
  target: { fontSize: 15, fontWeight: '700' },
  cents: { fontSize: 14 },
  advice: { fontSize: 16, fontWeight: '700', textAlign: 'center', lineHeight: 23 },
  label: { fontSize: 14, fontWeight: '700' },
  strings: { flexDirection: 'row', gap: 6 },
  string: { flex: 1, borderWidth: 1, borderRadius: 12, paddingVertical: 8, alignItems: 'center' },
  stringNo: { fontSize: 11 },
  stringNote: { fontSize: 16, fontWeight: '800' },
});
