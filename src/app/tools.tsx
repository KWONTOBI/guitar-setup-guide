import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { allTools, buyOrder } from '@/content';
import { toggleOwned, useOwned } from '@/state/owned';
import { Card, H2 } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

type ToolMap = ReturnType<typeof allTools>['essential'];

function ToolList({ m }: { m: ToolMap }) {
  const p = usePalette();
  const owned = useOwned();
  const rows = [...m.entries()].sort((a, b) => b[1].guides.length - a[1].guides.length);
  return (
    <Card>
      {rows.map(([name, info]) => (
        <Pressable
          key={name}
          onPress={() => toggleOwned(name)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: owned.includes(name) }}
          style={styles.row}>
          <View style={styles.head}>
            <View style={[styles.box, { borderColor: owned.includes(name) ? p.tipText : p.border, backgroundColor: owned.includes(name) ? p.tipText : 'transparent' }]}>
              {owned.includes(name) ? <Text style={{ color: p.card, fontWeight: '900', fontSize: 13 }}>✓</Text> : null}
            </View>
            <Text style={[styles.name, { color: p.text }]}>{name}</Text>
          </View>
          {info.note ? <Text style={[styles.note, { color: p.muted }]}>{info.note}</Text> : null}
          <Text style={[styles.used, { color: p.accent }]}>쓰는 곳: {info.guides.join(', ')}</Text>
        </Pressable>
      ))}
    </Card>
  );
}

/** 을/를: 괄호를 뺀 마지막 글자에 받침이 있으면 '을' */
function objectParticle(word: string) {
  const c = word.replace(/\([^)]*\)\s*$/, '').trim().slice(-1).charCodeAt(0);
  if (c < 0xac00 || c > 0xd7a3) return '을(를)';
  return (c - 0xac00) % 28 ? '을' : '를';
}

/** 아직 없는 공구를 어떤 순서로 사면 가이드를 가장 많이 할 수 있는지 */
function BuyOrder() {
  const p = usePalette();
  const owned = useOwned();
  const order = buyOrder(owned);
  if (order.length === 0) {
    return (
      <Card>
        <Text style={{ color: p.tipText, fontWeight: '700' }}>집에서 하는 가이드에 필요한 필수 공구를 모두 가지고 있어요.</Text>
      </Card>
    );
  }
  return (
    <>
      <H2>이 순서로 사면 좋아요</H2>
      <Text style={[styles.intro, { color: p.muted }]}>
        가진 공구는 빼고, 쉬운 가이드부터 할 수 있도록 차례로 묶었어요. 가격은 따지지 않았어요.
      </Text>
      <Card>
        {order.map((o, i) => (
          <View key={o.tools.join()} style={styles.row}>
            <Text style={[styles.name, { color: p.text }]}>{`${i + 1}. ${o.tools.join(', ')}`}</Text>
            <Text style={[styles.used, { color: p.tipText, marginLeft: 0 }]}>{`→ ${o.unlocks.join(', ')}${objectParticle(o.unlocks[o.unlocks.length - 1])} 할 수 있게 돼요`}</Text>
          </View>
        ))}
      </Card>
    </>
  );
}

/** 모든 가이드의 공구를 한 화면에: 무엇부터 사면 되는지 */
export default function Tools() {
  const p = usePalette();
  const { essential, upgrade } = allTools();
  const owned = useOwned();
  const have = [...essential.keys()].filter((n) => owned.includes(n)).length;

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={[styles.intro, { color: p.muted }]}>
        많이 쓰는 공구가 위에 있어요. 필수 공구부터 갖추고, 자주 하게 되면 업그레이드 공구를 하나씩 더하세요. 가지고 있는 공구를 눌러 체크해 두면, 가이드를 열 때 없는 공구만 따로 알려 드려요.
      </Text>
      <Text style={[styles.count, { color: p.text }]}>{`필수 공구 ${essential.size}개 중 ${have}개를 가지고 있어요`}</Text>
      <BuyOrder />
      <H2>필수 공구 (최소한)</H2>
      <ToolList m={essential} />
      <H2>업그레이드 (더 편하고 정확하게)</H2>
      <ToolList m={upgrade} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 12, paddingBottom: 48 },
  intro: { fontSize: 15, lineHeight: 22 },
  row: { gap: 2, paddingVertical: 6 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  box: { width: 20, height: 20, borderRadius: 6, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  count: { fontSize: 15, fontWeight: '700' },
  name: { fontSize: 16, fontWeight: '600' },
  note: { fontSize: 14, lineHeight: 20, marginLeft: 28 },
  used: { fontSize: 12, marginLeft: 28 },
});
