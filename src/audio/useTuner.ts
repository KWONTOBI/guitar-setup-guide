import { requestRecordingPermissionsAsync, setAudioModeAsync, useAudioStream, type AudioStreamBuffer } from 'expo-audio';
import { useRef, useState } from 'react';

import { TunerFeed, type PolyResult } from './feed';
import type { TunerStatus } from './tracker';

/**
 * 마이크로 들어오는 소리의 음높이를 계속 알려 줍니다. (iOS·Android)
 * @param seconds 단음 분석 창 길이(초). 베이스 저음은 길어야 정확해요.
 * @param polyTargets 폴리 튜닝일 때 줄마다 맞출 주파수(Hz). null이면 한 줄씩 분석해요.
 */
export function useTuner(seconds = 0.17, polyTargets: number[] | null = null) {
  const [hz, setHz] = useState<number | null>(null);
  const [poly, setPoly] = useState<PolyResult | null>(null);
  const [status, setStatus] = useState<TunerStatus>('idle');
  const feed = useRef(new TunerFeed(seconds));

  const onBuffer = (b: AudioStreamBuffer) => {
    let chunk = new Float32Array(b.data);
    if (b.channels > 1) {
      const mono = new Float32Array(Math.floor(chunk.length / b.channels));
      for (let i = 0; i < mono.length; i++) mono[i] = chunk[i * b.channels];
      chunk = mono;
    }
    const r = feed.current.push(chunk, b.sampleRate, b.timestamp, polyTargets);
    if (!r) return;
    if ('hz' in r) setHz(r.hz);
    else setPoly(r.poly);
  };

  const { stream, isStreaming } = useAudioStream({ channels: 1, encoding: 'float32', onBuffer });

  const start = async () => {
    try {
      const perm = await requestRecordingPermissionsAsync();
      if (!perm.granted) {
        setStatus('denied');
        return;
      }
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      feed.current = new TunerFeed(seconds);
      setHz(null);
      setPoly(null);
      await stream.start();
      setStatus('listening');
    } catch {
      setStatus('error');
    }
  };

  const stop = () => {
    if (isStreaming) stream.stop();
    setStatus('idle');
    setHz(null);
    setPoly(null);
  };

  return { hz, poly, status, isStreaming, start, stop };
}
