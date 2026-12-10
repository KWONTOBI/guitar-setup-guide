// 가로로 넓은 화면(가로로 둔 아이패드, 맥·윈도우 창)에서 내용을 여러 칸으로 나눠 보여 줍니다.
import { Children, type ReactNode } from 'react';
import { useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';

/** 이 너비부터 두 칸으로 나눠요. 아이패드 세로(약 820~834)는 한 칸, 가로(1180 이상)는 두 칸이에요. */
export const WIDE_FROM = 900;
/** 이 너비부터 목록 카드를 세 칸으로 놓아요. */
const XWIDE_FROM = 1280;

export function useWide(): boolean {
  return useWindowDimensions().width >= WIDE_FROM;
}

/** 목록을 몇 칸으로 놓을지: 폰 1칸, 넓은 화면 2칸, 아주 넓은 화면 3칸 */
export function useListColumns(max = 3): number {
  const w = useWindowDimensions().width;
  if (w >= XWIDE_FROM) return Math.min(3, max);
  if (w >= WIDE_FROM) return Math.min(2, max);
  return 1;
}

/** 화면 바깥 틀의 최대 폭. 넓은 화면에서는 더 넓게 써요. */
export function usePageWidth(): ViewStyle {
  const wide = useWide();
  return { maxWidth: wide ? 1240 : 760, paddingHorizontal: wide ? 28 : 16 };
}

/**
 * 넓은 화면에서는 자식들을 나란히(왼쪽·오른쪽 칸) 놓고, 좁은 화면에서는 위아래로 쌓아요.
 * weights로 칸 너비 비율을 정해요(예: [3, 2]).
 */
export function Columns({
  children,
  weights,
  gap = 24,
  style,
}: {
  children: ReactNode;
  weights?: number[];
  gap?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const wide = useWide();
  const items = Children.toArray(children);
  if (!wide) return <View style={[{ gap: 14 }, style]}>{items}</View>;
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'flex-start', gap }, style]}>
      {items.map((child, i) => (
        <View key={i} style={{ flex: weights?.[i] ?? 1, minWidth: 0, gap: 14 }}>
          {child}
        </View>
      ))}
    </View>
  );
}

/** 카드 목록을 화면 너비에 맞춰 1~3칸 격자로 놓아요. */
export function Grid({ children, max = 3, gap = 12 }: { children: ReactNode; max?: number; gap?: number }) {
  const cols = useListColumns(max);
  const items = Children.toArray(children);
  if (cols === 1) return <View style={{ gap }}>{items}</View>;
  const rows: ReactNode[][] = [];
  for (let i = 0; i < items.length; i += cols) rows.push(items.slice(i, i + cols));
  return (
    <View style={{ gap }}>
      {rows.map((row, r) => (
        <View key={r} style={{ flexDirection: 'row', gap }}>
          {Array.from({ length: cols }, (_, c) => (
            <View key={c} style={{ flex: 1, minWidth: 0 }}>
              {row[c] ?? null}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}
