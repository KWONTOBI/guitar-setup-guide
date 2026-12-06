import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { getGuide, instrumentLabel, levels } from '@/content';
import { choicesFor, type Selections } from '@/content/resolve';
import { useInstrument } from '@/state/instrument';
import { useOwned } from '@/state/owned';
import { Callout } from '@/ui/callout';
import { Card, H2, VideoCard } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

export default function GuideOverview() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const guide = getGuide(id);
  const p = usePalette();
  const { instrument } = useInstrument();
  const [sel, setSel] = useState<Selections>({});
  const owned = useOwned();

  if (!guide) {
    return <Text style={{ color: p.text, padding: 16 }}>가이드를 찾을 수 없습니다.</Text>;
  }

  const choices = choicesFor(guide, instrument);
  const ready = choices.every((c) => sel[c.id]);
  const level = levels.find((l) => l.level === guide.level);
  const shop = guide.level === 4;
  const missing = guide.tools.essential.map((t) => t.name).filter((n) => !owned.includes(n));
  const lacks = (n: string) => !shop && owned.length > 0 && !owned.includes(n);

  return (
    <>
      <Stack.Screen options={{ title: guide.title }} />
      <ScrollView contentContainerStyle={styles.page}>
        <Text style={[styles.summary, { color: p.text }]}>{guide.summary}</Text>
        <Text style={[styles.meta, { color: p.muted }]}>
          {level?.title} · 약 {guide.minutes}분 · {instrumentLabel[instrument]}
        </Text>

        {guide.when?.length ? (
          <>
            <H2>{shop ? '이런 증상이라면' : '이럴 때 하세요'}</H2>
            <Card>
              {guide.when.map((w) => (
                <Text key={w} style={[styles.item, { color: p.text }]}>
                  • {w}
                </Text>
              ))}
            </Card>
          </>
        ) : null}

        {guide.id === 'intonation' ? (
          <Pressable onPress={() => router.push('/intonation')} style={[styles.helper, { borderColor: p.accent, backgroundColor: p.card }]}>
            <Text style={{ color: p.accent, fontWeight: '800', fontSize: 16 }}>🎯 인토네이션 도우미 열기</Text>
            <Text style={{ color: p.muted, fontSize: 13 }}>튜너 대신 앱이 줄마다 개방현과 12프렛을 비교해 새들 방향을 알려 줘요</Text>
          </Pressable>
        ) : null}

        <H2>{shop ? '직접 확인할 때 필요한 것' : '필수 공구'}</H2>
        {!shop ? (
          <Pressable onPress={() => router.push('/tools')}>
            <Text style={{ color: missing.length && owned.length ? p.cautionText : p.muted, fontSize: 14 }}>
              {owned.length
                ? missing.length
                  ? `없는 공구가 ${missing.length}개 있어요: ${missing.join(', ')}. 공구 모음에서 체크 →`
                  : '필수 공구가 모두 있어요.'
                : '공구 모음에서 가진 공구를 체크하면 없는 것만 알려 드려요 →'}
            </Text>
          </Pressable>
        ) : null}
        <Card>
          {guide.tools.essential.map((t) => (
            <View key={t.name} style={styles.toolRow}>
              <Text style={[styles.toolName, { color: lacks(t.name) ? p.cautionText : p.text }]}>
                {lacks(t.name) ? '✗' : '✔︎'} {t.name}
                {lacks(t.name) ? <Text style={{ fontSize: 13 }}>  (없음)</Text> : null}
              </Text>
              {t.note ? <Text style={[styles.toolNote, { color: p.muted }]}>{t.note}</Text> : null}
            </View>
          ))}
        </Card>

        {guide.tools.upgrade?.length ? (
          <>
            <H2>{shop ? '수리점에서 쓰는 공구' : '있으면 더 편하고 정확해요'}</H2>
            <Card>
              {guide.tools.upgrade.map((t) => (
                <View key={t.name} style={styles.toolRow}>
                  <Text style={[styles.toolName, { color: p.text }]}>＋ {t.name}</Text>
                  {t.note ? <Text style={[styles.toolNote, { color: p.muted }]}>{t.note}</Text> : null}
                </View>
              ))}
            </Card>
          </>
        ) : null}

        <H2>{shop ? '먼저 알아 두기' : '시작 전에 꼭 읽기'}</H2>
        {guide.beforeYouStart.map((w) => (
          <Callout key={w} kind="caution">
            {w}
          </Callout>
        ))}

        {guide.whenToStop?.length ? (
          <>
            <H2>{shop ? '이럴 땐 바로 맡기세요' : '이럴 땐 멈추고 수리점에 맡기세요'}</H2>
            <Card>
              {guide.whenToStop.map((s) => (
                <Text key={s} style={[styles.item, { color: p.text }]}>
                  🛑 {s}
                </Text>
              ))}
            </Card>
          </>
        ) : null}

        {guide.videos?.length ? (
          <>
            <H2>참고 영상</H2>
            <Text style={{ color: p.muted, fontSize: 13 }}>📶 영상만 인터넷이 필요해요. 위의 설명과 단계별 가이드는 인터넷 없이도 볼 수 있어요.</Text>
            {guide.videos.map((v) => (
              <VideoCard key={v.youtubeId} v={v} />
            ))}
          </>
        ) : null}

        {choices.map((c) => (
          <View key={c.id} style={styles.choice}>
            <H2>{c.question}</H2>
            {c.options.map((o) => {
              const on = sel[c.id] === o.id;
              return (
                <Pressable
                  key={o.id}
                  onPress={() => setSel({ ...sel, [c.id]: o.id })}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: on }}
                  style={[
                    styles.option,
                    { borderColor: on ? p.accent : p.border, backgroundColor: p.card },
                    on && { borderWidth: 2 },
                  ]}>
                  <Text style={[styles.optionLabel, { color: p.text }]}>
                    {on ? '◉ ' : '○ '}
                    {o.label}
                  </Text>
                  {o.hint ? <Text style={[styles.toolNote, { color: p.muted }]}>{o.hint}</Text> : null}
                </Pressable>
              );
            })}
          </View>
        ))}

        <Pressable
          disabled={!ready}
          onPress={() =>
            router.push({ pathname: '/step/[id]', params: { id: guide.id, sel: JSON.stringify(sel) } })
          }
          style={[styles.start, { backgroundColor: p.accent, opacity: ready ? 1 : 0.4 }]}>
          <Text style={[styles.startText, { color: p.accentText }]}>
            {ready ? (shop ? '단계별로 보기' : '시작하기') : '위에서 종류를 골라 주세요'}
          </Text>
        </Pressable>

        {guide.sources?.length ? (
          <View style={styles.sources}>
            <Text style={[styles.sourceHead, { color: p.muted }]}>참고 자료</Text>
            {guide.sources.map((s) => (
              <Text key={s.title} style={[styles.sourceItem, { color: p.muted }]}>
                · {s.title}
              </Text>
            ))}
          </View>
        ) : null}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 12, paddingBottom: 48 },
  summary: { fontSize: 17, lineHeight: 25 },
  meta: { fontSize: 14 },
  item: { fontSize: 15, lineHeight: 22 },
  toolRow: { gap: 2 },
  helper: { borderWidth: 1.5, borderRadius: 14, padding: 14, gap: 4 },
  toolName: { fontSize: 16 },
  toolNote: { fontSize: 14, lineHeight: 20, marginLeft: 18 },
  choice: { gap: 8 },
  option: { borderWidth: 1, borderRadius: 12, padding: 12, gap: 2 },
  optionLabel: { fontSize: 16, fontWeight: '600' },
  start: { marginTop: 20, borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  startText: { fontSize: 18, fontWeight: '700' },
  sources: { marginTop: 16, gap: 2 },
  sourceHead: { fontSize: 13, fontWeight: '700' },
  sourceItem: { fontSize: 12, lineHeight: 18 },
});
