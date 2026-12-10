import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BASS_CHART_MM, GUITAR_CHART_MM, stringSets, tensionKg } from '@/content/stringSets';
import { useInstrument } from '@/state/instrument';
import { Callout } from '@/ui/callout';
import { Chips } from '@/ui/form';
import { Columns, usePageWidth, useWide } from '@/ui/layout';
import { Card, H2, InstrumentToggle } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

const scales = {
  guitar: [
    { id: '647.7', label: '648mm (25.5인치) · 펜더 계열' },
    { id: '628.7', label: '628.6mm (24.75인치) · 깁슨 계열' },
    { id: '635', label: '635mm (25인치) · PRS 등' },
    { id: '609.6', label: '610mm (24인치) · 숏 스케일' },
  ],
  bass: [
    { id: '863.6', label: '864mm (34인치) · 롱 스케일' },
    { id: '812.8', label: '813mm (32인치) · 미디엄 스케일' },
    { id: '762', label: '762mm (30인치) · 숏 스케일' },
  ],
};

const downs = [
  { id: '0', label: '스탠다드' },
  { id: '1', label: '반음 내림 (E♭)' },
  { id: '2', label: '온음 내림 (D 스탠다드)' },
  { id: '3', label: 'C# (반음 3개 내림)' },
  { id: '4', label: 'C (반음 4개 내림)' },
];

/** 줄 굵기·스케일·튜닝에 따른 장력 비교 */
export default function StringCalc() {
  const p = usePalette();
  const { instrument } = useInstrument();
  const kind = instrument === 'bass' ? 'bass' : 'guitar';
  const sets = stringSets.filter((s) => s.kind === kind);
  const [setId, setSetId] = useState<string | null>(null);
  const [scaleId, setScaleId] = useState<string | null>(null);
  const [down, setDown] = useState('0');
  const [drop, setDrop] = useState(false);

  const set = sets.find((s) => s.id === setId) ?? sets[kind === 'bass' ? 1 : 3];
  const scale = scales[kind].find((s) => s.id === scaleId) ?? scales[kind][0];
  const chartMm = kind === 'bass' ? BASS_CHART_MM : GUITAR_CHART_MM;
  const mm = Number(scale.id);
  const n = set.lbs.length;

  const calc = (lbs: number[], chartDown: number) =>
    lbs.map((lb, i) => tensionKg(lb, chartMm, mm, chartDown - Number(down) - (drop && i === n - 1 ? 2 : 0)));
  const kgs = calc(set.lbs, set.chartDown);
  const total = kgs.reduce((a, b) => a + b, 0);

  // 기준: 기타는 10-46, 베이스는 45-100을 표준 튜닝·롱 스케일로 걸었을 때
  const ref = stringSets.find((s) => s.id === (kind === 'bass' ? 'EXL170' : 'EXL110'))!;
  const refKg = ref.lbs.reduce((a, b) => a + b, 0) * 0.4536;
  const diff = ((total - refKg) / refKg) * 100;
  const max = Math.max(...kgs, ...ref.lbs.map((l) => l * 0.4536));
  const wide = useWide();
  const pageWidth = usePageWidth();

  const inputs = (
    <>
      <Text style={[styles.intro, { color: p.muted }]}>
        장력은 줄이 팽팽하게 당겨진 힘이에요. 같은 줄이라도 스케일(줄이 떨리는 길이)이 길수록, 튜닝이 높을수록 커져요. 장력이 크면 누르기와 벤딩이 힘들고, 너무 작으면 줄이 흐물거려 떨리기 쉬워요. 줄을 바꾸기 전에 지금 줄과 비교해 보세요.
      </Text>
      <InstrumentToggle />
      <H2>줄 굵기 (다다리오 XL 니켈)</H2>
      <Chips options={sets.map((s) => ({ id: s.id, label: s.label }))} selected={[set.id]} onToggle={setSetId} />
      <H2>스케일</H2>
      <Chips options={scales[kind]} selected={[scale.id]} onToggle={setScaleId} />
      <H2>튜닝</H2>
      <Chips options={downs} selected={[down]} onToggle={setDown} />
      <Chips options={[{ id: 'drop', label: '가장 굵은 줄만 온음 더 내림 (드롭)' }]} selected={drop ? ['drop'] : []} onToggle={() => setDrop(!drop)} />
    </>
  );

  const results = (
    <>
      <Card>
        <Text style={[styles.total, { color: p.text }]}>{`합계 약 ${total.toFixed(1)}kg`}</Text>
        <Text style={{ color: Math.abs(diff) < 5 ? p.tipText : p.accent, fontWeight: '700' }}>
          {Math.abs(diff) < 5
            ? `${ref.label} 줄을 롱 스케일·스탠다드 튜닝으로 걸었을 때와 거의 같아요`
            : `${ref.label} 줄을 롱 스케일·스탠다드 튜닝으로 걸었을 때보다 ${Math.abs(diff).toFixed(0)}% ${diff > 0 ? '팽팽해요' : '느슨해요'}`}
        </Text>
        <View style={{ gap: 6, marginTop: 8 }}>
          {kgs.map((kg, i) => (
            <View key={i} style={styles.bar}>
              <Text style={[styles.no, { color: p.muted }]}>{`${i + 1}번`}</Text>
              <View style={[styles.track, { backgroundColor: p.border }]}>
                <View style={{ width: `${(kg / max) * 100}%`, height: '100%', borderRadius: 4, backgroundColor: p.accent }} />
              </View>
              <Text style={[styles.kg, { color: p.text }]}>{`${kg.toFixed(1)}kg`}</Text>
            </View>
          ))}
        </View>
      </Card>

      {set.note ? <Text style={{ color: p.muted, fontSize: 13 }}>{`${set.label}: ${set.note}이에요. 다른 튜닝은 이 표를 바탕으로 계산한 값이에요.`}</Text> : null}
      <Callout kind="tip">
        굵기를 바꾸면 넥 휨과 줄 높이, 인토네이션이 달라질 수 있어요. 바디에서 떠 있는 트레몰로는 스프링도 다시 맞춰야 해요. 줄을 바꾼 뒤 셋업 순서 도우미를 따라 해 보세요.
      </Callout>
      <Text style={[styles.src, { color: p.muted }]}>
        다다리오 제품 페이지의 장력표를 바탕으로, 장력은 줄 길이의 제곱과 음높이의 제곱에 비례한다는 다다리오 공식으로 계산했어요. 다른 브랜드나 다른 재질의 줄은 값이 조금 달라요.
      </Text>
    </>
  );

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
      {wide ? (
        <Columns weights={[1, 1]}>
          <View style={styles.column}>{inputs}</View>
          <View style={styles.column}>{results}</View>
        </Columns>
      ) : (
        <>
          {inputs}
          {results}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  intro: { fontSize: 15, lineHeight: 22 },
  column: { gap: 12 },
  total: { fontSize: 24, fontWeight: '800' },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  no: { width: 30, fontSize: 13 },
  track: { flex: 1, height: 10, borderRadius: 4, overflow: 'hidden' },
  kg: { width: 58, textAlign: 'right', fontSize: 14, fontVariant: ['tabular-nums'] },
  src: { fontSize: 12, lineHeight: 18 },
});
