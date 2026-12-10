import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { getGuide } from '@/content';
import { setupFlow } from '@/content/setupFlow';
import { useGarage } from '@/state/garage';
import { useInstrument } from '@/state/instrument';
import { load, save } from '@/state/storage';
import { Button, Chips } from '@/ui/form';
import { Columns, usePageWidth, useWide } from '@/ui/layout';
import { usePalette } from '@/ui/theme';

const KEY = 'setup-flow.v1';
type Saved = { instrumentId?: string; done: string[] };

function read(): Saved {
  try {
    return { done: [], ...(JSON.parse(load(KEY) ?? '{}') as Partial<Saved>) };
  } catch {
    return { done: [] };
  }
}

/** 셋업 순서 도우미: 한 번에 전체 셋업을 순서대로 */
export default function SetupFlow() {
  const p = usePalette();
  const { instrument } = useInstrument();
  const { instruments } = useGarage();
  const [s, setS] = useState<Saved>(read);
  const wide = useWide();
  const pageWidth = usePageWidth();
  const commit = (next: Saved) => {
    setS(next);
    save(KEY, JSON.stringify(next));
  };
  const inst = instruments.find((i) => i.id === s.instrumentId);
  const kind = inst?.kind ?? instrument;
  const steps = setupFlow.filter((st) => getGuide(st.guide)?.instruments.includes(kind));
  const nextStep = steps.find((st) => !s.done.includes(st.guide));
  const doneCount = steps.filter((st) => s.done.includes(st.guide)).length;

  const overview = (
    <>
      <Text style={[styles.intro, { color: p.muted }]}>
        셋업은 순서가 중요해요. 앞 단계를 바꾸면 뒤 단계 값이 달라지기 때문이에요. 위에서부터 하나씩 끝내고 체크하세요. 진행 상황은 저장되니 며칠에 나눠 해도 돼요.
      </Text>

      {instruments.length ? (
        <>
          <Text style={[styles.label, { color: p.text }]}>어느 악기를 셋업하나요?</Text>
          <Chips
            options={instruments.map((i) => ({ id: i.id, label: i.name }))}
            selected={s.instrumentId ? [s.instrumentId] : []}
            onToggle={(id) => commit({ ...s, instrumentId: s.instrumentId === id ? undefined : id })}
          />
        </>
      ) : null}

      <View style={[styles.progress, { backgroundColor: p.border }]}>
        <View style={{ width: `${(doneCount / steps.length) * 100}%`, backgroundColor: p.tipText, height: '100%', borderRadius: 999 }} />
      </View>
      <Text style={{ color: p.text, fontWeight: '700' }}>{`${steps.length}단계 중 ${doneCount}단계 끝`}</Text>
    </>
  );

  const stepList = (
    <>
      {steps.map((st, i) => {
        const g = getGuide(st.guide);
        if (!g) return null;
        const done = s.done.includes(st.guide);
        const isNext = nextStep?.guide === st.guide;
        return (
          <View
            key={st.guide}
            style={[styles.step, { backgroundColor: done ? p.tipBg : p.card, borderColor: isNext ? p.accent : done ? p.tipText : p.border }, isNext && { borderWidth: 2 }]}>
            <View style={styles.head}>
              <Text style={[styles.num, { color: done ? p.tipText : p.accent }]}>{done ? '✓' : i + 1}</Text>
              <Text style={[styles.title, { color: p.text }]}>{g.title}</Text>
            </View>
            {st.optional ? <Text style={[styles.opt, { color: p.accent }]}>{st.optional}</Text> : null}
            <Text style={[styles.why, { color: p.muted }]}>{st.why}</Text>
            <View style={styles.btns}>
              <Pressable onPress={() => router.push({ pathname: '/guide/[id]', params: { id: g.id } })} style={[styles.btn, { borderColor: p.border }]}>
                <Text style={{ color: p.text, fontWeight: '700' }}>가이드 열기</Text>
              </Pressable>
              <Pressable
                onPress={() => commit({ ...s, done: done ? s.done.filter((x) => x !== st.guide) : [...s.done, st.guide] })}
                style={[styles.btn, { borderColor: done ? p.tipText : p.accent, backgroundColor: done ? 'transparent' : p.accent }]}>
                <Text style={{ color: done ? p.tipText : p.accentText, fontWeight: '700' }}>{done ? '다시 하기' : st.optional ? '끝냈어요 / 해당 없음' : '끝냈어요'}</Text>
              </Pressable>
            </View>
          </View>
        );
      })}
    </>
  );

  const actions = (
    <>
      <Button
        label="끝낸 단계를 셋업 노트로 남기기"
        disabled={!doneCount}
        onPress={() =>
          router.push({
            pathname: '/my/log',
            params: { work: steps.filter((st) => s.done.includes(st.guide)).map((st) => st.guide).join(','), ...(s.instrumentId ? { instrument: s.instrumentId } : {}) },
          })
        }
      />
      <Button kind="secondary" label="처음부터 다시" onPress={() => commit({ instrumentId: s.instrumentId, done: [] })} />
    </>
  );

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
      {wide ? (
        <Columns weights={[2, 3]}>
          <View style={styles.column}>
            {overview}
            {actions}
          </View>
          <View style={styles.column}>{stepList}</View>
        </Columns>
      ) : (
        <>
          {overview}
          {stepList}
          {actions}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  column: { gap: 12 },
  intro: { fontSize: 15, lineHeight: 22 },
  label: { fontSize: 14, fontWeight: '700' },
  progress: { height: 8, borderRadius: 999, overflow: 'hidden' },
  step: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 6 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  num: { fontSize: 18, fontWeight: '900', width: 22, textAlign: 'center' },
  title: { fontSize: 16, fontWeight: '800', flex: 1 },
  opt: { fontSize: 12, fontWeight: '700', marginLeft: 32 },
  why: { fontSize: 14, lineHeight: 20, marginLeft: 32 },
  btns: { flexDirection: 'row', gap: 8, marginLeft: 32, marginTop: 4, flexWrap: 'wrap' },
  btn: { borderWidth: 1.5, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
});
