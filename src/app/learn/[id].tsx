import { Stack, useLocalSearchParams } from 'expo-router';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { getArticle } from '@/content/learn';
import { Illustration } from '@/illustrations';
import { Callout } from '@/ui/callout';
import { Card, H2 } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

/** 기초 지식 글 */
export default function ArticleScreen() {
  const p = usePalette();
  const { id } = useLocalSearchParams<{ id: string }>();
  const a = getArticle(id);
  if (!a) return <Text style={{ color: p.text, padding: 16 }}>글을 찾을 수 없어요.</Text>;

  return (
    <>
      <Stack.Screen options={{ title: a.title }} />
      <ScrollView contentContainerStyle={styles.page}>
        <Text style={[styles.summary, { color: p.text }]}>{a.summary}</Text>
        {a.sections.map((s) => (
          <View key={s.heading} style={styles.section}>
            <H2>{s.heading}</H2>
            {s.image ? <Illustration name={s.image} /> : null}
            {s.paragraphs?.map((t) => (
              <Text key={t} style={[styles.para, { color: p.text }]}>
                {t}
              </Text>
            ))}
            {s.items?.length ? (
              <Card>
                {s.items.map((it, i) => (
                  <View key={it.term} style={[styles.item, i > 0 && { borderTopWidth: 1, borderTopColor: p.border }]}>
                    <Text style={[styles.term, { color: p.text }]}>{it.term}</Text>
                    <Text style={[styles.desc, { color: p.muted }]}>{it.desc}</Text>
                  </View>
                ))}
              </Card>
            ) : null}
            {s.bullets?.map((t) => (
              <Text key={t} style={[styles.para, { color: p.text }]}>
                • {t}
              </Text>
            ))}
            {s.tip ? <Callout kind="tip">{s.tip}</Callout> : null}
            {s.caution ? <Callout kind="caution">{s.caution}</Callout> : null}
          </View>
        ))}
        {a.sources.length ? (
          <View style={styles.sources}>
            <Text style={[styles.sourceHead, { color: p.muted }]}>참고 자료</Text>
            {a.sources.map((s) =>
              s.url ? (
                <Pressable key={s.title} onPress={() => Linking.openURL(s.url!)}>
                  <Text style={[styles.sourceItem, { color: p.accent }]}>· {s.title}</Text>
                </Pressable>
              ) : (
                <Text key={s.title} style={[styles.sourceItem, { color: p.muted }]}>
                  · {s.title}
                </Text>
              ),
            )}
          </View>
        ) : null}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 20, paddingBottom: 48 },
  summary: { fontSize: 17, lineHeight: 26 },
  section: { gap: 10 },
  para: { fontSize: 16, lineHeight: 25 },
  item: { paddingVertical: 10, gap: 4 },
  term: { fontSize: 16, fontWeight: '700' },
  desc: { fontSize: 15, lineHeight: 22 },
  sources: { gap: 6, marginTop: 8 },
  sourceHead: { fontSize: 13, fontWeight: '700' },
  sourceItem: { fontSize: 13, lineHeight: 19 },
});
