import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { PolyResult } from '@/audio/feed';
import { centsBetween, midiToHz, noteOf } from '@/audio/pitch';
import { useTuner } from '@/audio/useTuner';
import { tunings } from '@/content/tunings';
import { useInstrument } from '@/state/instrument';
import { load, save } from '@/state/storage';
import { Callout } from '@/ui/callout';
import { deviceWord, isComputer } from '@/ui/device';
import { Gauge, IN_TUNE, noteLabel } from '@/ui/gauge';
import { Button, Chips } from '@/ui/form';
import { Columns, usePageWidth, useWide } from '@/ui/layout';
import { Card, H2, InstrumentToggle } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

type Mode = 'single' | 'poly';
type Saved = { a4: number; mode: Mode; tuning: Record<string, string> };

const KEY = 'tuner';
const A4_MIN = 430;
const A4_MAX = 450;
const POLY_RANGE = 50; // 폴리 막대가 보여 주는 범위(±센트)

function loadSaved(): Saved {
  const d: Saved = { a4: 440, mode: 'single', tuning: {} };
  try {
    const s = load(KEY);
    return s ? { ...d, ...(JSON.parse(s) as Partial<Saved>) } : d;
  } catch {
    return d;
  }
}

/** 내장 튜너 */
export default function Tuner() {
  const p = usePalette();
  const { instrument } = useInstrument();
  const presets = tunings[instrument];
  const [saved, setSaved] = useState<Saved>(loadSaved);
  const [locked, setLocked] = useState<number | null>(null); // 고정한 줄 (인덱스)
  const { a4, mode } = saved;
  const tuning = presets.find((t) => t.id === saved.tuning[instrument]) ?? presets[0];
  const targets = tuning.strings.map((m) => midiToHz(m, a4));
  const { hz, poly, status, isStreaming, start, stop } = useTuner(instrument === 'bass' ? 0.34 : 0.17, mode === 'poly' ? targets : null);

  const update = (patch: Partial<Saved>) => {
    setSaved((cur) => {
      const next = { ...cur, ...patch };
      save(KEY, JSON.stringify(next));
      return next;
    });
  };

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
          : '음이 높아요 · 줄을 조금 풀었다가 다시 조이며 맞추세요';

  const n = tuning.strings.length;
  const wide = useWide();
  const pageWidth = usePageWidth();

  const settings = (
    <>
      <InstrumentToggle />

      <H2>튜닝</H2>
      <Chips
        options={presets.map((t) => ({ id: t.id, label: t.label }))}
        selected={[tuning.id]}
        onToggle={(id) => {
          update({ tuning: { ...saved.tuning, [instrument]: id } });
          setLocked(null);
        }}
      />
      <Text style={[styles.desc, { color: p.muted }]}>{tuning.desc}</Text>

      <H2>맞추는 방식</H2>
      <Chips
        options={[
          { id: 'single', label: '한 줄씩' },
          { id: 'poly', label: '한 번에 (폴리)' },
        ]}
        selected={[mode]}
        onToggle={(id) => update({ mode: id as Mode })}
      />
      <Text style={[styles.desc, { color: p.muted }]}>
        {mode === 'single'
          ? '줄을 하나씩 쳐서 맞춰요. 가장 정확하고, 처음 맞출 때나 줄을 새로 갈았을 때 써요.'
          : `누르지 않은 줄(개방현) ${n}개를 한 번에 쳐서 어느 줄이 벗어났는지 한눈에 봐요. 거의 맞춰 둔 상태에서 빨리 확인할 때 써요.`}
      </Text>
    </>
  );

  const meter = (
    <>
      {mode === 'single' ? (
        <>
          <View style={[styles.display, { backgroundColor: p.card, borderColor: ok ? p.tipText : p.border }]}>
            <Text style={[styles.note, wide && styles.noteWide, { color: ok ? p.tipText : p.text }]}>
              {target ? noteLabel(target.midi) : note ? `${note.name}${note.octave}` : '–'}
            </Text>
            <Gauge cents={cents} size={wide ? 520 : 300} />
            <Text style={[styles.cents, { color: p.muted }]}>
              {cents === null ? ' ' : `${cents > 0 ? '+' : ''}${Math.round(cents)} 센트${hz ? ` · ${hz.toFixed(1)}Hz` : ''}`}
            </Text>
            <Text style={[styles.advice, { color: ok ? p.tipText : p.text }]}>{advice || ' '}</Text>
          </View>

          <Text style={[styles.label, { color: p.muted }]}>줄을 누르면 그 줄만 봐요. 다시 누르면 가장 가까운 줄을 자동으로 찾아요.</Text>
          <View style={styles.strings}>
            {tuning.strings.map((m, i) => {
              const active = target?.index === i;
              const isLocked = locked === i;
              return (
                <Pressable
                  key={`${i}-${m}`}
                  onPress={() => setLocked(isLocked ? null : i)}
                  accessibilityRole="button"
                  accessibilityLabel={`${n - i}번 줄 ${noteLabel(m)}`}
                  style={[
                    styles.string,
                    { borderColor: isLocked ? p.accent : p.border, backgroundColor: active ? (ok ? p.tipBg : p.checkBg) : p.card },
                    isLocked && { borderWidth: 2 },
                  ]}>
                  <Text style={[styles.stringNo, { color: p.muted }]}>{n - i}번</Text>
                  <Text style={[styles.stringNote, { color: p.text }]}>{noteLabel(m)}</Text>
                </Pressable>
              );
            })}
          </View>
        </>
      ) : (
        <PolyView
          strings={tuning.strings}
          poly={poly}
          listening={isStreaming}
          onPick={(i) => {
            setLocked(i);
            update({ mode: 'single' });
          }}
        />
      )}

      {status === 'denied' ? (
        <Callout kind="caution">
          {isComputer
            ? '마이크 권한이 꺼져 있어요. 맥은 시스템 설정 → 개인정보 보호 및 보안 → 마이크에서, 윈도우는 설정 → 개인 정보 → 마이크에서 이 프로그램이 마이크를 쓰도록 허용해 주세요.'
            : `마이크 권한이 꺼져 있어요. ${deviceWord} 설정 앱에서 이 앱의 마이크 사용을 허용해 주세요.`}
        </Callout>
      ) : null}
      {status === 'error' ? <Callout kind="caution">마이크를 열지 못했어요. 통화 중이거나 다른 앱이 마이크를 쓰고 있지 않은지 확인해 주세요.</Callout> : null}

      <Button label={isStreaming ? '멈추기' : '튜너 시작'} kind={isStreaming ? 'secondary' : 'primary'} onPress={isStreaming ? stop : start} />
    </>
  );

  const extra = (
    <>
      <H2>기준음 A4</H2>
      <View style={styles.a4row}>
        <Pressable
          onPress={() => update({ a4: Math.max(A4_MIN, a4 - 1) })}
          accessibilityRole="button"
          accessibilityLabel="기준음 1Hz 내리기"
          style={[styles.step, { borderColor: p.border }]}>
          <Text style={{ color: p.text, fontSize: 18 }}>−</Text>
        </Pressable>
        <Text style={[styles.a4, { color: p.text }]}>{a4}Hz</Text>
        <Pressable
          onPress={() => update({ a4: Math.min(A4_MAX, a4 + 1) })}
          accessibilityRole="button"
          accessibilityLabel="기준음 1Hz 올리기"
          style={[styles.step, { borderColor: p.border }]}>
          <Text style={{ color: p.text, fontSize: 18 }}>＋</Text>
        </Pressable>
        {a4 !== 440 ? (
          <Pressable onPress={() => update({ a4: 440 })} accessibilityRole="button" style={[styles.reset, { borderColor: p.border }]}>
            <Text style={{ color: p.text, fontSize: 14, fontWeight: '600' }}>440으로</Text>
          </Pressable>
        ) : null}
      </View>
      <Text style={[styles.desc, { color: p.muted }]}>
        튜너가 기준으로 삼는 ‘라(A4)’ 음의 높이예요. 국제 표준은 440Hz라서 대부분은 그대로 두면 돼요. 피아노나 다른 악기, 녹음된 곡과 함께 치는데 음이 살짝 어긋날 때만 1Hz씩 바꿔 맞춰요. 1Hz는 약 4센트 차이예요. {A4_MIN}~{A4_MAX}Hz까지 바꿀 수 있고, 바꾼 값은 다음에 열어도 그대로예요.
      </Text>

      <H2>쓰는 법</H2>
      <Card>
        {[
          '먼저 위에서 튜닝을 고르세요. 튜닝을 고르면 줄마다 맞춰야 할 음이 정해져요. 잘 모르겠으면 스탠다드를 고르면 돼요.',
          '튜너 시작을 누르고, 처음이라면 마이크 사용을 허용해 주세요.',
          '한 줄씩: 줄 하나를 치면 가장 가까운 줄을 찾아 바늘로 보여 줘요. 바늘이 가운데에 와서 초록색이 되면 맞은 거예요. 바늘이 왼쪽(♭)이면 음이 낮으니 줄을 조이고, 오른쪽(♯)이면 음이 높으니 줄을 맞출 음보다 조금 낮게 풀었다가 다시 조이면서 맞춰요. 음을 아래에서 위로 올리며 맞추면 줄감개 톱니 사이의 작은 틈이 조이는 쪽으로 꽉 맞물려서, 연주하는 동안 음이 덜 내려가요.',
          '센트는 반음을 100으로 나눈 아주 작은 단위예요. 이 튜너는 ±3센트 안이면 맞았다고 표시해요.',
          '헤드의 줄감개(튜닝 페그)는 조금만 돌려도 음이 꽤 바뀌어요. 조금 돌리고 다시 치고 확인하기를 반복하세요.',
          '한 번에(폴리): 개방현을 모두 한 번에 고르게 치면 줄마다 막대가 보여요. 막대가 위로 올라가면 음이 높고, 아래로 내려가면 낮아요. 벗어난 줄을 누르면 그 줄만 한 줄씩 모드로 자세히 맞출 수 있어요.',
          '폴리 모드는 줄마다 반음의 절반(50센트) 안쪽으로 맞아 있어야 정확해요. 줄을 새로 갈았거나 다른 튜닝으로 바꾼 직후처럼 많이 벗어나 있으면 한 줄씩 모드로 먼저 맞추세요.',
          '줄이 울릴 때는 그 줄의 음보다 높은 음(배음)도 함께 나요. 폴리 모드에서는 다른 줄의 배음이 섞여서, 치지 않은 줄에도 값이 나올 수 있어요. 그래서 모든 줄을 빠짐없이 쳐야 결과를 믿을 수 있어요.',
          '줄을 다 맞춘 뒤 처음 줄로 돌아가 한 번 더 확인하세요. 한 줄을 조이면 넥을 당기는 힘이 커져서 다른 줄이 살짝 낮아질 수 있어요. 브릿지가 몸통에서 떠 있는 트레몰로(더블락킹 트레몰로(플로이드 로즈 등) 포함)는 한 줄을 조일 때마다 브릿지가 앞으로 기울어 다른 줄이 눈에 띄게 낮아지니, 여러 번 오가며 맞춰야 해요.',
        ].map((t) => (
          <Text key={t} style={[styles.item, { color: p.text }]}>
            • {t}
          </Text>
        ))}
      </Card>

      <Callout kind="tip">
        {`조용한 곳에서 ${deviceWord} 마이크를 기타 몸통이나 앰프 스피커 가까이에 두세요. 앰프에 연결하지 않고 쳐도 되지만, 소리가 작으면 바늘이 흔들릴 수 있어요. 줄은 한 번만 치고 소리가 이어지는 동안 보면 가장 정확해요.`}
      </Callout>
    </>
  );

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
      {wide ? (
        <Columns weights={[3, 2]}>
          <View style={styles.column}>{meter}</View>
          <View style={styles.column}>
            {settings}
            {extra}
          </View>
        </Columns>
      ) : (
        <>
          {settings}
          {meter}
          {extra}
        </>
      )}
    </ScrollView>
  );
}

/** 폴리 튜닝 결과: 줄마다 위(높음)·아래(낮음) 막대 */
function PolyView({
  strings,
  poly,
  listening,
  onPick,
}: {
  strings: number[];
  poly: PolyResult | null;
  listening: boolean;
  onPick: (index: number) => void;
}) {
  const p = usePalette();
  const n = strings.length;
  const found = poly ? poly.strings.filter(Boolean) : [];
  const allOk = found.length === n && found.every((s) => s && !s.far && Math.abs(s.cents) <= IN_TUNE);
  const anyFar = found.some((s) => s && (s.far || Math.abs(s.cents) > POLY_RANGE));

  let message = '';
  if (!listening) message = '튜너 시작을 누른 뒤 개방현을 모두 한 번에 쳐 주세요';
  else if (!poly) message = '소리를 듣고 있어요. 개방현을 모두 한 번에 쳐 주세요';
  else if (found.length === 0) message = '소리가 작아요. 모든 줄을 조금 더 세게 쳐 주세요';
  else if (allOk) message = '모든 줄이 맞았어요';
  else if (anyFar) message = '많이 벗어난 줄이 있어요. 그 줄을 눌러 한 줄씩 맞추세요';
  else message = '막대가 위면 줄을 조금 풀었다가 다시 조이며 맞추고, 아래면 줄을 조이세요';

  return (
    <View style={[styles.display, { backgroundColor: p.card, borderColor: allOk ? p.tipText : p.border }]}>
      <View style={styles.polyRow}>
        {strings.map((m, i) => {
          const s = poly?.strings[i] ?? null;
          const far = !!s && (s.far || Math.abs(s.cents) > POLY_RANGE);
          const good = !!s && !far && Math.abs(s.cents) <= IN_TUNE;
          const c = s ? Math.max(-POLY_RANGE, Math.min(POLY_RANGE, s.cents)) : 0;
          const color = !s ? p.border : good ? p.tipText : p.accent;
          const half = 56; // 막대 반쪽 높이(px)
          const h = Math.max(4, (Math.abs(c) / POLY_RANGE) * half);
          return (
            <Pressable
              key={`${i}-${m}`}
              onPress={() => onPick(i)}
              accessibilityRole="button"
              accessibilityLabel={`${n - i}번 줄 ${noteLabel(m)} ${s ? `${Math.round(s.cents)}센트` : '소리 없음'}, 눌러서 한 줄씩 맞추기`}
              style={[styles.polyCol, { opacity: poly?.stale ? 0.55 : 1 }]}>
              <Text style={[styles.stringNo, { color: p.muted }]}>{n - i}번</Text>
              <Text style={[styles.polyNote, { color: p.text }]}>{noteLabel(m)}</Text>
              <View style={[styles.meter, { height: half * 2, borderColor: p.border }]}>
                <View style={[styles.center, { top: half - 1, backgroundColor: p.tipText }]} />
                {s ? (
                  <View
                    style={[
                      styles.bar,
                      { backgroundColor: color, height: h },
                      c >= 0 ? { bottom: half } : { top: half },
                      good && { height: 6, top: half - 3, bottom: undefined, borderRadius: 3 },
                    ]}
                  />
                ) : null}
              </View>
              <Text style={[styles.polyVal, { color: good ? p.tipText : p.text }]}>
                {!s ? '–' : far ? '많이' : good ? '✓' : `${s.cents > 0 ? '+' : ''}${Math.round(s.cents)}`}
              </Text>
              <Text style={[styles.polyHint, { color: p.muted }]}>{!s ? ' ' : good ? '맞음' : far ? '벗어남' : s.cents < 0 ? '조이기' : '풀기'}</Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={[styles.advice, { color: allOk ? p.tipText : p.text }]}>{message}</Text>
      {poly?.stale ? <Text style={[styles.cents, { color: p.muted }]}>조금 전에 들은 결과예요. 다시 치면 새로 확인해요</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 14, paddingBottom: 48 },
  column: { gap: 14 },
  desc: { fontSize: 14, lineHeight: 21 },
  display: { borderWidth: 2, borderRadius: 20, padding: 16, alignItems: 'center', gap: 4 },
  note: { fontSize: 56, fontWeight: '800' },
  noteWide: { fontSize: 80 },
  cents: { fontSize: 14, textAlign: 'center' },
  advice: { fontSize: 17, fontWeight: '700', textAlign: 'center' },
  label: { fontSize: 13, fontWeight: '600' },
  strings: { flexDirection: 'row', gap: 6 },
  string: { flex: 1, borderWidth: 1, borderRadius: 12, paddingVertical: 10, alignItems: 'center' },
  stringNo: { fontSize: 11 },
  stringNote: { fontSize: 16, fontWeight: '800' },
  polyRow: { flexDirection: 'row', gap: 4, alignSelf: 'stretch', marginBottom: 8 },
  polyCol: { flex: 1, alignItems: 'center', gap: 3 },
  polyNote: { fontSize: 14, fontWeight: '800' },
  meter: { width: 22, borderWidth: 1, borderRadius: 6, overflow: 'hidden' },
  center: { position: 'absolute', left: 0, right: 0, height: 2 },
  bar: { position: 'absolute', left: 3, right: 3, borderRadius: 2 },
  polyVal: { fontSize: 14, fontWeight: '800' },
  polyHint: { fontSize: 11 },
  a4row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  step: { borderWidth: 1, borderRadius: 10, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  a4: { fontSize: 18, fontWeight: '700', minWidth: 72, textAlign: 'center' },
  reset: { borderWidth: 1, borderRadius: 10, height: 44, paddingHorizontal: 12, justifyContent: 'center' },
  item: { fontSize: 15, lineHeight: 22 },
});
