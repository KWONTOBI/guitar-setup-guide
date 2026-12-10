import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { getGuide, instrumentLabel } from '@/content';
import { factorySpecs } from '@/content/references';
import { newId, useGarage, type MyInstrument } from '@/state/garage';
import type { Instrument } from '@/types/guide';
import { confirm } from '@/ui/confirm';
import { Columns, usePageWidth, useWide } from '@/ui/layout';
import { Button, Chips, Field } from '@/ui/form';
import { Photos } from '@/ui/photos';
import { syncRestring } from '@/state/restring';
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
  const { id, thenLog, work, kind, bridge, memo } = useLocalSearchParams<{ id?: string; thenLog?: string; work?: string; kind?: string; bridge?: string; memo?: string }>();
  const { instruments, measurements, saveInstrument, removeInstrument } = useGarage();
  const existing = instruments.find((i) => i.id === id);
  const wide = useWide();
  const pageWidth = usePageWidth();

  const [f, setF] = useState<MyInstrument>(
    existing ?? {
      id: newId(),
      name: '',
      kind: kind === 'bass' ? 'bass' : 'electric-guitar',
      bridge: bridge || undefined,
      memo: memo || undefined,
      createdAt: new Date().toISOString(),
    },
  );
  const [pickSpec, setPickSpec] = useState(false);
  const set = (patch: Partial<MyInstrument>) => setF({ ...f, ...patch });

  const specKind = f.kind === 'bass' ? 'bass' : 'guitar';
  const specs = factorySpecs.filter((s) => s.instrument === specKind);
  const spec = specs.find((s) => s.id === f.specId);

  const submit = async () => {
    const synced = await syncRestring({ ...f, name: f.name.trim() }, measurements);
    saveInstrument(synced);
    if (thenLog) router.replace({ pathname: '/my/log', params: work ? { instrument: f.id, work } : { instrument: f.id } });
    else router.back();
  };

  const left = (
    <>
      <Field label="이름" value={f.name} onChange={(v) => set({ name: v })} placeholder="예: 검은 스트랫" />

      <Text style={[styles.label, { color: p.text }]}>종류</Text>
      <Chips
        options={kinds.map((k) => ({ id: k, label: instrumentLabel[k] }))}
        selected={[f.kind]}
        onToggle={(k) => set({ kind: k, specId: undefined, bridge: undefined, tuner: undefined })}
      />

      <Field label="브랜드" value={f.brand ?? ''} onChange={(v) => set({ brand: v })} placeholder="예: Fender" />
      <Field label="모델" value={f.model ?? ''} onChange={(v) => set({ model: v })} placeholder="예: Player Stratocaster" />

      <Text style={[styles.label, { color: p.text }]}>출고 세팅 스펙과 연결 (선택)</Text>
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

      <Text style={[styles.label, { color: p.text }]}>줄 교체 주기</Text>
      <Chips
        options={[
          { id: '0', label: '안 정함' },
          { id: '30', label: '1달' },
          { id: '60', label: '2달' },
          { id: '90', label: '3달' },
          { id: '180', label: '6달' },
        ]}
        selected={[String(f.restringDays ?? 0)]}
        onToggle={(d) => set({ restringDays: Number(d) || undefined })}
      />
      <Text style={[styles.hint, { color: p.muted }]}>
        노트에 줄 교체를 남기면 그날부터 계산해서 다음 교체일을 알려 드려요. 매일 오래 치거나 손에 땀이 많으면 더 짧게 잡으세요.
      </Text>
    </>
  );

  const right = (
    <>
      <Text style={[styles.section, wide && { marginTop: 0 }, { color: p.text }]}>사진</Text>
      <Photos value={f.photos ?? []} onChange={(photos) => set({ photos })} />

      <Text style={[styles.section, { color: p.text }]}>구매 기록</Text>
      <Text style={[styles.hint, { color: p.muted }]}>보증 수리를 받거나, 잃어버렸을 때 신고하거나, 나중에 팔 때 도움이 돼요.</Text>
      <Field label="구매일" value={f.purchaseDate ?? ''} onChange={(v) => set({ purchaseDate: v })} placeholder="YYYY-MM-DD" />
      <Field label="구매 가격" value={f.purchasePrice ?? ''} onChange={(v) => set({ purchasePrice: v })} placeholder="예: 85만 원" />
      <Field label="구매처" value={f.purchasePlace ?? ''} onChange={(v) => set({ purchasePlace: v })} placeholder="예: OO악기, 중고 직거래" />
      <Field label="시리얼 번호" value={f.serial ?? ''} onChange={(v) => set({ serial: v })} placeholder="헤드 뒷면이나 넥 뒤 금속판(넥 플레이트)에 있어요" />

      <Field label="메모" value={f.memo ?? ''} onChange={(v) => set({ memo: v })} multiline placeholder="개조한 부분, 수리 이력 등" />

      <Button label="저장" onPress={submit} disabled={!f.name.trim()} />
      {existing ? (
        <Button
          label="이 기타 삭제"
          kind="danger"
          onPress={() =>
            confirm('기타를 삭제할까요?', '이 기타의 셋업 노트도 함께 지워져요.', () => {
              removeInstrument(existing.id);
              router.dismissTo('/my');
            })
          }
        />
      ) : null}
    </>
  );

  return (
    <>
      <Stack.Screen options={{ title: existing ? '기타 정보 수정' : '기타 추가' }} />
      <ScrollView contentContainerStyle={[styles.page, pageWidth]} keyboardShouldPersistTaps="handled">
        {wide ? (
          <Columns weights={[1, 1]}>
            <View style={styles.column}>{left}</View>
            <View style={styles.column}>{right}</View>
          </Columns>
        ) : (
          <>
            {left}
            {right}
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
  section: { fontSize: 17, fontWeight: '800', marginTop: 8 },
  hint: { fontSize: 12, lineHeight: 17 },
  picker: { borderWidth: 1, borderRadius: 12, padding: 14 },
  list: { borderWidth: 1, borderRadius: 12, overflow: 'hidden' },
  item: { padding: 12, borderBottomWidth: 1, gap: 2 },
});
