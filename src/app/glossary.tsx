import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { glossary, termGroups } from '@/content/glossary';
import { articles } from '@/content/learn';
import { Illustration } from '@/illustrations';
import { Grid, usePageWidth } from '@/ui/layout';
import { H2 } from '@/ui/parts';
import { TermArt, termIllustrations } from '@/ui/termArt';
import { usePalette } from '@/ui/theme';

/** 용어 사전 */
export default function Glossary() {
  const p = usePalette();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const query = q.trim().replace(/\s+/g, '').toLowerCase();
  const hit = (t: (typeof glossary)[number]) =>
    !query || [t.term, ...(t.aka ?? []), t.desc].some((x) => x.replace(/\s+/g, '').toLowerCase().includes(query));
  const shown = glossary.filter(hit);
  const pageWidth = usePageWidth();

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]} keyboardShouldPersistTaps="handled">
      <TextInput
        value={q}
        onChangeText={setQ}
        placeholder="예: 새들, 험, 액션"
        placeholderTextColor={p.muted}
        style={[styles.search, { color: p.text, backgroundColor: p.card, borderColor: p.border }]}
        accessibilityLabel="용어 검색"
        clearButtonMode="while-editing"
      />

      {termGroups.map((g) => {
        const list = shown.filter((t) => t.group === g);
        if (!list.length) return null;
        return (
          <View key={g} style={{ gap: 8 }}>
            <H2>{g}</H2>
            <Grid max={2} gap={8}>
              {list.map((t) => {
                const a = t.article ? articles.find((x) => x.id === t.article) : undefined;
                return (
                  <View key={t.term} style={[styles.card, { backgroundColor: p.card, borderColor: p.border }]}>
                    <View style={styles.row}>
                      <View style={styles.art}>
                        <TermArt term={t.term} />
                      </View>
                      <View style={{ flex: 1, gap: 4 }}>
                        <Text style={[styles.term, { color: p.text }]}>
                          {t.term}
                          {t.aka?.length ? <Text style={[styles.aka, { color: p.muted }]}>{`  ${t.aka.join(' · ')}`}</Text> : null}
                        </Text>
                        <Text style={[styles.desc, { color: p.text }]}>{t.desc}</Text>
                      </View>
                    </View>
                    {termIllustrations[t.term] ? (
                      <Pressable onPress={() => setOpen(open === t.term ? null : t.term)}>
                        <Text style={{ color: p.accent, fontWeight: '700', fontSize: 13 }}>{open === t.term ? '그림 접기' : '🖼️ 자세한 그림 보기'}</Text>
                      </Pressable>
                    ) : null}
                    {open === t.term && termIllustrations[t.term] ? <Illustration name={termIllustrations[t.term]} /> : null}
                    {a ? (
                      <Pressable onPress={() => router.push({ pathname: '/learn/[id]', params: { id: a.id } })}>
                        <Text style={{ color: p.accent, fontWeight: '700', fontSize: 13 }}>{`${a.icon} ${a.title} 읽기 →`}</Text>
                      </Pressable>
                    ) : null}
                  </View>
                );
              })}
            </Grid>
          </View>
        );
      })}
      {!shown.length ? <Text style={{ color: p.muted }}>찾는 용어가 없어요. 비슷한 다른 말로 찾아보세요.</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  search: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
  card: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 8, flexGrow: 1 },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  art: { width: 96, alignItems: 'center' },
  term: { fontSize: 16, fontWeight: '800' },
  aka: { fontSize: 13, fontWeight: '400' },
  desc: { fontSize: 15, lineHeight: 22 },
});
