import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { getGuide } from '@/content';
import { families } from '@/content/identify';
import { useInstrument } from '@/state/instrument';
import { Button } from '@/ui/form';
import { Card, H2, InstrumentToggle } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

/** 내 기타 알아보기 */
export default function Identify() {
  const p = usePalette();
  const { instrument } = useInstrument();
  const [pick, setPick] = useState<string | null>(null);
  const list = families.filter((f) => f.instrument === instrument);
  const f = list.find((x) => x.id === pick);

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={[styles.intro, { color: p.muted }]}>
        내 기타와 가장 닮은 모양을 골라 보세요. 브랜드가 달라도 같은 계열이면 구조가 비슷해서, 셋업할 때 알아 둘 점도 비슷해요.
      </Text>
      <InstrumentToggle />
      {list.map((x) => {
        const on = x.id === pick;
        return (
          <Pressable
            key={x.id}
            onPress={() => setPick(on ? null : x.id)}
            style={[styles.card, { backgroundColor: on ? p.checkBg : p.card, borderColor: on ? p.accent : p.border }, on && { borderWidth: 2 }]}
            accessibilityRole="radio"
            accessibilityState={{ selected: on }}>
            <Text style={[styles.name, { color: p.text }]}>{x.name}</Text>
            <Text style={[styles.looks, { color: p.muted }]}>{x.looks}</Text>
          </Pressable>
        );
      })}

      {f ? (
        <>
          <H2>{`${f.name}이라면`}</H2>
          <Card>
            {[
              ['스케일', f.scale],
              ['넥 연결', f.neck],
            ].map(([k, v]) => (
              <View key={k} style={styles.row}>
                <Text style={[styles.k, { color: p.muted }]}>{k}</Text>
                <Text style={[styles.v, { color: p.text }]}>{v}</Text>
              </View>
            ))}
            {f.notes.map((n) => (
              <Text key={n} style={[styles.note, { color: p.text }]}>
                • {n}
              </Text>
            ))}
          </Card>
          <H2>먼저 보면 좋은 가이드</H2>
          {f.guides.map((id) => {
            const g = getGuide(id);
            return g ? (
              <Pressable
                key={id}
                onPress={() => router.push({ pathname: '/guide/[id]', params: { id } })}
                style={[styles.link, { borderColor: p.border, backgroundColor: p.card }]}>
                <Text style={{ color: p.text, fontWeight: '700', flex: 1 }}>{g.title}</Text>
                <Text style={{ color: p.accent, fontSize: 18 }}>›</Text>
              </Pressable>
            ) : null;
          })}
          <Button
            label="이 기타를 내 기타 노트에 등록"
            onPress={() => router.push({ pathname: '/my/edit', params: { kind: f.instrument, bridge: f.bridge ?? '', memo: f.name } })}
          />
          <Button kind="secondary" label="브랜드별 공장 출고 수치 보기" onPress={() => router.push('/specs')} />
        </>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 12, paddingBottom: 48 },
  intro: { fontSize: 15, lineHeight: 22 },
  card: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 4 },
  name: { fontSize: 16, fontWeight: '800' },
  looks: { fontSize: 14, lineHeight: 20 },
  row: { flexDirection: 'row', gap: 10 },
  k: { width: 64, fontSize: 13, paddingTop: 2 },
  v: { flex: 1, fontSize: 15, fontWeight: '600' },
  note: { fontSize: 14, lineHeight: 21 },
  link: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 12, padding: 14 },
});
