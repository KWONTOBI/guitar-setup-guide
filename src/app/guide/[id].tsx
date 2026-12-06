import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { difficultyLabel, getGuide } from '@/content';
import { Callout } from '@/ui/callout';
import { usePalette } from '@/ui/theme';

export default function GuideOverview() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const guide = getGuide(id);
  const p = usePalette();

  if (!guide) {
    return <Text style={{ color: p.text, padding: 16 }}>가이드를 찾을 수 없습니다.</Text>;
  }

  return (
    <>
      <Stack.Screen options={{ title: guide.title }} />
      <ScrollView contentContainerStyle={styles.page}>
        <Text style={[styles.summary, { color: p.text }]}>{guide.summary}</Text>
        <Text style={[styles.meta, { color: p.muted }]}>
          난이도 {difficultyLabel[guide.difficulty]} · 약 {guide.minutes}분 · {guide.steps.length}단계
        </Text>

        <Text style={[styles.h2, { color: p.text }]}>준비물</Text>
        <View style={[styles.card, { backgroundColor: p.card, borderColor: p.border }]}>
          {guide.tools.map((t) => (
            <View key={t.name} style={styles.toolRow}>
              <Text style={[styles.toolName, { color: p.text }]}>
                • {t.name}
                {t.optional ? <Text style={{ color: p.muted }}> (있으면 좋음)</Text> : null}
              </Text>
              {t.alternative ? (
                <Text style={[styles.toolAlt, { color: p.muted }]}>{t.alternative}</Text>
              ) : null}
            </View>
          ))}
        </View>

        <Text style={[styles.h2, { color: p.text }]}>시작 전에 꼭 읽기</Text>
        {guide.beforeYouStart.map((w) => (
          <Callout key={w} kind="caution">
            {w}
          </Callout>
        ))}

        {guide.whenToStop?.length ? (
          <>
            <Text style={[styles.h2, { color: p.text }]}>이럴 땐 멈추고 수리점에 맡기세요</Text>
            <View style={[styles.card, { backgroundColor: p.card, borderColor: p.border }]}>
              {guide.whenToStop.map((s) => (
                <Text key={s} style={[styles.stopItem, { color: p.text }]}>
                  • {s}
                </Text>
              ))}
            </View>
          </>
        ) : null}

        <Pressable
          onPress={() => router.push({ pathname: '/step/[id]', params: { id: guide.id } })}
          style={[styles.start, { backgroundColor: p.accent }]}>
          <Text style={[styles.startText, { color: p.accentText }]}>시작하기</Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 12, paddingBottom: 48 },
  summary: { fontSize: 17, lineHeight: 25 },
  meta: { fontSize: 14 },
  h2: { fontSize: 18, fontWeight: '700', marginTop: 12 },
  card: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 10 },
  toolRow: { gap: 2 },
  toolName: { fontSize: 16 },
  toolAlt: { fontSize: 14, marginLeft: 14 },
  stopItem: { fontSize: 15, lineHeight: 22 },
  start: { marginTop: 20, borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  startText: { fontSize: 18, fontWeight: '700' },
});
