import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { artistSetups, type ArtistSetup } from '@/content/references';
import { useInstrument } from '@/state/instrument';
import { Callout } from '@/ui/callout';
import { Grid, usePageWidth } from '@/ui/layout';
import { Card, InstrumentToggle } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

const fields: { key: keyof ArtistSetup; label: string }[] = [
  { key: 'stringGauge', label: '줄 굵기' },
  { key: 'tuning', label: '튜닝' },
  { key: 'action', label: '줄 높이' },
  { key: 'neckRelief', label: '넥 휨' },
  { key: 'fretSize', label: '프렛' },
  { key: 'tremoloSetup', label: '트레몰로' },
  { key: 'pickupHeight', label: '픽업 높이' },
  { key: 'nutOrOther', label: '너트·개조' },
  { key: 'otherNotes', label: '메모' },
];

function ArtistCard({ a }: { a: ArtistSetup }) {
  const p = usePalette();
  const [open, setOpen] = useState(false);
  return (
    <Card fill>
      <View style={styles.head}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.name, { color: p.text }]}>{a.name}</Text>
          {a.mainInstrument ? <Text style={[styles.small, { color: p.muted }]}>{a.mainInstrument}</Text> : null}
        </View>
        <Text
          style={[
            styles.badge,
            a.confidence === 'high'
              ? { backgroundColor: p.tipBg, color: p.tipText }
              : { backgroundColor: p.checkBg, color: p.checkText },
          ]}>
          {a.confidence === 'high' ? '본인·테크 증언' : '신뢰할 만한 2차 자료'}
        </Text>
      </View>
      <Text style={[styles.summary, { color: p.text }]}>{a.summaryKo}</Text>
      {a.stringGauge ? (
        <Text style={[styles.small, { color: p.muted }]} numberOfLines={open ? undefined : 2}>
          줄: {a.stringGauge}
        </Text>
      ) : null}

      <Pressable onPress={() => setOpen(!open)}>
        <Text style={[styles.more, { color: p.accent }]}>{open ? '▲ 접기' : '▼ 자세히 (설명·출처)'}</Text>
      </Pressable>
      {open ? (
        <View style={styles.detail}>
          {fields
            .filter((f) => f.key !== 'stringGauge' && a[f.key])
            .map((f) => (
              <View key={f.key} style={styles.row}>
                <Text style={[styles.label, { color: p.muted }]}>{f.label}</Text>
                <Text style={[styles.small, { color: p.text, flex: 1 }]}>{String(a[f.key])}</Text>
              </View>
            ))}
          <Text style={[styles.label, { color: p.muted, width: undefined, marginTop: 4 }]}>출처</Text>
          {a.sources.map((s) => (
            <Pressable key={s.title} onPress={() => s.url && Linking.openURL(s.url)} style={{ gap: 2 }}>
              <Text style={[styles.link, { color: p.accent }]}>
                🔗 {s.title}
              </Text>
              {s.quoteOrParaphrase ? (
                <Text style={[styles.quote, { color: p.muted }]}>{s.quoteOrParaphrase}</Text>
              ) : null}
            </Pressable>
          ))}
        </View>
      ) : null}
    </Card>
  );
}

export default function Artists() {
  const p = usePalette();
  const { instrument } = useInstrument();
  const kind = instrument === 'bass' ? 'bass' : 'guitar';
  const list = artistSetups.filter((a) => a.instrument === kind);
  const pageWidth = usePageWidth();

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
      <Text style={[styles.intro, { color: p.muted }]}>
        유명 연주자들이 실제로 쓴 셋업이에요. 본인 인터뷰, 기타 테크(연주자의 악기를 전담해서 관리하는 기술자)의 증언, 시그니처 모델 사양처럼 출처가 있는 내용만 담았어요.
      </Text>
      <InstrumentToggle />
      <Callout kind="tip">
        따라 하기 전에: 아티스트 셋업은 그 사람의 손과 음악에 맞춘 것이에요. 굵은 줄이나 높은 줄 높이(액션)는 처음 치는 손에 많이 아플 수 있으니, 한 번에 한 가지씩만 바꿔 보세요. 줄 굵기를 바꾸면 넥 휨과 줄 높이도 다시 맞춰야 해요.
      </Callout>
      <Grid max={2}>
        {list.map((a) => (
          <ArtistCard key={a.id} a={a} />
        ))}
      </Grid>
      <Text style={[styles.foot, { color: p.muted }]}>
        자료마다 값이 다른 경우에는 두 값을 함께 적었어요.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  intro: { fontSize: 15, lineHeight: 22 },
  head: { flexDirection: 'row', gap: 8, alignItems: 'flex-start' },
  name: { fontSize: 18, fontWeight: '800' },
  badge: { fontSize: 11, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, overflow: 'hidden' },
  summary: { fontSize: 15, lineHeight: 22 },
  small: { fontSize: 13, lineHeight: 19 },
  more: { fontSize: 14, fontWeight: '700', paddingTop: 2 },
  detail: { gap: 8 },
  row: { flexDirection: 'row', gap: 10 },
  label: { width: 72, fontSize: 13, fontWeight: '700' },
  link: { fontSize: 13, fontWeight: '600' },
  quote: { fontSize: 12, lineHeight: 18, fontStyle: 'italic', marginLeft: 16 },
  foot: { fontSize: 12, lineHeight: 18, marginTop: 8 },
});
