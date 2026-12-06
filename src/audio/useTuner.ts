import { requestRecordingPermissionsAsync, setAudioModeAsync, useAudioStream, type AudioStreamBuffer } from 'expo-audio';
import { useRef, useState } from 'react';

import { PitchTracker, type TunerStatus } from './tracker';

/**
 * 마이크로 들어오는 소리의 음높이를 계속 알려 줍니다. (iOS·Android)
 * @param seconds 분석 창 길이(초). 베이스 저음은 길어야 정확해요.
 */
export function useTuner(seconds = 0.17) {
  const [hz, setHz] = useState<number | null>(null);
  const [status, setStatus] = useState<TunerStatus>('idle');
  const tracker = useRef(new PitchTracker(seconds));

  const onBuffer = (b: AudioStreamBuffer) => {
    let chunk = new Float32Array(b.data);
    if (b.channels > 1) {
      const mono = new Float32Array(Math.floor(chunk.length / b.channels));
      for (let i = 0; i < mono.length; i++) mono[i] = chunk[i * b.channels];
      chunk = mono;
    }
    const r = tracker.current.push(chunk, b.sampleRate, b.timestamp);
    if (r) setHz(r.hz);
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
      tracker.current = new PitchTracker(seconds);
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
  };

  return { hz, status, isStreaming, start, stop };
}
