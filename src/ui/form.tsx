import { Pressable, StyleSheet, Text, TextInput, View, type KeyboardTypeOptions } from 'react-native';

import { usePalette } from './theme';

/** 입력 칸 하나 */
export function Field({
  label,
  value,
  onChange,
  placeholder,
  unit,
  keyboardType,
  multiline,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  unit?: string;
  keyboardType?: KeyboardTypeOptions;
  multiline?: boolean;
  hint?: string;
}) {
  const p = usePalette();
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: p.text }]}>{label}</Text>
      <View style={[styles.inputRow, { borderColor: p.border, backgroundColor: p.card }]}>
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor={p.muted}
          keyboardType={keyboardType}
          multiline={multiline}
          style={[styles.input, { color: p.text }, multiline && { minHeight: 72, textAlignVertical: 'top' }]}
          accessibilityLabel={label}
        />
        {unit ? <Text style={[styles.unit, { color: p.muted }]}>{unit}</Text> : null}
      </View>
      {hint ? <Text style={[styles.hint, { color: p.muted }]}>{hint}</Text> : null}
    </View>
  );
}

/** 여러 개 중 하나(또는 여러 개) 고르는 칩 */
export function Chips<T extends string>({
  options,
  selected,
  onToggle,
}: {
  options: { id: T; label: string }[];
  selected: T[];
  onToggle: (id: T) => void;
}) {
  const p = usePalette();
  return (
    <View style={styles.chips}>
      {options.map((o) => {
        const on = selected.includes(o.id);
        return (
          <Pressable
            key={o.id}
            onPress={() => onToggle(o.id)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: on }}
            style={[styles.chip, { borderColor: on ? p.accent : p.border, backgroundColor: on ? p.accent : p.card }]}>
            <Text style={{ color: on ? p.accentText : p.text, fontWeight: '600', fontSize: 14 }}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** 큰 버튼 */
export function Button({
  label,
  onPress,
  kind = 'primary',
  disabled,
}: {
  label: string;
  onPress: () => void;
  kind?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}) {
  const p = usePalette();
  const bg = kind === 'primary' ? p.accent : p.card;
  const fg = kind === 'primary' ? p.accentText : kind === 'danger' ? p.cautionText : p.text;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={[styles.btn, { backgroundColor: bg, borderColor: kind === 'primary' ? bg : p.border, opacity: disabled ? 0.45 : 1 }]}>
      <Text style={[styles.btnText, { color: fg }]}>{label}</Text>
    </Pressable>
  );
}

/** "0,25" 같은 입력도 숫자로 */
export function toNum(s: string): number | undefined {
  const t = s.trim().replace(',', '.');
  if (!t) return undefined;
  const n = Number(t);
  return Number.isFinite(n) ? n : undefined;
}

const styles = StyleSheet.create({
  field: { gap: 6 },
  label: { fontSize: 14, fontWeight: '700' },
  inputRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 12, paddingHorizontal: 12 },
  input: { flex: 1, minWidth: 0, fontSize: 16, paddingVertical: 12 },
  unit: { fontSize: 15, marginLeft: 6 },
  hint: { fontSize: 12, lineHeight: 17 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  btn: { borderWidth: 1, borderRadius: 14, paddingVertical: 15, alignItems: 'center' },
  btnText: { fontSize: 16, fontWeight: '800' },
});
