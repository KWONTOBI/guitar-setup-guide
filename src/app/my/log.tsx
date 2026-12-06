import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { guides } from '@/content';
import { specById, targetsOf } from '@/content/targets';
import { newId, today, useGarage, type Measurement } from '@/state/garage';
import { Button, Chips, Field, toNum } from '@/ui/form';
import { usePalette } from '@/ui/theme';

const str = (v?: number) => (v === undefined ? '' : String(v));

/** 측정 기록 추가·수정 */
export default function LogMeasurement() {
  const p = usePalette();
  const params = useLocalSearchParams<{ instrument?: string; id?: string; work?: string }>();
  const { instruments, measurements, saveMeasurement } = useGarage();
  const existing = measurements.find((m) => m.id === params.id);

  const [instId, setInstId] = useState<string | undefined>(
    existing?.instrumentId ?? params.instrument ?? (instruments.length === 1 ? instruments[0].id : undefined),
  );
  const inst = instruments.find((i) => i.id === instId);
  const t = targetsOf(specById(inst?.specId));

  const [date, setDate] = useState(existing?.date ?? today());
  const [relief, setRelief] = useState(str(existing?.relief));
  const [fret, setFret] = useState(str(existing?.actionFret ?? t.actionBass?.fret ?? 12));
  const [bass, setBass] = useState(str(existing?.actionBass));
  const [treble, setTreble] = useState(str(existing?.actionTreble));
  const [nut, setNut] = useState(str(existing?.nutGap));
  const [humidity, setHumidity] = useState(str(existing?.humidity));
  const [work, setWork] = useState<string[]>(existing?.work ?? (params.work ? [params.work] : []));
  const [memo, setMemo] = useState(existing?.memo ?? '');

  if (!instruments.length) {
    return (
      <ScrollView contentContainerStyle={styles.page}>
        <Stack.Screen options={{ title: '측정 기록' }} />
        <Text style={[styles.text, { color: p.text }]}>먼저 악기를 등록해 주세요. 기록은 악기별로 저장돼요.</Text>
        <Button label="＋ 악기 추가" onPress={() => router.replace({ pathname: '/my/edit', params: params.work ? { thenLog: '1', work: params.work } : { thenLog: '1' } })} />
      </ScrollView>
    );
  }

  const workOptions = guides
    .filter((g) => g.level <= 3 && (!inst || g.instruments.includes(inst.kind)))
    .map((g) => ({ id: g.id, label: g.title }));
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date);

  const submit = () => {
    if (!instId) return;
    const m: Measurement = {
      id: existing?.id ?? newId(),
      instrumentId: instId,
      date,
      relief: toNum(relief),
      actionFret: toNum(fret),
      actionBass: toNum(bass),
      actionTreble: toNum(treble),
      nutGap: toNum(nut),
      humidity: toNum(humidity),
      work: work.length ? work : undefined,
      memo: memo.trim() || undefined,
    };
    saveMeasurement(m);
    if (existing || params.instrument) router.back();
    else router.replace({ pathname: '/my/[id]', params: { id: instId } });
  };

  const hintFor = (target?: { mm: number; fret?: number }) =>
    target ? `공장 기준 ${target.mm}mm${target.fret ? ` (${target.fret}프렛)` : ''}` : undefined;

  return (
    <>
      <Stack.Screen options={{ title: existing ? '기록 수정' : '측정 기록' }} />
      <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
        {instruments.length > 1 && !existing ? (
          <>
            <Text style={[styles.label, { color: p.text }]}>악기</Text>
            <Chips options={instruments.map((i) => ({ id: i.id, label: i.name }))} selected={instId ? [instId] : []} onToggle={setInstId} />
          </>
        ) : null}

        <Field label="날짜" value={date} onChange={setDate} placeholder="YYYY-MM-DD" hint={validDate ? undefined : '2026-12-06 형식으로 적어 주세요'} />
        <Text style={[styles.small, { color: p.muted }]}>재지 않은 칸은 비워 두세요.</Text>
        <Field label="넥 휨" value={relief} onChange={setRelief} unit="mm" keyboardType="decimal-pad" placeholder="예: 0.25" hint={hintFor(t.relief)} />
        <Field label="줄 높이를 잰 프렛" value={fret} onChange={setFret} unit="프렛" keyboardType="number-pad" />
        <Field label="줄 높이 · 저음 쪽" value={bass} onChange={setBass} unit="mm" keyboardType="decimal-pad" placeholder="예: 1.8" hint={hintFor(t.actionBass)} />
        <Field label="줄 높이 · 고음 쪽" value={treble} onChange={setTreble} unit="mm" keyboardType="decimal-pad" placeholder="예: 1.5" hint={hintFor(t.actionTreble)} />
        <Field label="너트 틈 (3프렛 누르고 1프렛 위)" value={nut} onChange={setNut} unit="mm" keyboardType="decimal-pad" placeholder="예: 0.08" />
        <Field label="방 습도" value={humidity} onChange={setHumidity} unit="%" keyboardType="number-pad" placeholder="예: 45" />

        <Text style={[styles.label, { color: p.text }]}>이날 한 작업</Text>
        <Chips options={workOptions} selected={work} onToggle={(w) => setWork(work.includes(w) ? work.filter((x) => x !== w) : [...work, w])} />

        <Field label="메모" value={memo} onChange={setMemo} multiline placeholder="예: 트러스로드 1/16바퀴 조임, 10-46 새 줄" />
        <Button label="저장" onPress={submit} disabled={!instId || !validDate} />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 14, paddingBottom: 48 },
  label: { fontSize: 14, fontWeight: '700' },
  text: { fontSize: 15, lineHeight: 22 },
  small: { fontSize: 13 },
});
