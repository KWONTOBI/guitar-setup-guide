import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { allTools } from '@/content';
import { toolInfo } from '@/content/toolCatalog';
import { toggleOwned, useOwned } from '@/state/owned';
import { Columns, usePageWidth, useWide } from '@/ui/layout';
import { Card, H2 } from '@/ui/parts';
import { usePalette } from '@/ui/theme';
import { ToolIcon } from '@/ui/toolIcon';

type ToolMap = ReturnType<typeof allTools>['essential'];

function ToolList({ m }: { m: ToolMap }) {
  const p = usePalette();
  const owned = useOwned();
  const rows = [...m.entries()].sort((a, b) => b[1].guides.length - a[1].guides.length);
  return (
    <Card>
      {rows.map(([name, info]) => {
        const on = owned.includes(name);
        const { icon, caution } = toolInfo(name);
        return (
          <Pressable
            key={name}
            onPress={() => toggleOwned(name)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: on }}
            style={[styles.row, { borderBottomColor: p.border }]}>
            <View style={styles.head}>
              <View style={[styles.box, { borderColor: on ? p.tipText : p.border, backgroundColor: on ? p.tipText : 'transparent' }]}>
                {on ? <Text style={{ color: p.card, fontWeight: '900', fontSize: 13 }}>✓</Text> : null}
              </View>
              <ToolIcon kind={icon} />
              <Text style={[styles.name, { color: p.text }]}>{name}</Text>
            </View>
            {info.note ? <Text style={[styles.note, { color: p.muted }]}>{info.note}</Text> : null}
            {caution ? <Text style={[styles.note, { color: p.cautionText }]}>{`⚠️ ${caution}`}</Text> : null}
            <Text style={[styles.used, { color: p.accent }]}>쓰는 곳: {info.guides.join(', ')}</Text>
            {name.includes('멀티미터') ? (
              <Pressable onPress={() => router.push({ pathname: '/learn/[id]', params: { id: 'multimeter' } })}>
                <Text style={[styles.used, { color: p.accent, fontWeight: '800', fontSize: 14 }]}>📖 멀티미터 기호 읽는 법 →</Text>
              </Pressable>
            ) : null}
          </Pressable>
        );
      })}
    </Card>
  );
}

/** 모든 가이드의 공구를 한 화면에: 무엇부터 사면 되는지 */
export default function Tools() {
  const p = usePalette();
  const { essential, upgrade } = allTools();
  const owned = useOwned();
  const have = [...essential.keys()].filter((n) => owned.includes(n)).length;
  const pageWidth = usePageWidth();
  const wide = useWide();

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
      <Text style={[styles.intro, { color: p.muted }]}>
        많이 쓰는 공구가 위에 있어요. 필수 공구부터 갖추고, 자주 하게 되면 업그레이드 공구를 하나씩 더하세요. 가지고 있는 공구를 눌러 체크해 두면, 가이드를 열 때 없는 공구만 따로 알려 드려요.
      </Text>
      <Text style={[styles.count, { color: p.text }]}>{`필수 공구 ${essential.size}개 중 ${have}개를 가지고 있어요`}</Text>
      <Columns style={wide ? undefined : styles.stack}>
        <>
          <H2>필수 공구 (최소한)</H2>
          <ToolList m={essential} />
        </>
        <>
          <H2>업그레이드 (더 편하고 정확하게)</H2>
          <ToolList m={upgrade} />
        </>
      </Columns>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  intro: { fontSize: 15, lineHeight: 22 },
  stack: { gap: 12 },
  row: { gap: 4, paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  box: { width: 20, height: 20, borderRadius: 6, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  count: { fontSize: 15, fontWeight: '700' },
  name: { fontSize: 16, fontWeight: '600', flex: 1 },
  note: { fontSize: 14, lineHeight: 20, marginLeft: 76 },
  used: { fontSize: 12, marginLeft: 76 },
});
