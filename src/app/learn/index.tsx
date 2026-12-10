import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { articles } from '@/content/learn';
import { Grid, usePageWidth } from '@/ui/layout';
import { usePalette } from '@/ui/theme';

/** 기초 지식 목록 */
export default function Learn() {
  const p = usePalette();
  const pageWidth = usePageWidth();
  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
      <Text style={[styles.intro, { color: p.muted }]}>
        셋업을 하다 보면 궁금해지는 것들. 내 악기가 왜 그렇게 생겼는지, 노브와 스위치 안에서 무슨 일이 일어나는지 알고 나면 조정이 훨씬 쉬워져요.
      </Text>
      <Grid max={3}>
        {articles.map((a) => (
          <Pressable
            key={a.id}
            onPress={() => router.push({ pathname: '/learn/[id]', params: { id: a.id } })}
            style={[styles.card, { backgroundColor: p.card, borderColor: p.border }]}>
            <Text style={[styles.title, { color: p.text }]}>
              {a.icon}  {a.title}
            </Text>
            <Text style={[styles.summary, { color: p.muted }]}>{a.summary}</Text>
          </Pressable>
        ))}
      </Grid>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  intro: { fontSize: 15, lineHeight: 22 },
  card: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 6, flexGrow: 1 },
  title: { fontSize: 18, fontWeight: '800' },
  summary: { fontSize: 15, lineHeight: 22 },
});
