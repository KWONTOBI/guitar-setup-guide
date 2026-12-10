import { Image } from 'expo-image';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Instrument, Video } from '@/types/guide';
import { instrumentLabel } from '@/content';
import { useInstrument } from '@/state/instrument';
import { usePalette } from './theme';

export function H2({ children }: { children: string }) {
  const p = usePalette();
  return <Text style={[styles.h2, { color: p.text }]}>{children}</Text>;
}

export function Card({ children, fill }: { children: React.ReactNode; fill?: boolean }) {
  const p = usePalette();
  return <View style={[styles.card, fill && { flexGrow: 1 }, { backgroundColor: p.card, borderColor: p.border }]}>{children}</View>;
}

/** 유튜브 영상 카드: 썸네일 + 제목, 누르면 유튜브 앱/브라우저로 엽니다 */
export function VideoCard({ v }: { v: Video }) {
  const p = usePalette();
  return (
    <Pressable
      onPress={() => Linking.openURL(`https://www.youtube.com/watch?v=${v.youtubeId}`)}
      style={[styles.video, { backgroundColor: p.card, borderColor: p.border }]}
      accessibilityRole="link"
      accessibilityLabel={`유튜브 영상: ${v.title}`}>
      <Image source={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} style={styles.thumb} contentFit="cover" />
      <View style={styles.videoText}>
        <Text style={[styles.videoTitle, { color: p.text }]} numberOfLines={2}>
          {v.title}
        </Text>
        {v.note ? <Text style={[styles.videoNote, { color: p.muted }]}>{v.note}</Text> : null}
        <Text style={[styles.videoNote, { color: p.accent }]}>▶ YouTube · StewMac</Text>
      </View>
    </Pressable>
  );
}

/** 기타 / 베이스 전환 */
export function InstrumentToggle() {
  const p = usePalette();
  const { instrument, setInstrument } = useInstrument();
  const opts: Instrument[] = ['electric-guitar', 'bass'];
  return (
    <View style={[styles.seg, { borderColor: p.border, backgroundColor: p.card }]}>
      {opts.map((o) => {
        const on = o === instrument;
        return (
          <Pressable
            key={o}
            onPress={() => setInstrument(o)}
            style={[styles.segBtn, on && { backgroundColor: p.accent }]}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}>
            <Text style={[styles.segText, { color: on ? p.accentText : p.text }]}>
              {instrumentLabel[o]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  h2: { fontSize: 18, fontWeight: '700', marginTop: 12 },
  card: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 10 },
  video: { flexDirection: 'row', borderWidth: 1, borderRadius: 14, overflow: 'hidden' },
  thumb: { width: 128, height: 72 },
  videoText: { flex: 1, padding: 10, gap: 2, justifyContent: 'center' },
  videoTitle: { fontSize: 14, fontWeight: '600' },
  videoNote: { fontSize: 12 },
  seg: { flexDirection: 'row', borderWidth: 1, borderRadius: 12, padding: 4, gap: 4 },
  segBtn: { flex: 1, borderRadius: 9, paddingVertical: 10, alignItems: 'center' },
  segText: { fontSize: 15, fontWeight: '700' },
});
