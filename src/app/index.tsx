import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { difficultyLabel, guides, instrumentLabel } from '@/content';
import { usePalette } from '@/ui/theme';

export default function GuideList() {
  const p = usePalette();
  return (
    <FlatList
      data={guides}
      keyExtractor={(g) => g.id}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <Text style={[styles.intro, { color: p.muted }]}>
          내 악기를 처음 직접 셋업해 보는 분을 위한 단계별 가이드입니다. 위에서부터 순서대로 해 보세요.
        </Text>
      }
      renderItem={({ item, index }) => (
        <Pressable
          onPress={() => router.push({ pathname: '/guide/[id]', params: { id: item.id } })}
          style={[styles.card, { backgroundColor: p.card, borderColor: p.border }]}>
          <Text style={[styles.order, { color: p.accent }]}>STEP {index + 1}</Text>
          <Text style={[styles.title, { color: p.text }]}>{item.title}</Text>
          <Text style={[styles.summary, { color: p.muted }]}>{item.summary}</Text>
          <View style={styles.meta}>
            <Text style={[styles.metaText, { color: p.muted }]}>
              {difficultyLabel[item.difficulty]} · 약 {item.minutes}분 ·{' '}
              {item.instruments.map((i) => instrumentLabel[i]).join(', ')}
            </Text>
          </View>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 12 },
  intro: { fontSize: 15, lineHeight: 22, marginBottom: 4 },
  card: { borderWidth: 1, borderRadius: 16, padding: 16, gap: 6 },
  order: { fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  title: { fontSize: 20, fontWeight: '700' },
  summary: { fontSize: 15, lineHeight: 21 },
  meta: { marginTop: 4 },
  metaText: { fontSize: 13 },
});
