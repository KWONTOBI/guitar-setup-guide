import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { glossary, termGroups } from '@/content/glossary';
import { articles } from '@/content/learn';
import { H2 } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

/** 용어 사전 */
export default function Glossary() {
  const p = usePalette();
  const [q, setQ] = useState('');
  const query = q.trim().replace(/\s+/g, '').toLowerCase();
  const hit = (t: (typeof glossary)[number]) =>
    !query || [t.term, ...(t.aka ?? []), t.desc].some((x) => x.replace(/\s+/g, '').toLowerCase().includes(query));
  const shown = glossary.filter(hit);

  return (
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
      <TextInput
        value={q}
        onChangeText={setQ}
        placeholder="예: 새들, 험, 액션"
        placeholderTextColor={p.muted}
        style={[styles.search, { color: p.text, backgroundColor: p.card, borderColor: p.border }]}
        accessibilityLabel="용어 검색"
        clearButtonMode="while-editing"
      />
      <Pressable onPress={() => router.push('/quiz')} style={[styles.quiz, { borderColor: p.accent, backgroundColor: p.card }]}>
        <Text style={{ color: p.accent, fontWeight: '800', fontSize: 16 }}>🧠 용어 퀴즈 풀기</Text>
        <Text style={{ color: p.muted, fontSize: 13 }}>10문제, 1분이면 끝나요</Text>
      </Pressable>

      {termGroups.map((g) => {
        const list = shown.filter((t) => t.group === g);
        if (!list.length) return null;
        return (
          <View key={g} style={{ gap: 8 }}>
            <H2>{g}</H2>
            {list.map((t) => {
              const a = t.article ? articles.find((x) => x.id === t.article) : undefined;
              return (
                <View key={t.term} style={[styles.card, { backgroundColor: p.card, borderColor: p.border }]}>
                  <Text style={[styles.term, { color: p.text }]}>
                    {t.term}
                    {t.aka?.length ? <Text style={[styles.aka, { color: p.muted }]}>{`  ${t.aka.join(' · ')}`}</Text> : null}
                  </Text>
                  <Text style={[styles.desc, { color: p.text }]}>{t.desc}</Text>
                  {a ? (
                    <Pressable onPress={() => router.push({ pathname: '/learn/[id]', params: { id: a.id } })}>
                      <Text style={{ color: p.accent, fontWeight: '700', fontSize: 13 }}>{`${a.icon} ${a.title} 읽기 →`}</Text>
                    </Pressable>
                  ) : null}
                </View>
              );
            })}
          </View>
        );
      })}
      {!shown.length ? <Text style={{ color: p.muted }}>찾는 용어가 없어요. 다른 말로 찾아보세요.</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 12, paddingBottom: 48 },
  search: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
  quiz: { borderWidth: 1.5, borderRadius: 14, padding: 14, gap: 2 },
  card: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 4 },
  term: { fontSize: 16, fontWeight: '800' },
  aka: { fontSize: 13, fontWeight: '400' },
  desc: { fontSize: 15, lineHeight: 22 },
});
