import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getGuide } from '@/content';
import { resolveSteps, type Selections } from '@/content/resolve';
import { Illustration } from '@/illustrations';
import { useInstrument } from '@/state/instrument';
import { Callout } from '@/ui/callout';
import { Columns, usePageWidth, useWide } from '@/ui/layout';
import { usePalette } from '@/ui/theme';

function parseSel(raw: string | undefined): Selections {
  try {
    return raw ? (JSON.parse(raw) as Selections) : {};
  } catch {
    return {};
  }
}

/** 한 화면에 한 단계씩 보여주는 작업 화면 */
export default function StepRunner() {
  const { id, sel } = useLocalSearchParams<{ id: string; sel?: string }>();
  const guide = getGuide(id);
  const p = usePalette();
  const insets = useSafeAreaInsets();
  const { instrument } = useInstrument();
  const [index, setIndex] = useState(0);
  const wide = useWide();
  const pageWidth = usePageWidth();
  const steps = useMemo(
    () => (guide ? resolveSteps(guide, instrument, parseSel(sel)) : []),
    [guide, instrument, sel],
  );

  if (!guide || steps.length === 0) {
    return <Text style={{ color: p.text, padding: 16 }}>가이드를 찾을 수 없어요.</Text>;
  }

  const step = steps[Math.min(index, steps.length - 1)];
  const total = steps.length;
  const isLast = index >= total - 1;

  const heading = (
    <>
      <Text style={[styles.stepNo, { color: p.accent }]}>{index + 1}단계</Text>
      <Text style={[styles.title, { color: p.text }]}>{step.title}</Text>
    </>
  );

  const image = step.image ? <Illustration name={step.image} /> : null;

  const body = (
    <>
      <View style={styles.instructions}>
        {step.instructions.map((line, i) => (
          <View key={line} style={styles.row}>
            <Text style={[styles.bullet, { color: p.accent }]}>{i + 1}</Text>
            <Text style={[styles.line, { color: p.text }]}>{line}</Text>
          </View>
        ))}
      </View>

      {step.caution ? <Callout kind="caution">{step.caution}</Callout> : null}
      {step.tip ? <Callout kind="tip">{step.tip}</Callout> : null}
      {step.checkpoint ? <Callout kind="check">{step.checkpoint}</Callout> : null}

      {isLast && guide.level <= 3 ? (
        <Pressable
          onPress={() => router.push({ pathname: '/my/log', params: { work: guide.id } })}
          style={[styles.log, { borderColor: p.accent }]}
          accessibilityRole="button">
          <Text style={[styles.logText, { color: p.accent }]}>＋ 셋업 노트에 남기기</Text>
          <Text style={[styles.logSub, { color: p.muted }]}>오늘 한 작업과 잰 값을 내 기타 노트에 날짜별로 저장해요</Text>
        </Pressable>
      ) : null}
    </>
  );

  const buttons = (
    <>
      <Pressable
        disabled={index === 0}
        onPress={() => setIndex(index - 1)}
        style={[styles.btn, { borderColor: p.border, opacity: index === 0 ? 0.4 : 1 }]}>
        <Text style={[styles.btnText, { color: p.text }]}>이전</Text>
      </Pressable>
      <Pressable
        onPress={() => (isLast ? router.dismissTo('/') : setIndex(index + 1))}
        style={[styles.btn, styles.primary, { backgroundColor: p.accent }]}>
        <Text style={[styles.btnText, { color: p.accentText }]}>{isLast ? '완료 🎸' : '다음'}</Text>
      </Pressable>
    </>
  );

  return (
    <>
      <Stack.Screen options={{ title: `${guide.title} · ${index + 1}/${total}` }} />

      <View style={[styles.progressTrack, { backgroundColor: p.border }]}>
        <View style={[styles.progressFill, { backgroundColor: p.accent, width: `${((index + 1) / total) * 100}%` }]} />
      </View>

      <ScrollView contentContainerStyle={[styles.page, wide && pageWidth]}>
        {wide ? (
          <Columns weights={[3, 2]}>
            <View style={styles.column}>
              {heading}
              {body}
            </View>
            <View style={styles.aside}>{image}</View>
          </Columns>
        ) : (
          <>
            {heading}
            {image}
            {body}
          </>
        )}
      </ScrollView>

      <View style={[styles.footer, { borderColor: p.border, backgroundColor: p.bg, paddingBottom: insets.bottom + 12 }]}>
        {wide ? (
          <View style={styles.footerInner}>
            <View style={styles.footerButtons}>{buttons}</View>
          </View>
        ) : (
          buttons
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  progressTrack: { height: 4 },
  progressFill: { height: 4 },
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 20, gap: 14, paddingBottom: 32 },
  stepNo: { fontSize: 14, fontWeight: '800' },
  title: { fontSize: 26, fontWeight: '800', lineHeight: 34 },
  instructions: { gap: 14, marginVertical: 6 },
  row: { flexDirection: 'row', gap: 12 },
  bullet: { fontSize: 18, fontWeight: '800', width: 18 },
  line: { flex: 1, fontSize: 18, lineHeight: 27 },
  column: { gap: 14 },
  aside: { paddingTop: 24 },
  // 넓은 화면: 버튼을 본문 오른쪽 끝에 맞춰 알맞은 크기로
  footerInner: { flex: 1, maxWidth: 1208, marginHorizontal: 'auto', paddingHorizontal: 12, flexDirection: 'row', justifyContent: 'flex-end' },
  footerButtons: { width: 480, flexDirection: 'row', gap: 12 },
  footer: { flexDirection: 'row', gap: 12, paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1 },
  btn: { flex: 1, borderWidth: 1, borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  primary: { flex: 2, borderWidth: 0 },
  btnText: { fontSize: 17, fontWeight: '700' },
  log: { borderWidth: 1.5, borderStyle: 'dashed', borderRadius: 14, padding: 14, gap: 2, marginTop: 6 },
  logText: { fontSize: 16, fontWeight: '800' },
  logSub: { fontSize: 13 },
});
