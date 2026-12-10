import { router, type Href } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { guides, levels } from '@/content';
import { course } from '@/content/course';
import { articles } from '@/content/learn';
import { useCourse } from '@/state/course';
import { useInstrument } from '@/state/instrument';
import { Columns, Grid, usePageWidth } from '@/ui/layout';
import { InstrumentToggle } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

type Shortcut = { icon: string; label: string; href: Href };

const groups: { title: string; items: Shortcut[] }[] = [
  {
    title: '내 기타',
    items: [
      { icon: '🎸', label: '내 기타 노트', href: '/my' },
      { icon: '🗺️', label: '셋업 순서', href: '/setup' },
      { icon: '🔎', label: '내 기타 알아보기', href: '/identify' },
    ],
  },
  {
    title: '도구',
    items: [
      { icon: '🎵', label: '튜너', href: '/tuner' },
      { icon: '🎯', label: '인토네이션', href: '/intonation' },
      { icon: '📏', label: '사진으로 재기', href: '/measure' },
      { icon: '🧮', label: '줄 장력', href: '/string-calc' },
      { icon: '⏱️', label: '메트로놈', href: '/metronome' },
      { icon: '✅', label: '1분 점검', href: '/check' },
    ],
  },
  {
    title: '알아 두기',
    items: [
      { icon: '📚', label: '용어 사전', href: '/glossary' },
      { icon: '🛒', label: '중고 체크', href: '/learn/used-guitar' },
      { icon: '💧', label: '습도 관리', href: '/care' },
      { icon: '🧰', label: '공구 모음', href: '/tools' },
      { icon: '🏭', label: '브랜드별\n출고 세팅 스펙', href: '/specs' },
      { icon: '🌟', label: '아티스트', href: '/artists' },
    ],
  },
];

function CourseCard() {
  const p = usePalette();
  const done = useCourse();
  const next = course.findIndex((_, i) => !done.includes(i));
  return (
    <Pressable onPress={() => router.push('/course')} style={[styles.learn, { backgroundColor: p.card, borderColor: p.accent }]}>
      <Text style={[styles.searchText, { color: p.text }]}>{`🗓️  초보 30일 코스 · ${done.length}/30`}</Text>
      <Text style={[styles.searchSub, { color: p.muted }]}>
        {next === -1 ? '30일을 모두 끝냈어요!' : `${next + 1}일 차: ${course[next].title}`}
      </Text>
    </Pressable>
  );
}

export default function Home() {
  const p = usePalette();
  const { instrument } = useInstrument();
  const visible = guides.filter((g) => g.instruments.includes(instrument));

  const pageWidth = usePageWidth();

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
      <Columns weights={[2, 3]}>
        <View style={styles.column}>
          <Text style={[styles.intro, { color: p.muted }]}>
            내 악기를 처음 직접 셋업해 보는 분을 위한 단계별 가이드. 레벨 1부터 순서대로 해 보세요.
          </Text>

          <Pressable
            onPress={() => router.push('/symptoms')}
            accessibilityRole="search"
            style={[styles.searchBar, { backgroundColor: p.card, borderColor: p.accent }]}>
            <Text style={[styles.searchText, { color: p.text }]}>🔍  어디가 이상한가요?</Text>
            <Text style={[styles.searchSub, { color: p.muted }]}>버징, 튜닝, 잡음처럼 증상으로 찾기</Text>
          </Pressable>

          <InstrumentToggle />

          <CourseCard />

          {groups.map((g) => (
            <View key={g.title} style={{ gap: 8 }}>
              <Text style={[styles.groupTitle, { color: p.muted }]}>{g.title}</Text>
              <View style={styles.shortcuts}>
                {g.items.map((s) => (
                  <Pressable
                    key={s.label}
                    onPress={() => router.push(s.href)}
                    style={[styles.shortcut, { backgroundColor: p.card, borderColor: p.border }]}>
                    <Text style={styles.shortcutIcon}>{s.icon}</Text>
                    <Text style={[styles.shortcutLabel, { color: p.text }]}>{s.label}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}

          {articles.length ? (
            <Pressable
              onPress={() => router.push('/learn')}
              style={[styles.learn, { backgroundColor: p.card, borderColor: p.border }]}>
              <Text style={[styles.searchText, { color: p.text }]}>📖  기초 지식</Text>
              <Text style={[styles.searchSub, { color: p.muted }]}>모델 이야기 · 줄 고르기 · 픽업 · 포텐 · 셀렉터 · 실수 모음 · 중고 구매 · 이동 · 속설</Text>
            </Pressable>
          ) : null}
        </View>

        <View style={styles.column}>
          {levels.map((lv) => {
            const list = visible.filter((g) => g.level === lv.level);
            return (
              <View key={lv.level} style={styles.section}>
                <Text style={[styles.levelTitle, { color: p.text }]}>{lv.title}</Text>
                <Text style={[styles.levelDesc, { color: p.muted }]}>{lv.desc}</Text>
                <Grid max={2} gap={10}>
                  {list.map((g) => (
                    <Pressable
                      key={g.id}
                      onPress={() => router.push({ pathname: '/guide/[id]', params: { id: g.id } })}
                      style={[styles.card, { backgroundColor: p.card, borderColor: p.border }]}>
                      <Text style={[styles.title, { color: p.text }]}>{g.title}</Text>
                      <Text style={[styles.summary, { color: p.muted }]}>{g.summary}</Text>
                      <Text style={[styles.meta, { color: p.muted }]}>
                        약 {g.minutes}분{g.level === 4 ? '' : ` · 필수 공구 ${g.tools.essential.length}개`}
                        {g.videos?.length ? ` · 영상 ${g.videos.length}` : ''}
                      </Text>
                    </Pressable>
                  ))}
                </Grid>
              </View>
            );
          })}
        </View>
      </Columns>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  column: { gap: 12 },
  intro: { fontSize: 15, lineHeight: 22 },
  learn: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 4 },
  groupTitle: { fontSize: 13, fontWeight: '800' },
  shortcuts: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  shortcut: { flexBasis: '30%', flexGrow: 1, borderWidth: 1, borderRadius: 14, paddingVertical: 14, alignItems: 'center', gap: 4 },
  shortcutIcon: { fontSize: 22 },
  shortcutLabel: { fontSize: 13, fontWeight: '700', textAlign: 'center', paddingHorizontal: 6 },
  searchBar: { borderWidth: 1.5, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14, gap: 2 },
  searchText: { fontSize: 17, fontWeight: '700' },
  searchSub: { fontSize: 13 },
  section: { gap: 10, marginTop: 10 },
  levelTitle: { fontSize: 19, fontWeight: '800' },
  levelDesc: { fontSize: 14, marginTop: -6 },
  card: { flexGrow: 1, borderWidth: 1, borderRadius: 16, padding: 16, gap: 6 },
  title: { fontSize: 18, fontWeight: '700' },
  summary: { fontSize: 15, lineHeight: 21 },
  meta: { fontSize: 13, marginTop: 2 },
});
