import { Image } from 'expo-image';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { cameraSupported, deletePhoto, pickPhoto } from '@/state/files';
import { confirm } from './confirm';
import { usePalette } from './theme';

/** 사진 여러 장: 작은 그림으로 보여 주고, 눌러서 크게 보기·지우기·추가 */
export function Photos({ value, onChange }: { value: string[]; onChange?: (v: string[]) => void }) {
  const p = usePalette();
  const [open, setOpen] = useState<string | null>(null);
  const add = async (src: 'library' | 'camera') => {
    const uri = await pickPhoto(src);
    if (uri && onChange) onChange([...value, uri]);
  };
  if (!value.length && !onChange) return null;
  return (
    <View style={{ gap: 8 }}>
      {value.length ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
          {value.map((uri) => (
            <Pressable key={uri} onPress={() => setOpen(uri)} accessibilityLabel="사진 크게 보기">
              <Image source={{ uri }} style={[styles.thumb, { borderColor: p.border }]} contentFit="cover" />
            </Pressable>
          ))}
        </ScrollView>
      ) : null}
      {onChange ? (
        <View style={styles.row}>
          <Pressable onPress={() => add('library')} style={[styles.add, { borderColor: p.border, backgroundColor: p.card }]}>
            <Text style={{ color: p.text, fontWeight: '600' }}>🖼️ 앨범에서</Text>
          </Pressable>
          {cameraSupported ? (
            <Pressable onPress={() => add('camera')} style={[styles.add, { borderColor: p.border, backgroundColor: p.card }]}>
              <Text style={{ color: p.text, fontWeight: '600' }}>📷 찍기</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}

      <Modal visible={!!open} transparent animationType="fade" onRequestClose={() => setOpen(null)}>
        <View style={styles.backdrop}>
          {open ? <Image source={{ uri: open }} style={styles.big} contentFit="contain" /> : null}
          <View style={styles.row}>
            {onChange && open ? (
              <Pressable
                onPress={() =>
                  confirm('사진을 지울까요?', '노트에서 빠지고 기기에서도 지워져요.', () => {
                    deletePhoto(open);
                    onChange(value.filter((u) => u !== open));
                    setOpen(null);
                  })
                }
                style={[styles.btn, { backgroundColor: '#fff' }]}>
                <Text style={{ color: p.cautionText, fontWeight: '700' }}>지우기</Text>
              </Pressable>
            ) : null}
            <Pressable onPress={() => setOpen(null)} style={[styles.btn, { backgroundColor: '#fff' }]}>
              <Text style={{ color: '#000', fontWeight: '700' }}>닫기</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8 },
  thumb: { width: 84, height: 84, borderRadius: 10, borderWidth: 1 },
  add: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.9)', alignItems: 'center', justifyContent: 'center', padding: 16, gap: 16 },
  big: { width: '100%', flex: 1 },
  btn: { borderRadius: 999, paddingHorizontal: 20, paddingVertical: 10 },
});
