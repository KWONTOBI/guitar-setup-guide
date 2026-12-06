import { StyleSheet, Text, View } from 'react-native';

import { usePalette } from './theme';

type Kind = 'tip' | 'caution' | 'check';

const labels: Record<Kind, string> = {
  tip: '💡 팁',
  caution: '⚠️ 주의',
  check: '✅ 확인',
};

export function Callout({ kind, children }: { kind: Kind; children: string }) {
  const p = usePalette();
  const bg = kind === 'tip' ? p.tipBg : kind === 'caution' ? p.cautionBg : p.checkBg;
  const fg = kind === 'tip' ? p.tipText : kind === 'caution' ? p.cautionText : p.checkText;
  return (
    <View style={[styles.box, { backgroundColor: bg }]}>
      <Text style={[styles.label, { color: fg }]}>{labels[kind]}</Text>
      <Text style={[styles.body, { color: fg }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: 12, padding: 14, gap: 4 },
  label: { fontSize: 14, fontWeight: '700' },
  body: { fontSize: 16, lineHeight: 23 },
});
