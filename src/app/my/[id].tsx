import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { getGuide, instrumentLabel } from '@/content';
import { humidityStatus } from '@/content/humidity';
import { compare, specById, targetsOf, type Target } from '@/content/targets';
import { historyOf, useGarage, type Measurement } from '@/state/garage';
import { Callout } from '@/ui/callout';
import { confirm } from '@/ui/confirm';
import { Button } from '@/ui/form';
import { delta, fmt } from '@/ui/format';
import { Card, H2 } from '@/ui/parts';
import { usePalette, type Palette } from '@/ui/theme';

function toneColor(p: Palette, tone?: 'ok' | 'high' | 'low') {
  return tone === 'ok' ? p.tipText : tone ? p.cautionText : p.muted;
}

function TargetRow({ label, value, t, fret }: { label: string; value?: number; t?: Target; fret?: number }) {
  const p = usePalette();
  // 줄 높이는 같은 프렛에서 잰 값끼리만 비교
  const sameFret = !t?.fret || !fret || t.fret === fret;
  const c = sameFret ? compare(value, t) : undefined;
  return (
    <View style={styles.trow}>
      <Text style={[styles.tlabel, { color: p.muted }]}>{label}</Text>
      <View style={{ flex: 1 }}>
        <Text style={[styles.tvalue, { color: p.text }]}>
          {fmt(value)}
          {t ? <Text style={{ color: p.muted, fontWeight: '400', fontSize: 13 }}>{`  기준 ${t.mm}mm${t.fret ? ` (${t.fret}프렛)` : ''}`}</Text> : null}
        </Text>
        {c ? <Text style={{ color: toneColor(p, c.tone), fontSize: 13, fontWeight: '700' }}>{c.text}</Text> : null}
        {!sameFret && value !== undefined ? (
          <Text style={{ color: p.muted, fontSize: 12 }}>{`기준은 ${t?.fret}프렛에서 잰 값이라 직접 비교하지 않았어요`}</Text>
        ) : null}
      </View>
    </View>
  );
}

function Record({ m, prev }: { m: Measurement; prev?: Measurement }) {
  const p = usePalette();
  const { removeMeasurement } = useGarage();
  const parts: [string, number | undefined, number | undefined, string?][] = [
    ['넥 휨', m.relief, prev?.relief],
    [`줄 높이 저음${m.actionFret ? `(${m.actionFret}F)` : ''}`, m.actionBass, prev?.actionBass],
    ['줄 높이 고음', m.actionTreble, prev?.actionTreble],
    ['너트 틈', m.nutGap, prev?.nutGap],
    ['습도', m.humidity, prev?.humidity, '%'],
  ];
  return (
    <View style={[styles.record, { borderColor: p.border, backgroundColor: p.card }]}>
      <View style={styles.recordHead}>
        <Text style={[styles.date, { color: p.text }]}>{m.date}</Text>
        <Pressable onPress={() => router.push({ pathname: '/my/log', params: { instrument: m.instrumentId, id: m.id } })}>
          <Text style={{ color: p.accent, fontWeight: '700' }}>수정</Text>
        </Pressable>
        <Pressable onPress={() => confirm('기록을 삭제할까요?', m.date, () => removeMeasurement(m.id))}>
          <Text style={{ color: p.cautionText, fontWeight: '700' }}>삭제</Text>
        </Pressable>
      </View>
      {parts
        .filter(([, v]) => v !== undefined)
        .map(([label, v, pv, unit]) => {
          const d = delta(v, pv);
          return (
            <Text key={label} style={{ color: p.text, fontSize: 14 }}>
              {label} {fmt(v, unit)}
              {d ? <Text style={{ color: p.muted }}>{`  (지난번 대비 ${d})`}</Text> : null}
            </Text>
          );
        })}
      {m.work?.length ? (
        <Text style={{ color: p.muted, fontSize: 13 }}>
          한 작업: {m.work.map((w) => getGuide(w)?.title ?? w).join(', ')}
        </Text>
      ) : null}
      {m.memo ? <Text style={{ color: p.muted, fontSize: 13 }}>{m.memo}</Text> : null}
    </View>
  );
}

/** 내 악기 한 대: 정보, 기준과 비교, 측정 기록 */
export default function InstrumentDetail() {
  const p = usePalette();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { instruments, measurements } = useGarage();
  const inst = instruments.find((i) => i.id === id);
  if (!inst) return <Text style={{ color: p.text, padding: 16 }}>악기를 찾을 수 없어요.</Text>;

  const hist = historyOf(measurements, inst.id);
  const last = hist[0];
  const spec = specById(inst.specId);
  const t = targetsOf(spec);
  const restring = getGuide('restring');
  const opt = (c: string, v?: string) => restring?.choices?.find((x) => x.id === c)?.options.find((o) => o.id === v)?.label;

  return (
    <>
      <Stack.Screen options={{ title: inst.name }} />
      <ScrollView contentContainerStyle={styles.page}>
        <Card>
          <Text style={[styles.sub, { color: p.muted }]}>
            {[instrumentLabel[inst.kind], inst.brand, inst.model].filter(Boolean).join(' · ')}
          </Text>
          {[
            ['줄 굵기', inst.stringGauge],
            ['튜닝', inst.tuning],
            ['브릿지', opt('bridge', inst.bridge)],
            ['줄감개', opt('tuner', inst.tuner)],
            ['메모', inst.memo],
          ]
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <View key={k} style={styles.trow}>
                <Text style={[styles.tlabel, { color: p.muted }]}>{k}</Text>
                <Text style={{ color: p.text, flex: 1, fontSize: 14 }}>{v}</Text>
              </View>
            ))}
          <Pressable onPress={() => router.push({ pathname: '/my/edit', params: { id: inst.id } })}>
            <Text style={{ color: p.accent, fontWeight: '700' }}>정보 수정</Text>
          </Pressable>
        </Card>

        <H2>지금 상태</H2>
        <Card>
          {last ? <Text style={[styles.sub, { color: p.muted }]}>{last.date} 기록 기준</Text> : null}
          <TargetRow label="넥 휨" value={last?.relief} t={t.relief} />
          <TargetRow label="줄 높이 · 저음" value={last?.actionBass} t={t.actionBass} fret={last?.actionFret} />
          <TargetRow label="줄 높이 · 고음" value={last?.actionTreble} t={t.actionTreble} fret={last?.actionFret} />
          {spec ? (
            <Text style={[styles.small, { color: p.muted }]}>
              기준: {spec.brand} 공장 출고 수치{spec.needsCheck ? ' (확인 필요 표시가 있는 값)' : ''}
            </Text>
          ) : (
            <Text style={[styles.small, { color: p.muted }]}>공장 출고 수치와 연결하면 기준과 비교해 드려요.</Text>
          )}
        </Card>

        {(() => {
          const h = hist.find((m) => m.humidity !== undefined);
          const st = humidityStatus(h?.humidity);
          return st && (st.tone === 'dry' || st.tone === 'humid') ? (
            <Callout kind="caution">{`최근 습도 ${h?.humidity}% · ${st.text}. ${st.advice}`}</Callout>
          ) : null;
        })()}

        <Button label="＋ 측정 기록 추가" onPress={() => router.push({ pathname: '/my/log', params: { instrument: inst.id } })} />
        {inst.bridge && inst.tuner ? (
          <Button
            kind="secondary"
            label="내 브릿지·줄감개로 줄 교체 시작"
            onPress={() =>
              router.push({
                pathname: '/step/[id]',
                params: { id: 'restring', sel: JSON.stringify({ bridge: inst.bridge, tuner: inst.tuner }) },
              })
            }
          />
        ) : null}

        <H2>기록</H2>
        {hist.length ? (
          hist.map((m, i) => <Record key={m.id} m={m} prev={hist[i + 1]} />)
        ) : (
          <Text style={[styles.sub, { color: p.muted }]}>
            넥 휨·줄 높이 가이드를 따라 잰 값을 남겨 보세요. 계절이 바뀔 때마다 한 번씩 재면 넥이 움직이는 흐름이 보여요.
          </Text>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 12, paddingBottom: 48 },
  sub: { fontSize: 14, lineHeight: 20 },
  small: { fontSize: 12, lineHeight: 17 },
  trow: { flexDirection: 'row', gap: 10 },
  tlabel: { width: 96, fontSize: 13, paddingTop: 2 },
  tvalue: { fontSize: 17, fontWeight: '700' },
  record: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 4 },
  recordHead: { flexDirection: 'row', gap: 14, alignItems: 'center', marginBottom: 2 },
  date: { fontSize: 16, fontWeight: '800', flex: 1 },
});
