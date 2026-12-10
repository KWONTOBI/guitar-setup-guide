import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { getGuide, instrumentLabel, levels } from '@/content';
import { pickupMethod, pickupSpecs } from '@/content/pickupSpecs';
import { choicesFor, type Selections } from '@/content/resolve';
import { toolInfo } from '@/content/toolCatalog';
import { useInstrument } from '@/state/instrument';
import { useOwned } from '@/state/owned';
import { Callout } from '@/ui/callout';
import { Columns, usePageWidth, useWide } from '@/ui/layout';
import { Card, H2, VideoCard } from '@/ui/parts';
import { usePalette } from '@/ui/theme';
import { ToolIcon } from '@/ui/toolIcon';

export default function GuideOverview() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const guide = getGuide(id);
  const p = usePalette();
  const { instrument } = useInstrument();
  const [sel, setSel] = useState<Selections>({});
  const owned = useOwned();
  const wide = useWide();
  const pageWidth = usePageWidth();

  if (!guide) {
    return <Text style={{ color: p.text, padding: 16 }}>가이드를 찾을 수 없어요.</Text>;
  }

  const choices = choicesFor(guide, instrument);
  const ready = choices.every((c) => sel[c.id]);
  const level = levels.find((l) => l.level === guide.level);
  const shop = guide.level === 4;
  const missing = guide.tools.essential.map((t) => t.name).filter((n) => !owned.includes(n));
  const lacks = (n: string) => !shop && owned.length > 0 && !owned.includes(n);

  const intro = (
    <>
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
          <Text style={{ color: p.muted, fontSize: 13 }}>튜너를 따로 보지 않아도, 앱이 줄마다 개방현과 12프렛 음을 비교해 새들을 어느 쪽으로 옮길지 알려 줘요</Text>
        </Pressable>
      ) : null}

      {guide.id === 'pickup-height' ? (
        <>
          <H2>브랜드별 출고 픽업 높이</H2>
          <Text style={{ color: p.muted, fontSize: 14, lineHeight: 20 }}>{pickupMethod}</Text>
          {pickupSpecs
            .filter((b) => b.instrument === instrument)
            .map((b) => (
              <Card key={b.brand}>
                <Text style={{ color: p.text, fontWeight: '800', fontSize: 16 }}>{b.brand}</Text>
                <View style={styles.specHead}>
                  <Text style={[styles.specLabel, { color: p.muted }]}> </Text>
                  <Text style={[styles.specVal, { color: p.muted }]}>굵은 줄 쪽</Text>
                  <Text style={[styles.specVal, { color: p.muted }]}>얇은 줄 쪽</Text>
                </View>
                {b.rows.map((r) => (
                  <View key={r.label} style={styles.specHead}>
                    <Text style={[styles.specLabel, { color: p.text }]}>{r.label}</Text>
                    <Text style={[styles.specVal, { color: p.text, fontWeight: '700' }]}>{r.low}</Text>
                    <Text style={[styles.specVal, { color: p.text, fontWeight: '700' }]}>{r.high}</Text>
                  </View>
                ))}
                {b.note ? <Text style={{ color: p.muted, fontSize: 13, lineHeight: 19 }}>{b.note}</Text> : null}
                {b.sources.map((src) => (
                  <Pressable key={src.url} onPress={() => Linking.openURL(src.url)}>
                    <Text style={{ color: p.accent, fontSize: 12 }}>{src.title}</Text>
                  </Pressable>
                ))}
              </Card>
            ))}
          <Text style={{ color: p.muted, fontSize: 13, lineHeight: 19 }}>
            어느 브랜드든 이 숫자는 시작점이에요. 맞춘 뒤에는 픽업끼리 음량이 비슷해지도록 귀로 다듬어요.
          </Text>
        </>
      ) : null}
    </>
  );

  const toolList = (
    <>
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
          <View key={t.name} style={styles.toolItem}>
            <ToolIcon kind={toolInfo(t.name).icon} size={32} />
            <View style={styles.toolRow}>
              <Text style={[styles.toolName, { color: lacks(t.name) ? p.cautionText : p.text }]}>
                {lacks(t.name) ? '✗' : '✔︎'} {t.name}
                {lacks(t.name) ? <Text style={{ fontSize: 13 }}>  (없음)</Text> : null}
              </Text>
              {t.note ? <Text style={[styles.toolNote, { color: p.muted }]}>{t.note}</Text> : null}
              {!shop && toolInfo(t.name).caution ? <Text style={[styles.toolNote, { color: p.cautionText }]}>{`⚠️ ${toolInfo(t.name).caution}`}</Text> : null}
            </View>
          </View>
        ))}
      </Card>

      {guide.tools.upgrade?.length ? (
        <>
          <H2>{shop ? '수리점에서 쓰는 공구' : '있으면 더 편하고 정확해요'}</H2>
          <Card>
            {guide.tools.upgrade.map((t) => (
              <View key={t.name} style={styles.toolItem}>
                <ToolIcon kind={toolInfo(t.name).icon} size={32} />
                <View style={styles.toolRow}>
                  <Text style={[styles.toolName, { color: p.text }]}>＋ {t.name}</Text>
                  {t.note ? <Text style={[styles.toolNote, { color: p.muted }]}>{t.note}</Text> : null}
                  {!shop && toolInfo(t.name).caution ? <Text style={[styles.toolNote, { color: p.cautionText }]}>{`⚠️ ${toolInfo(t.name).caution}`}</Text> : null}
                </View>
              </View>
            ))}
          </Card>
        </>
      ) : null}
    </>
  );

  const cautions = (
    <>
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
    </>
  );

  const videoList = (
    <>
      {guide.videos?.length ? (
        <>
          <H2>참고 영상</H2>
          <Text style={{ color: p.muted, fontSize: 13 }}>📶 영상만 인터넷이 필요해요. 위의 설명과 단계별 가이드는 인터넷 없이도 볼 수 있어요.</Text>
          {guide.videos.map((v) => (
            <VideoCard key={v.youtubeId} v={v} />
          ))}
        </>
      ) : null}
    </>
  );

  const action = (
    <>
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
    </>
  );

  const sourceList = (
    <>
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
    </>
  );

  return (
    <>
      <Stack.Screen options={{ title: guide.title }} />
      <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
        {wide ? (
          <Columns weights={[3, 2]}>
            <View style={styles.column}>
              {intro}
              {cautions}
              {action}
            </View>
            <View style={styles.column}>
              {toolList}
              {videoList}
              {sourceList}
            </View>
          </Columns>
        ) : (
          <>
            {intro}
            {toolList}
            {cautions}
            {videoList}
            {action}
            {sourceList}
          </>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  specHead: { flexDirection: 'row', gap: 6, alignItems: 'flex-start' },
  specLabel: { flex: 1.3, fontSize: 13, lineHeight: 18 },
  specVal: { flex: 1, fontSize: 13, lineHeight: 18 },
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  column: { gap: 12 },
  summary: { fontSize: 17, lineHeight: 25 },
  meta: { fontSize: 14 },
  item: { fontSize: 15, lineHeight: 22 },
  toolItem: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  toolRow: { gap: 2, flex: 1 },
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
