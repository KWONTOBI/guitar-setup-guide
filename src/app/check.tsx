import { router, type Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { today } from '@/state/garage';
import { load, save } from '@/state/storage';
import { Button } from '@/ui/form';
import { Columns, usePageWidth, useWide } from '@/ui/layout';
import { H2 } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

interface Item {
  id: string;
  title: string;
  how: string;
  link?: { label: string; href: Href };
}

const before: Item[] = [
  { id: 'tune', title: '튜닝', how: '튜너로 모든 줄을 맞춰요. 음이 높으면 줄을 풀었다가 아래에서 올려 맞추면 덜 틀어져요.', link: { label: '튜너 열기', href: '/tuner' } },
  { id: 'strap', title: '스트랩', how: '스트랩 양쪽 끝을 잡고 당겨 봐요. 버튼이 흔들리거나 스트랩 구멍이 늘어나 있으면 기타가 떨어질 수 있어요.', link: { label: '헐거운 스트랩 버튼 고치기', href: '/guide/strap-button' } },
  { id: 'jack', title: '잭과 케이블', how: '앰프에 연결한 채 플러그를 살짝 돌리고 흔들어 봐요. 지직거리면 잭 너트가 헐겁거나 케이블이 낡은 경우가 많아요. 다른 케이블로 바꿔 보면 바로 가려져요.', link: { label: '지직거림 잡기', href: '/guide/noise' } },
  { id: 'knobs', title: '노브와 스위치', how: '볼륨·톤 노브를 끝에서 끝까지 돌리고, 픽업 셀렉터를 모든 위치로 바꿔 봐요. 지직거리거나 소리가 끊기는 위치가 없는지 들어요.' },
  { id: 'strings', title: '줄 상태', how: '새들과 너트 근처에 녹이나 꺾인 곳이 없는지 봐요. 줄은 그런 자리에서 잘 끊어져요. 공연이나 합주라면 여분 줄도 챙기세요.' },
  { id: 'hands', title: '손 씻기', how: '손의 땀과 기름은 줄을 빨리 녹슬게 해요. 치기 전에 손을 씻고 말리면 줄이 오래가요.' },
];

const after: Item[] = [
  { id: 'wipe', title: '줄 닦기', how: '마른 천으로 줄 윗면과 지판 쪽 아랫면을 쓸어 땀을 닦아요. 이것만 해도 줄이 훨씬 오래가요.' },
  { id: 'body', title: '바디 닦기', how: '팔이 닿았던 부분의 땀을 닦아요. 도장과 금속 부품을 지켜 줘요.' },
  { id: 'store', title: '보관', how: '케이스나 스탠드에 두고, 창가·난방기·에어컨 바람이 직접 닿는 곳은 피해요.', link: { label: '습도 관리', href: '/care' } },
];

const KEY = 'precheck.v1';
type Saved = { date: string; done: string[] };

function read(): Saved {
  try {
    const s = JSON.parse(load(KEY) ?? '') as Saved;
    return s.date === today() ? s : { date: today(), done: [] };
  } catch {
    return { date: today(), done: [] };
  }
}

function List({ items, done, toggle }: { items: Item[]; done: string[]; toggle: (id: string) => void }) {
  const p = usePalette();
  return (
    <View style={{ gap: 8 }}>
      {items.map((it) => {
        const on = done.includes(it.id);
        return (
          <Pressable
            key={it.id}
            onPress={() => toggle(it.id)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: on }}
            style={[styles.item, { backgroundColor: on ? p.tipBg : p.card, borderColor: on ? p.tipText : p.border }]}>
            <View style={styles.head}>
              <View style={[styles.box, { borderColor: on ? p.tipText : p.border, backgroundColor: on ? p.tipText : 'transparent' }]}>
                {on ? <Text style={{ color: p.card, fontWeight: '900' }}>✓</Text> : null}
              </View>
              <Text style={[styles.title, { color: p.text }]}>{it.title}</Text>
            </View>
            <Text style={[styles.how, { color: p.muted }]}>{it.how}</Text>
            {it.link ? (
              <Pressable onPress={() => router.push(it.link!.href)}>
                <Text style={[styles.link, { color: p.accent }]}>{it.link.label} →</Text>
              </Pressable>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

/** 연주 전 1분 점검, 연주 후 30초 정리 */
export default function Check() {
  const p = usePalette();
  const [s, setS] = useState<Saved>(read);
  const toggle = (id: string) => {
    const next = { date: today(), done: s.done.includes(id) ? s.done.filter((x) => x !== id) : [...s.done, id] };
    setS(next);
    save(KEY, JSON.stringify(next));
  };

  const allBefore = before.every((i) => s.done.includes(i.id));
  const wide = useWide();
  const pageWidth = usePageWidth();

  const beforeList = (
    <>
      <H2>치기 전 1분</H2>
      <List items={before} done={s.done} toggle={toggle} />
      {allBefore ? <Text style={[styles.done, { color: p.tipText }]}>준비 끝! 즐겁게 치세요 🎸</Text> : null}
    </>
  );

  const afterList = (
    <>
      <H2>치고 나서 30초</H2>
      <List items={after} done={s.done} toggle={toggle} />
      <Button
        kind="secondary"
        label="체크 모두 지우기"
        onPress={() => {
          const next = { date: today(), done: [] };
          setS(next);
          save(KEY, JSON.stringify(next));
        }}
      />
    </>
  );

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
      <Text style={[styles.intro, { color: p.muted }]}>
        합주나 공연 전에, 또는 그냥 치기 전에 1분만 확인하면 무대 위에서 당황할 일이 줄어요. 체크는 오늘 하루 동안 남아 있어요.
      </Text>
      {wide ? (
        <Columns weights={[1, 1]}>
          <View style={styles.column}>{beforeList}</View>
          <View style={styles.column}>{afterList}</View>
        </Columns>
      ) : (
        <>
          {beforeList}
          {afterList}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  intro: { fontSize: 15, lineHeight: 22 },
  column: { gap: 12 },
  item: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 6 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  box: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: '700' },
  how: { fontSize: 14, lineHeight: 20, marginLeft: 32 },
  link: { fontSize: 14, fontWeight: '700', marginLeft: 32 },
  done: { fontSize: 16, fontWeight: '800', textAlign: 'center' },
});
