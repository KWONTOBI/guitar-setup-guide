import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
  useAudioRecorder,
  useAudioRecorderState,
} from 'expo-audio';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { deletePhoto as deleteFile, keepRecording } from '@/state/files';
import { confirm } from './confirm';
import { usePalette } from './theme';

export interface Clip {
  uri: string;
  label: string;
}

/** 녹음 파일 재생 목록 */
export function ClipList({ clips, onRemove }: { clips: Clip[]; onRemove?: (uri: string) => void }) {
  const p = usePalette();
  const player = useAudioPlayer(null);
  const st = useAudioPlayerStatus(player);
  const [cur, setCur] = useState<string | null>(null);
  if (!clips.length) return null;

  const play = async (uri: string) => {
    if (cur === uri && st.playing) {
      player.pause();
      return;
    }
    await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
    if (cur !== uri) player.replace({ uri });
    else player.seekTo(0);
    setCur(uri);
    player.play();
  };

  return (
    <View style={{ gap: 6 }}>
      {clips.map((c) => {
        const on = cur === c.uri && st.playing;
        return (
          <View key={c.uri} style={[styles.clip, { borderColor: on ? p.accent : p.border, backgroundColor: p.card }]}>
            <Pressable onPress={() => play(c.uri)} style={styles.playBtn} accessibilityLabel={`${c.label} ${on ? '멈추기' : '듣기'}`}>
              <Text style={{ color: p.accent, fontSize: 18, fontWeight: '800' }}>{on ? '❚❚' : '▶'}</Text>
              <Text style={{ color: p.text, fontSize: 14, flex: 1 }}>{c.label}</Text>
            </Pressable>
            {onRemove ? (
              <Pressable
                onPress={() =>
                  confirm('녹음을 지울까요?', c.label, () => {
                    if (cur === c.uri) player.pause();
                    deleteFile(c.uri);
                    onRemove(c.uri);
                  })
                }>
                <Text style={{ color: p.cautionText, fontWeight: '700' }}>지우기</Text>
              </Pressable>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

/** 녹음하기 + 이 노트의 녹음 목록 */
export function Recorder({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const p = usePalette();
  const rec = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const rs = useAudioRecorderState(rec, 250);
  const [err, setErr] = useState('');

  const start = async () => {
    setErr('');
    try {
      const perm = await requestRecordingPermissionsAsync();
      if (!perm.granted) return setErr('마이크 권한이 꺼져 있어요. 설정 앱에서 허용해 주세요.');
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await rec.prepareToRecordAsync();
      rec.record();
    } catch {
      setErr('녹음을 시작하지 못했어요.');
    }
  };
  const stop = async () => {
    await rec.stop();
    await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
    if (rec.uri) onChange([...value, keepRecording(rec.uri)]);
  };

  const secs = Math.floor((rs.durationMillis ?? 0) / 1000);
  return (
    <View style={{ gap: 8 }}>
      <Pressable
        onPress={rs.isRecording ? stop : start}
        style={[styles.recBtn, { borderColor: rs.isRecording ? p.cautionText : p.border, backgroundColor: p.card }]}
        accessibilityRole="button">
        <Text style={{ color: rs.isRecording ? p.cautionText : p.text, fontWeight: '700', fontSize: 15 }}>
          {rs.isRecording ? `■ 녹음 끝내기 (${secs}초)` : '🎙️ 소리 녹음하기'}
        </Text>
      </Pressable>
      {err ? <Text style={{ color: p.cautionText, fontSize: 13 }}>{err}</Text> : null}
      <ClipList
        clips={value.map((uri, i) => ({ uri, label: `녹음 ${i + 1}` }))}
        onRemove={(uri) => onChange(value.filter((u) => u !== uri))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  clip: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 },
  playBtn: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  recBtn: { borderWidth: 1, borderRadius: 999, paddingVertical: 12, alignItems: 'center' },
});
