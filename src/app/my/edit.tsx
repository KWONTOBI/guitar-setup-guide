import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { getGuide, instrumentLabel } from '@/content';
import { factorySpecs } from '@/content/references';
import { newId, useGarage, type MyInstrument } from '@/state/garage';
import type { Instrument } from '@/types/guide';
import { confirm } from '@/ui/confirm';
import { Button, Chips, Field } from '@/ui/form';
import { usePalette } from '@/ui/theme';

const kinds: Instrument[] = ['electric-guitar', 'bass'];

function restringOptions(choice: 'bridge' | 'tuner', kind: Instrument) {
  const c = getGuide('restring')?.choices?.find((x) => x.id === choice);
  return (c?.options ?? []).filter((o) => !o.only || o.only === kind).map((o) => ({ id: o.id, label: o.label }));
}

/** 악기 추가·수정 */
export default function EditInstrument() {
  const p = usePalette();
  // thenLog: 기록 화면에서 악기 추가로 넘어온 경우, 저장 후 기록 화면으로 돌아감
  const { id, thenLog, work } = useLocalSearchParams<{ id?: string; thenLog?: string; work?: string }>();
  const { instruments, saveInstrument, removeInstrument } = useGarage();
  const existing = instruments.find((i) => i.id === id);

  const [f, setF] = useState<MyInstrument>(
    existing ?? { id: newId(), name: '', kind: 'electric-guitar', createdAt: new Date().toISOString() },
  );
  const [pickSpec, setPickSpec] = useState(false);
  const set = (patch: Partial<MyInstrument>) => setF({ ...f, ...patch });

  const specKind = f.kind === 'bass' ? 'bass' : 'guitar';
  const specs = factorySpecs.filter((s) => s.instrument === specKind);
  const spec = specs.find((s) => s.id === f.specId);

  const submit = () => {
    saveInstrument({ ...f, name: f.name.trim() });
    if (thenLog) router.replace({ pathname: '/my/log', params: work ? { instrument: f.id, work } : { instrument: f.id } });
    else router.back();
  };

  return (
    <>
      <Stack.Screen options={{ title: existing ? '악기 정보 수정' : '악기 추가' }} />
      <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
        <Field label="이름" value={f.name} onChange={(v) => set({ name: v })} placeholder="예: 검은 스트랫" />

        <Text style={[styles.label, { color: p.text }]}>종류</Text>
        <Chips
          options={kinds.map((k) => ({ id: k, label: instrumentLabel[k] }))}
          selected={[f.kind]}
          onToggle={(k) => set({ kind: k, specId: undefined, bridge: undefined, tuner: undefined })}
        />

        <Field label="브랜드" value={f.brand ?? ''} onChange={(v) => set({ brand: v })} placeholder="예: Fender" />
        <Field label="모델" value={f.model ?? ''} onChange={(v) => set({ model: v })} placeholder="예: Player Stratocaster" />

        <Text style={[styles.label, { color: p.text }]}>공장 출고 수치와 연결 (선택)</Text>
        <Pressable
          onPress={() => setPickSpec(!pickSpec)}
          style={[styles.picker, { borderColor: p.border, backgroundColor: p.card }]}>
          <Text style={{ color: spec ? p.text : p.muted, fontSize: 15 }} numberOfLines={2}>
            {spec ? `${spec.brand} · ${spec.models}` : '연결 안 함 — 눌러서 고르기'}
          </Text>
        </Pressable>
        {pickSpec ? (
          <View style={[styles.list, { borderColor: p.border }]}>
            {[undefined, ...specs].map((s) => (
              <Pressable
                key={s?.id ?? 'none'}
                onPress={() => {
                  set({ specId: s?.id });
                  setPickSpec(false);
                }}
                style={[styles.item, { borderColor: p.border }]}>
                <Text style={{ color: p.text, fontWeight: '700' }}>{s ? s.brand : '연결 안 함'}</Text>
                {s ? <Text style={{ color: p.muted, fontSize: 13 }}>{s.models}</Text> : null}
              </Pressable>
            ))}
          </View>
        ) : null}

        <Field label="줄 굵기" value={f.stringGauge ?? ''} onChange={(v) => set({ stringGauge: v })} placeholder={f.kind === 'bass' ? '예: 45-105' : '예: 10-46'} />
        <Field label="튜닝" value={f.tuning ?? ''} onChange={(v) => set({ tuning: v })} placeholder="예: 스탠다드, 드롭 D, 반음 내림" />

        <Text style={[styles.label, { color: p.text }]}>브릿지</Text>
        <Chips options={restringOptions('bridge', f.kind)} selected={f.bridge ? [f.bridge] : []} onToggle={(b) => set({ bridge: f.bridge === b ? undefined : b })} />
        <Text style={[styles.label, { color: p.text }]}>줄감개</Text>
        <Chips options={restringOptions('tuner', f.kind)} selected={f.tuner ? [f.tuner] : []} onToggle={(t) => set({ tuner: f.tuner === t ? undefined : t })} />

        <Field label="메모" value={f.memo ?? ''} onChange={(v) => set({ memo: v })} multiline placeholder="구입 시기, 개조한 부분 등" />

        <Button label="저장" onPress={submit} disabled={!f.name.trim()} />
        {existing ? (
          <Button
            label="이 악기 삭제"
            kind="danger"
            onPress={() =>
              confirm('악기를 삭제할까요?', '이 악기의 측정 기록도 함께 지워져요.', () => {
                removeInstrument(existing.id);
                router.dismissTo('/my');
              })
            }
          />
        ) : null}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 14, paddingBottom: 48 },
  label: { fontSize: 14, fontWeight: '700' },
  picker: { borderWidth: 1, borderRadius: 12, padding: 14 },
  list: { borderWidth: 1, borderRadius: 12, overflow: 'hidden' },
  item: { padding: 12, borderBottomWidth: 1, gap: 2 },
});
