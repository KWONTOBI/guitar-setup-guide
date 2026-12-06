import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { allTools } from '@/content';
import { Card, H2 } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

type ToolMap = ReturnType<typeof allTools>['essential'];

function ToolList({ m, mark }: { m: ToolMap; mark: string }) {
  const p = usePalette();
  const rows = [...m.entries()].sort((a, b) => b[1].guides.length - a[1].guides.length);
  return (
    <Card>
      {rows.map(([name, info]) => (
        <View key={name} style={styles.row}>
          <Text style={[styles.name, { color: p.text }]}>
            {mark} {name}
          </Text>
          {info.note ? <Text style={[styles.note, { color: p.muted }]}>{info.note}</Text> : null}
          <Text style={[styles.used, { color: p.accent }]}>쓰는 곳: {info.guides.join(', ')}</Text>
        </View>
      ))}
    </Card>
  );
}

/** 모든 가이드의 공구를 한 화면에: 무엇부터 사면 되는지 */
export default function Tools() {
  const p = usePalette();
  const { essential, upgrade } = allTools();

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={[styles.intro, { color: p.muted }]}>
        많이 쓰는 공구가 위에 있어요. 필수 공구부터 갖추고, 자주 하게 되면 업그레이드 공구를 하나씩 더하세요.
      </Text>
      <H2>필수 공구 (최소한)</H2>
      <ToolList m={essential} mark="✔︎" />
      <H2>업그레이드 (더 편하고 정확하게)</H2>
      <ToolList m={upgrade} mark="＋" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 12, paddingBottom: 48 },
  intro: { fontSize: 15, lineHeight: 22 },
  row: { gap: 2, paddingVertical: 4 },
  name: { fontSize: 16, fontWeight: '600' },
  note: { fontSize: 14, lineHeight: 20, marginLeft: 18 },
  used: { fontSize: 12, marginLeft: 18 },
});
