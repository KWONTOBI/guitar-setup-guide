import { useFocusEffect } from 'expo-router';
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { barSeconds, renderLoop, tapTempo, toWav, type ClickSound, type Subdivision } from '@/audio/click';
import { saveClick } from '@/audio/clickFile';
import { load, save } from '@/state/storage';
import { Callout } from '@/ui/callout';
import { deviceSubject, isComputer } from '@/ui/device';
import { Button, Chips } from '@/ui/form';
import { Columns, usePageWidth, useWide } from '@/ui/layout';
import { Card, H2 } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

const MIN = 30;
const MAX = 250;
const KEY = 'metronome';

const subs: { id: string; sub: Subdivision; label: string; hint: string }[] = [
  { id: '1', sub: 1, label: '♩ 4분음표', hint: '박마다 한 번씩 소리가 나요.' },
  { id: '2', sub: 2, label: '♪ 8분음표', hint: '한 박을 둘로 고르게 나눠 소리가 나요.' },
  { id: '3', sub: 3, label: '셋잇단음표', hint: '한 박을 셋으로 고르게 나눠 소리가 나요.' },
  { id: '4', sub: 4, label: '16분음표', hint: '한 박을 넷으로 고르게 나눠 소리가 나요.' },
  { id: '6', sub: 6, label: '여섯잇단음표 (6연음)', hint: '한 박을 여섯으로 고르게 나눠 소리가 나요.' },
];

const sounds: { id: ClickSound; label: string }[] = [
  { id: 'wood', label: '우드블록' },
  { id: 'beep', label: '전자음' },
  { id: 'cowbell', label: '카우벨' },
  { id: 'stick', label: '스틱' },
];

interface Settings {
  bpm: number;
  beats: number;
  sub: Subdivision;
  sound: ClickSound;
  accent: boolean;
}

const defaults: Settings = { bpm: 90, beats: 4, sub: 1, sound: 'wood', accent: true };

function loadSettings(): Settings {
  try {
    const s = load(KEY);
    return s ? { ...defaults, ...(JSON.parse(s) as Partial<Settings>) } : defaults;
  } catch {
    return defaults;
  }
}

const clamp = (n: number) => Math.max(MIN, Math.min(MAX, Math.round(n)));

/** 메트로놈 */
export default function Metronome() {
  const p = usePalette();
  const [s, setS] = useState<Settings>(loadSettings);
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState<{ beat: number; sub: number } | null>(null);
  const taps = useRef<number[]>([]);
  const playerRef = useRef<AudioPlayer | null>(null);
  const getPlayer = useCallback(() => {
    if (!playerRef.current) playerRef.current = createAudioPlayer(null);
    return playerRef.current;
  }, []);
  useEffect(
    () => () => {
      playerRef.current?.remove();
      playerRef.current = null;
    },
    [],
  );
  const built = useRef<string>('');

  const set = (patch: Partial<Settings>) =>
    setS((cur) => {
      const next = { ...cur, ...patch };
      save(KEY, JSON.stringify(next));
      return next;
    });

  // 소리 파일을 새로 만들어 재생기에 넣어요
  const build = useCallback(
    async (o: Settings) => {
      const sig = JSON.stringify(o);
      if (sig === built.current) return;
      built.current = sig;
      const { samples, sampleRate } = renderLoop(o);
      const uri = await saveClick(toWav(samples, sampleRate));
      if (built.current !== sig) return; // 그사이 설정이 또 바뀜
      const pl = getPlayer();
      pl.replace({ uri });
      pl.loop = true;
      pl.play();
    },
    [getPlayer],
  );

  const start = async () => {
    await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false, interruptionMode: 'mixWithOthers', shouldPlayInBackground: false });
    built.current = '';
    setPlaying(true);
    activateKeepAwakeAsync(KEY).catch(() => {});
    await build(s);
  };

  const stop = useCallback(() => {
    playerRef.current?.pause();
    built.current = '';
    setPlaying(false);
    setPos(null);
    deactivateKeepAwake(KEY).catch(() => {});
  }, []);

  // 재생 중에 설정을 바꾸면 잠깐 기다렸다가 새 소리로 바꿔요
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => build(s), 180);
    return () => clearTimeout(t);
  }, [s, playing, build]);

  // 화면의 박 표시를 소리에 맞춰요
  useEffect(() => {
    if (!playing) return;
    const beatLen = 60 / s.bpm;
    const bar = barSeconds(s.bpm, s.beats);
    const id = setInterval(() => {
      const t = playerRef.current?.currentTime;
      if (t === undefined || !Number.isFinite(t)) return;
      const inBar = (t % bar) / beatLen;
      const beat = Math.min(s.beats - 1, Math.floor(inBar));
      setPos({ beat, sub: Math.min(s.sub - 1, Math.floor((inBar - beat) * s.sub)) });
    }, 25);
    return () => clearInterval(id);
  }, [playing, s.bpm, s.beats, s.sub]);

  // 화면을 떠나면 멈춰요
  const stopRef = useRef(stop);
  useEffect(() => {
    stopRef.current = stop;
  });
  useFocusEffect(useCallback(() => () => stopRef.current(), []));

  const tap = () => {
    const r = tapTempo(taps.current, Date.now());
    taps.current = r.taps;
    if (r.bpm) set({ bpm: clamp(r.bpm) });
  };

  const step = (d: number) => set({ bpm: clamp(s.bpm + d) });
  const subInfo = subs.find((x) => x.sub === s.sub) ?? subs[0];
  const wide = useWide();
  const pageWidth = usePageWidth();

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
      <Columns weights={[1, 1]}>
        <View style={styles.column}>
          <View style={[styles.display, { backgroundColor: p.card, borderColor: playing ? p.accent : p.border }]}>
            <Text style={[styles.bpm, wide && styles.bpmWide, { color: p.text }]}>{s.bpm}</Text>
            <Text style={[styles.unit, { color: p.muted }]}>BPM · 1분에 {s.bpm}박</Text>
            <View style={styles.dots}>
              {Array.from({ length: s.beats }, (_, i) => {
                const on = pos?.beat === i;
                const first = i === 0 && s.accent;
                return (
                  <View
                    key={i}
                    style={[
                      styles.dot,
                      first && styles.dotFirst,
                      { borderColor: first ? p.accent : p.border, backgroundColor: on ? (first ? p.accent : p.text) : 'transparent' },
                    ]}
                  />
                );
              })}
            </View>
            {s.sub > 1 ? (
              <View style={styles.subDots}>
                {Array.from({ length: s.sub }, (_, i) => (
                  <View key={i} style={[styles.subDot, { backgroundColor: pos && pos.sub === i ? p.accent : p.border }]} />
                ))}
              </View>
            ) : null}
          </View>

          <View style={styles.row}>
            {[-5, -1].map((d) => (
              <Pressable key={d} onPress={() => step(d)} style={[styles.step, { borderColor: p.border, backgroundColor: p.card }]} accessibilityLabel={`${-d} 느리게`}>
                <Text style={[styles.stepText, { color: p.text }]}>{d}</Text>
              </Pressable>
            ))}
            <Pressable onPress={tap} style={[styles.tap, { backgroundColor: p.checkBg, borderColor: p.checkText }]} accessibilityRole="button" accessibilityLabel="탭 템포">
              <Text style={[styles.tapText, { color: p.checkText }]}>탭</Text>
            </Pressable>
            {[1, 5].map((d) => (
              <Pressable key={d} onPress={() => step(d)} style={[styles.step, { borderColor: p.border, backgroundColor: p.card }]} accessibilityLabel={`${d} 빠르게`}>
                <Text style={[styles.stepText, { color: p.text }]}>+{d}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={[styles.hint, { color: p.muted }]}>원하는 빠르기로 “탭”을 두드리면 그 빠르기로 맞춰져요. 네 번 이상 두드리면 더 정확해요. 2초 넘게 쉬면 처음부터 다시 재요.</Text>

          <Button label={playing ? '멈추기' : '시작'} kind={playing ? 'secondary' : 'primary'} onPress={playing ? stop : start} />
        </View>
        <View style={styles.column}>
          <H2>한 마디 박 수</H2>
          <View style={styles.row}>
            <Pressable onPress={() => set({ beats: Math.max(1, s.beats - 1) })} style={[styles.step, { borderColor: p.border, backgroundColor: p.card }]} accessibilityLabel="박 수 줄이기">
              <Text style={[styles.stepText, { color: p.text }]}>−</Text>
            </Pressable>
            <Text style={[styles.beats, { color: p.text }]}>{`${s.beats}박`}</Text>
            <Pressable onPress={() => set({ beats: Math.min(12, s.beats + 1) })} style={[styles.step, { borderColor: p.border, backgroundColor: p.card }]} accessibilityLabel="박 수 늘리기">
              <Text style={[styles.stepText, { color: p.text }]}>＋</Text>
            </Pressable>
          </View>
          <Chips
            options={[{ id: 'on', label: '첫 박 강세 켜기' }]}
            selected={s.accent ? ['on'] : []}
            onToggle={() => set({ accent: !s.accent })}
          />

          <H2>박 쪼개기</H2>
          <Chips options={subs.map((x) => ({ id: x.id, label: x.label }))} selected={[subInfo.id]} onToggle={(id) => set({ sub: (subs.find((x) => x.id === id) ?? subs[0]).sub })} />
          <Text style={[styles.hint, { color: p.muted }]}>{`${subInfo.label}: ${subInfo.hint}`}</Text>

          <H2>소리</H2>
          <Chips options={sounds} selected={[s.sound]} onToggle={(id) => set({ sound: id })} />

          <H2>쓰는 법</H2>
          <Card>
            {[
              'BPM은 1분 동안 박이 몇 번 들어가는지예요. 60이면 1초에 한 번, 120이면 1초에 두 번 소리가 나요.',
              '한 마디 박 수는 곡의 박자에 맞춰요. 대부분의 대중음악(4/4박자)은 4박, 왈츠(3/4박자)는 3박, 6/8박자는 6박으로 두면 돼요.',
              '첫 박 강세를 켜면 마디의 첫 박이 더 크고 높은 소리로 나요. 지금 마디가 어디서 시작하는지 귀로 바로 알 수 있어요.',
              '박 쪼개기는 박과 박 사이에 작은 소리를 더해 줘요. 8분음표는 한 박을 둘로, 셋잇단음표는 셋으로, 16분음표는 넷으로, 여섯잇단음표는 여섯으로 고르게 나눠요. 빠른 리듬을 고르게 치는 연습에 좋아요.',
              '연습할 때는 틀리지 않고 칠 수 있는 빠르기에서 시작해, 익숙해지면 조금씩 올려요.',
            ].map((t) => (
              <Text key={t} style={[styles.item, { color: p.text }]}>
                • {t}
              </Text>
            ))}
          </Card>
          <Callout kind="tip">
            {isComputer
              ? '다른 프로그램에서 음악을 틀어 놓고 함께 쓸 수도 있어요. 메트로놈 소리 크기는 컴퓨터 소리 크기로 조절해요.'
              : `${deviceSubject} 무음 모드여도 소리가 나요. 다른 앱에서 음악을 틀어 놓고 함께 쓸 수도 있어요. 메트로놈이 켜져 있는 동안에는 화면이 꺼지지 않아요.`}
          </Callout>
        </View>
      </Columns>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 14, paddingBottom: 48 },
  display: { borderWidth: 2, borderRadius: 20, paddingVertical: 18, alignItems: 'center', gap: 6 },
  column: { gap: 14 },
  bpm: { fontSize: 72, fontWeight: '800', lineHeight: 80 },
  bpmWide: { fontSize: 112, lineHeight: 122 },
  unit: { fontSize: 14 },
  dots: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 8, paddingHorizontal: 12 },
  dot: { width: 22, height: 22, borderRadius: 11, borderWidth: 2 },
  dotFirst: { width: 28, height: 28, borderRadius: 14 },
  subDots: { flexDirection: 'row', gap: 6, marginTop: 4 },
  subDot: { width: 8, height: 8, borderRadius: 4 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  step: { borderWidth: 1, borderRadius: 12, minWidth: 52, height: 52, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  stepText: { fontSize: 18, fontWeight: '700' },
  tap: { borderWidth: 2, borderRadius: 40, width: 80, height: 80, alignItems: 'center', justifyContent: 'center' },
  tapText: { fontSize: 22, fontWeight: '800' },
  hint: { fontSize: 13, lineHeight: 19, textAlign: 'center' },
  beats: { fontSize: 22, fontWeight: '800', minWidth: 72, textAlign: 'center' },
  item: { fontSize: 15, lineHeight: 22 },
});
