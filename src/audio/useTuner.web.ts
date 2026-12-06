import { useRef, useState } from 'react';

import { PitchTracker, type TunerStatus } from './tracker';

/** 웹 브라우저용: getUserMedia + Web Audio로 마이크를 읽습니다 */
export function useTuner(seconds = 0.17) {
  const [hz, setHz] = useState<number | null>(null);
  const [status, setStatus] = useState<TunerStatus>('idle');
  const [isStreaming, setStreaming] = useState(false);
  const session = useRef<{ ctx: AudioContext; media: MediaStream; node: ScriptProcessorNode } | null>(null);

  const start = async () => {
    try {
      const media = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      const ctx = new AudioContext();
      const src = ctx.createMediaStreamSource(media);
      const node = ctx.createScriptProcessor(2048, 1, 1);
      const tracker = new PitchTracker(seconds);
      node.onaudioprocess = (e) => {
        const r = tracker.push(new Float32Array(e.inputBuffer.getChannelData(0)), ctx.sampleRate, ctx.currentTime);
        if (r) setHz(r.hz);
      };
      src.connect(node);
      node.connect(ctx.destination);
      session.current = { ctx, media, node };
      setStreaming(true);
      setStatus('listening');
    } catch (e) {
      setStatus(e instanceof DOMException && e.name === 'NotAllowedError' ? 'denied' : 'error');
    }
  };

  const stop = () => {
    const s = session.current;
    if (s) {
      s.node.disconnect();
      s.media.getTracks().forEach((t) => t.stop());
      void s.ctx.close();
      session.current = null;
    }
    setStreaming(false);
    setStatus('idle');
    setHz(null);
  };

  return { hz, status, isStreaming, start, stop };
}
