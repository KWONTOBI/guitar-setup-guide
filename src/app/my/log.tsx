import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { guides } from '@/content';
import { specById, targetsOf } from '@/content/targets';
import { addTodos, historyOf, newId, today, trussText, useGarage, type Measurement, type MyInstrument } from '@/state/garage';
import { syncRestring } from '@/state/restring';
import { Recorder } from '@/ui/clips';
import { Photos } from '@/ui/photos';
import { Button, Chips, Field, toNum } from '@/ui/form';
import { Columns, usePageWidth, useWide } from '@/ui/layout';
import { usePalette } from '@/ui/theme';

const str = (v?: number) => (v === undefined ? '' : String(v));

/** 셋업 노트 쓰기·수정 */
export default function LogMeasurement() {
  const p = usePalette();
  const params = useLocalSearchParams<{ instrument?: string; id?: string; work?: string; memo?: string }>();
  const { instruments, measurements, saveMeasurement } = useGarage();
  const existing = measurements.find((m) => m.id === params.id);
  const wide = useWide();
  const pageWidth = usePageWidth();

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
  const [work, setWork] = useState<string[]>(existing?.work ?? (params.work ? params.work.split(',').filter(Boolean) : []));
  const [memo, setMemo] = useState(existing?.memo ?? params.memo ?? '');
  const [strings, setStrings] = useState(existing?.strings ?? '');
  const [tuning, setTuning] = useState(existing?.tuning ?? '');
  const [trussDir, setTrussDir] = useState<'tighten' | 'loosen' | 'none'>(
    existing?.truss ? (existing.truss > 0 ? 'tighten' : 'loosen') : 'none',
  );
  const [trussN, setTrussN] = useState(existing?.truss ? String(Math.abs(existing.truss)) : '1');
  const pu = existing?.pickup;
  const [puNB, setPuNB] = useState(str(pu?.neckBass));
  const [puNT, setPuNT] = useState(str(pu?.neckTreble));
  const [puBB, setPuBB] = useState(str(pu?.bridgeBass));
  const [puBT, setPuBT] = useState(str(pu?.bridgeTreble));
  const [photos, setPhotos] = useState<string[]>(existing?.photos ?? []);
  const [clips, setClips] = useState<string[]>(existing?.clips ?? []);
  const [next, setNext] = useState(existing?.next ?? '');

  // 지난번 노트 (이 노트보다 앞선 것 중 가장 최근)
  const prev = instId
    ? historyOf(measurements, instId).find((m) => m.id !== existing?.id && (!existing || m.date <= existing.date))
    : undefined;
  const loadPrev = () => {
    if (!prev) return;
    const keep = (cur: string, v?: number) => (cur ? cur : str(v));
    setRelief(keep(relief, prev.relief));
    if (prev.actionFret) setFret(String(prev.actionFret));
    setBass(keep(bass, prev.actionBass));
    setTreble(keep(treble, prev.actionTreble));
    setNut(keep(nut, prev.nutGap));
    setPuNB(keep(puNB, prev.pickup?.neckBass));
    setPuNT(keep(puNT, prev.pickup?.neckTreble));
    setPuBB(keep(puBB, prev.pickup?.bridgeBass));
    setPuBT(keep(puBT, prev.pickup?.bridgeTreble));
  };

  if (!instruments.length) {
    return (
      <ScrollView contentContainerStyle={styles.page}>
        <Stack.Screen options={{ title: '셋업 노트' }} />
        <Text style={[styles.text, { color: p.text }]}>먼저 기타를 등록해 주세요. 노트는 기타마다 따로 저장돼요.</Text>
        <Button label="＋ 기타 추가" onPress={() => router.replace({ pathname: '/my/edit', params: params.work ? { thenLog: '1', work: params.work } : { thenLog: '1' } })} />
      </ScrollView>
    );
  }

  const workOptions = guides
    .filter((g) => g.level <= 3 && (!inst || g.instruments.includes(inst.kind)))
    .map((g) => ({ id: g.id, label: g.title }));
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date);

  const trussVal = trussDir === 'none' ? undefined : (toNum(trussN) ?? 0) * (trussDir === 'tighten' ? 1 : -1);
  const pickup = {
    neckBass: toNum(puNB),
    neckTreble: toNum(puNT),
    bridgeBass: toNum(puBB),
    bridgeTreble: toNum(puBT),
  };
  const hasPickup = Object.values(pickup).some((v) => v !== undefined);

  const submit = async () => {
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
      strings: strings.trim() || undefined,
      tuning: tuning.trim() || undefined,
      truss: trussVal || undefined,
      pickup: hasPickup ? pickup : undefined,
      photos: photos.length ? photos : undefined,
      clips: clips.length ? clips : undefined,
      next: next.trim() || undefined,
      memo: memo.trim() || undefined,
    };
    // 가장 최근 노트라면 악기 정보의 줄·튜닝도 따라 바꿈
    const latest = !measurements.some((x) => x.instrumentId === instId && x.id !== m.id && x.date > date);
    let instPatch: MyInstrument | undefined =
      inst && latest && (m.strings || m.tuning)
        ? { ...inst, stringGauge: m.strings ?? inst.stringGauge, tuning: m.tuning ?? inst.tuning }
        : undefined;
    // 줄을 갈았다면 다음 교체 알림을 새로 잡음
    const base = instPatch ?? inst;
    if (base?.restringDays && (m.strings || m.work?.includes('restring'))) {
      const all = [...measurements.filter((x) => x.id !== m.id), m];
      instPatch = await syncRestring(base, all);
    }
    // 다음에 할 일은 기타 화면의 할 일 목록으로 모음
    if (m.next) {
      const cur = instPatch ?? inst;
      if (cur) {
        const withTodos = addTodos(cur, m.next, m.date);
        if (withTodos !== cur) instPatch = withTodos;
      }
    }
    saveMeasurement(m, instPatch);
    if (existing || params.instrument) router.back();
    else router.replace({ pathname: '/my/[id]', params: { id: instId } });
  };

  const hintFor = (target?: { mm: number; fret?: number }) =>
    target ? `공장 기준 ${target.mm}mm${target.fret ? ` (${target.fret}프렛)` : ''}` : undefined;

  const measured = (
    <>
      {instruments.length > 1 && !existing ? (
        <>
          <Text style={[styles.label, { color: p.text }]}>기타</Text>
          <Chips options={instruments.map((i) => ({ id: i.id, label: i.name }))} selected={instId ? [instId] : []} onToggle={setInstId} />
        </>
      ) : null}

      <Field label="날짜" value={date} onChange={setDate} placeholder="YYYY-MM-DD" hint={validDate ? undefined : '2026-12-06 형식으로 적어 주세요'} />
      <Text style={[styles.small, { color: p.muted }]}>모든 칸은 선택이에요. 한 것만 적고 나머지는 비워 두세요.</Text>

      <Text style={[styles.section, { color: p.text }]}>잰 값</Text>
      {prev ? (
        <Button
          kind="secondary"
          label={`지난번(${prev.date}) 값 불러오기`}
          onPress={loadPrev}
        />
      ) : null}
      {prev ? (
        <Text style={[styles.small, { color: p.muted }]}>
          줄을 갈거나 부품을 풀었다 다시 맞출 때, 지난번에 맞춰 둔 값을 목표로 삼을 수 있어요. 이미 적은 칸은 그대로 둬요.
        </Text>
      ) : null}
      <Field label="넥 휨" value={relief} onChange={setRelief} unit="mm" keyboardType="decimal-pad" placeholder="예: 0.25" hint={hintFor(t.relief)} />
      <Field label="줄 높이를 잰 프렛" value={fret} onChange={setFret} unit="프렛" keyboardType="number-pad" />
      <Field label="줄 높이 · 저음 쪽" value={bass} onChange={setBass} unit="mm" keyboardType="decimal-pad" placeholder="예: 1.8" hint={hintFor(t.actionBass)} />
      <Field label="줄 높이 · 고음 쪽" value={treble} onChange={setTreble} unit="mm" keyboardType="decimal-pad" placeholder="예: 1.5" hint={hintFor(t.actionTreble)} />
      <Field label="너트 틈 (3프렛 누르고 1프렛 위)" value={nut} onChange={setNut} unit="mm" keyboardType="decimal-pad" placeholder="예: 0.08" />
      <Field label="방 습도" value={humidity} onChange={setHumidity} unit="%" keyboardType="number-pad" placeholder="예: 45" />
    </>
  );

  const changes = (
    <>
      <Text style={[styles.section, wide && { marginTop: 0 }, { color: p.text }]}>바꾼 것</Text>
      <Text style={[styles.label, { color: p.text }]}>이날 한 작업</Text>
      <Chips options={workOptions} selected={work} onToggle={(w) => setWork(work.includes(w) ? work.filter((x) => x !== w) : [...work, w])} />
      <Field label="새로 건 줄" value={strings} onChange={setStrings} placeholder={inst?.kind === 'bass' ? '예: 45-105 니켈' : '예: 10-46 니켈'} hint={inst?.stringGauge ? `지금 기록된 줄: ${inst.stringGauge}` : undefined} />
      <Field label="튜닝" value={tuning} onChange={setTuning} placeholder="예: 스탠다드, 드롭 D, 반음 내림" />

      <Text style={[styles.label, { color: p.text }]}>트러스로드</Text>
      <Chips
        options={[
          { id: 'none' as const, label: '안 돌림' },
          { id: 'tighten' as const, label: '조임 (대부분 시계 방향)' },
          { id: 'loosen' as const, label: '풀기 (대부분 반시계 방향)' },
        ]}
        selected={[trussDir]}
        onToggle={setTrussDir}
      />
      {trussDir !== 'none' ? (
        <Field
          label="돌린 양"
          value={trussN}
          onChange={setTrussN}
          unit="× 1/16바퀴"
          keyboardType="number-pad"
          hint={trussVal ? trussText(trussVal) : '1 = 1/16바퀴(22.5°), 2 = 1/8바퀴(45°), 4 = 1/4바퀴(90°)'}
        />
      ) : null}
    </>
  );

  const pickups = (
    <>
      <Text style={[styles.label, { color: p.text }]}>픽업 높이</Text>
      <Text style={[styles.small, { color: p.muted }]}>맨 끝 프렛을 누른 채 줄 아랫면에서 폴피스까지 잰 값</Text>
      <View style={styles.grid}>
        <View style={styles.cell}><Field label="넥 · 저음" value={puNB} onChange={setPuNB} unit="mm" keyboardType="decimal-pad" /></View>
        <View style={styles.cell}><Field label="넥 · 고음" value={puNT} onChange={setPuNT} unit="mm" keyboardType="decimal-pad" /></View>
        <View style={styles.cell}><Field label="브릿지 · 저음" value={puBB} onChange={setPuBB} unit="mm" keyboardType="decimal-pad" /></View>
        <View style={styles.cell}><Field label="브릿지 · 고음" value={puBT} onChange={setPuBT} unit="mm" keyboardType="decimal-pad" /></View>
      </View>
    </>
  );

  const notes = (
    <>
      <Text style={[styles.label, { color: p.text }]}>소리 녹음</Text>
      <Text style={[styles.small, { color: p.muted }]}>
        셋업 전과 후에 같은 곡의 같은 부분을, 같은 앰프 설정과 같은 휴대폰 위치에서 녹음해 두면 무엇이 달라졌는지 귀로 비교할 수 있어요.
      </Text>
      <Recorder value={clips} onChange={setClips} />

      <Text style={[styles.label, { color: p.text }]}>사진</Text>
      <Photos value={photos} onChange={setPhotos} />
      <Field label="메모" value={memo} onChange={setMemo} multiline placeholder="예: 버징이 사라짐. 3번 줄 인토네이션이 조금 높음. 다음엔 브릿지 새들 살짝 뒤로." />
      <Field
        label="다음에 할 일"
        value={next}
        onChange={setNext}
        multiline
        placeholder={'한 줄에 하나씩\n예: 3번 줄 인토네이션 다시 보기\n예: 줄감개 너트 조이기'}
        hint="적은 내용은 기타 화면의 할 일 목록에 모여요."
      />
      <Button label="저장" onPress={submit} disabled={!instId || !validDate} />
    </>
  );

  return (
    <>
      <Stack.Screen options={{ title: existing ? '노트 수정' : '셋업 노트' }} />
      <ScrollView contentContainerStyle={[styles.page, pageWidth]} keyboardShouldPersistTaps="handled">
        {wide ? (
          <Columns weights={[1, 1]}>
            <View style={styles.column}>
              {measured}
              {pickups}
            </View>
            <View style={styles.column}>
              {changes}
              {notes}
            </View>
          </Columns>
        ) : (
          <>
            {measured}
            {changes}
            {pickups}
            {notes}
          </>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 14, paddingBottom: 48 },
  column: { gap: 14 },
  label: { fontSize: 14, fontWeight: '700' },
  text: { fontSize: 15, lineHeight: 22 },
  small: { fontSize: 13 },
  section: { fontSize: 17, fontWeight: '800', marginTop: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  cell: { width: '48%', flexGrow: 1 },
});
