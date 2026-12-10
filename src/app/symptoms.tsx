import { router, type Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { getGuide, levels } from '@/content';
import { symptomGroups, symptoms, type Symptom } from '@/content/symptoms';
import { useInstrument } from '@/state/instrument';
import { Grid, usePageWidth } from '@/ui/layout';
import { InstrumentToggle } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

function SymptomCard({ s }: { s: Symptom }) {
  const p = usePalette();
  const { instrument } = useInstrument();
  const list = s.guides.map(getGuide).filter((g) => g && g.instruments.includes(instrument));
  return (
    <View style={[styles.card, { backgroundColor: p.card, borderColor: p.border }]}>
      <Text style={[styles.title, { color: p.text }]}>{s.title}</Text>
      {s.hint ? <Text style={[styles.hint, { color: p.muted }]}>{s.hint}</Text> : null}
      {s.link ? (
        <Pressable onPress={() => router.push(s.link!.href as Href)}>
          <Text style={{ color: p.accent, fontWeight: '700', fontSize: 14 }}>{`${s.link.label} →`}</Text>
        </Pressable>
      ) : null}
      <Text style={[styles.order, { color: p.muted }]}>이 순서로 확인해 보세요</Text>
      {list.map((g, i) =>
        g ? (
          <Pressable
            key={g.id}
            onPress={() => router.push({ pathname: '/guide/[id]', params: { id: g.id } })}
            style={[styles.guide, { borderColor: p.border }]}
            accessibilityRole="link">
            <Text style={[styles.num, { color: p.accent }]}>{i + 1}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.guideTitle, { color: p.text }]}>{g.title}</Text>
              <Text style={[styles.level, { color: p.muted }]}>{levels.find((l) => l.level === g.level)?.title}</Text>
            </View>
            <Text style={{ color: p.accent, fontSize: 18 }}>›</Text>
          </Pressable>
        ) : null,
      )}
    </View>
  );
}

/** 증상으로 찾기 */
export default function Symptoms() {
  const p = usePalette();
  const { instrument } = useInstrument();
  const [q, setQ] = useState('');
  const query = q.trim().replace(/\s+/g, '');
  const match = (s: Symptom) =>
    (!s.only || s.only === instrument) &&
    (!query || [s.title, ...s.keywords].some((t) => t.replace(/\s+/g, '').includes(query)));
  const shown = symptoms.filter(match);
  const pageWidth = usePageWidth();

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]} keyboardShouldPersistTaps="handled">
      <TextInput
        value={q}
        onChangeText={setQ}
        placeholder="예: 버징, 튜닝, 잡음, 줄 높이"
        placeholderTextColor={p.muted}
        style={[styles.search, { color: p.text, backgroundColor: p.card, borderColor: p.border }]}
        accessibilityLabel="증상 검색"
        clearButtonMode="while-editing"
      />
      <InstrumentToggle />
      {symptomGroups.map((grp) => {
        const items = shown.filter((s) => s.group === grp);
        if (!items.length) return null;
        return (
          <View key={grp} style={{ gap: 10 }}>
            <Text style={[styles.group, { color: p.text }]}>{grp}</Text>
            <Grid max={2} gap={10}>
              {items.map((s) => (
                <SymptomCard key={s.id} s={s} />
              ))}
            </Grid>
          </View>
        );
      })}
      {!shown.length ? (
        <Text style={[styles.hint, { color: p.muted }]}>
          맞는 증상이 없어요. 다른 말로 찾아보거나, “셋업 전 상태 점검”부터 해 보세요.
        </Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  search: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
  group: { fontSize: 18, fontWeight: '800', marginTop: 8 },
  card: { borderWidth: 1, borderRadius: 16, padding: 14, gap: 8, flexGrow: 1 },
  title: { fontSize: 16, fontWeight: '700', lineHeight: 22 },
  hint: { fontSize: 14, lineHeight: 20 },
  order: { fontSize: 12, fontWeight: '700', marginTop: 2 },
  guide: { flexDirection: 'row', alignItems: 'center', gap: 10, borderTopWidth: 1, paddingTop: 8 },
  num: { fontSize: 16, fontWeight: '800', width: 18 },
  guideTitle: { fontSize: 15, fontWeight: '600' },
  level: { fontSize: 12 },
});
