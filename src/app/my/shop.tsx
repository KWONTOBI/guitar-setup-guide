import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Share, StyleSheet, Text, View } from 'react-native';

import { getGuide, instrumentLabel } from '@/content';
import { symptoms } from '@/content/symptoms';
import { historyOf, lastRestring, trussText, useGarage } from '@/state/garage';
import { Button, Chips, Field } from '@/ui/form';
import { fmt } from '@/ui/format';
import { Columns, usePageWidth, useWide } from '@/ui/layout';
import { Card, H2 } from '@/ui/parts';
import { Photos } from '@/ui/photos';
import { usePalette } from '@/ui/theme';

/** 수리점 방문 메모: 증상과 셋업 기록을 한 화면에 모아 보여 주거나 보내기 */
export default function ShopMemo() {
  const p = usePalette();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { instruments, measurements } = useGarage();
  const inst = instruments.find((i) => i.id === id);
  const [picked, setPicked] = useState<string[]>([]);
  const [ask, setAsk] = useState('');
  const pageWidth = usePageWidth();
  const wide = useWide();
  if (!inst) return <Text style={{ color: p.text, padding: 16 }}>기타를 찾을 수 없어요.</Text>;

  const hist = historyOf(measurements, inst.id);
  const lastM = hist.find((m) => m.relief !== undefined || m.actionBass !== undefined);
  const rs = lastRestring(measurements, inst.id);
  const list = symptoms.filter((s) => !s.only || s.only === inst.kind);
  const photos = [...(inst.photos ?? []), ...hist.slice(0, 3).flatMap((m) => m.photos ?? [])];

  const lines: string[] = [];
  lines.push(`[${inst.name}] ${[instrumentLabel[inst.kind], inst.brand, inst.model].filter(Boolean).join(' · ')}`);
  if (inst.serial) lines.push(`시리얼: ${inst.serial}`);
  if (inst.stringGauge || inst.tuning) lines.push(`줄: ${[inst.stringGauge, inst.tuning].filter(Boolean).join(', ')}`);
  if (rs) lines.push(`마지막 줄 교체: ${rs.date}`);
  if (picked.length) {
    lines.push('', '■ 증상');
    picked.forEach((pid) => lines.push(`- ${symptoms.find((s) => s.id === pid)?.title ?? pid}`));
  }
  if (ask.trim()) lines.push('', '■ 요청 사항', ask.trim());
  if (lastM) {
    lines.push('', `■ 최근 측정 (${lastM.date})`);
    if (lastM.relief !== undefined) lines.push(`- 넥 휨 ${fmt(lastM.relief)}`);
    if (lastM.actionBass !== undefined || lastM.actionTreble !== undefined)
      lines.push(`- 줄 높이 ${lastM.actionFret ?? 12}프렛 저음 ${fmt(lastM.actionBass)} / 고음 ${fmt(lastM.actionTreble)}`);
    if (lastM.humidity !== undefined) lines.push(`- 습도 ${lastM.humidity}%`);
  }
  const recent = hist.slice(0, 5);
  if (recent.length) {
    lines.push('', '■ 최근에 직접 한 작업');
    recent.forEach((m) => {
      const what = [
        ...(m.work ?? []).map((w) => getGuide(w)?.title ?? w),
        m.truss ? `트러스로드 ${trussText(m.truss)}` : '',
        m.strings ? `새 줄 ${m.strings}` : '',
      ].filter(Boolean);
      lines.push(`- ${m.date}: ${what.join(', ') || '측정만'}${m.memo ? ` (${m.memo})` : ''}`);
    });
  }
  const open = (inst.todos ?? []).filter((t) => !t.done);
  if (open.length) {
    lines.push('', '■ 아직 못 한 일');
    open.forEach((t) => lines.push(`- ${t.text}`));
  }
  const text = lines.join('\n');

  return (
    <>
      <Stack.Screen options={{ title: '수리점 방문 메모' }} />
      <ScrollView contentContainerStyle={[styles.page, pageWidth]} keyboardShouldPersistTaps="handled">
        <Columns style={wide ? undefined : styles.stack}>
          <>
            <Text style={[styles.intro, { color: p.muted }]}>
              증상을 고르고 요청 사항을 적으면, 셋업 노트에서 필요한 내용만 뽑아 메모를 만들어 드려요. 리페어맨에게 화면을 보여 주거나 메시지로 보내세요.
            </Text>
            <Text style={[styles.label, { color: p.text }]}>어떤 증상인가요?</Text>
            <Chips
              options={list.map((s) => ({ id: s.id, label: s.title }))}
              selected={picked}
              onToggle={(sid) => setPicked(picked.includes(sid) ? picked.filter((x) => x !== sid) : [...picked, sid])}
            />
            <Field label="요청 사항" value={ask} onChange={setAsk} multiline placeholder="예: 줄 높이를 조금 낮게, 10-46 기준으로 셋업 부탁드려요" />
          </>
          <>
            <H2>메모</H2>
            <Card>
              <Text style={[styles.memo, { color: p.text }]} selectable>
                {text}
              </Text>
            </Card>
            {photos.length ? (
              <View style={{ gap: 6 }}>
                <Text style={[styles.label, { color: p.text }]}>함께 보여 줄 사진</Text>
                <Photos value={photos} />
              </View>
            ) : null}
            <Button label="메모 보내기·복사" onPress={() => Share.share({ message: text })} />
          </>
        </Columns>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  intro: { fontSize: 15, lineHeight: 22 },
  stack: { gap: 12 },
  label: { fontSize: 14, fontWeight: '700' },
  memo: { fontSize: 15, lineHeight: 23 },
});
