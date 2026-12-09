import { useEffect, useRef, useState } from 'react';

import { TunerFeed, type PolyResult } from './feed';
import type { TunerStatus } from './tracker';

/** 웹 브라우저용: getUserMedia + Web Audio로 마이크를 읽습니다 */
export function useTuner(seconds = 0.17, polyTargets: number[] | null = null) {
  const [hz, setHz] = useState<number | null>(null);
  const [poly, setPoly] = useState<PolyResult | null>(null);
  const [status, setStatus] = useState<TunerStatus>('idle');
  const [isStreaming, setStreaming] = useState(false);
  const session = useRef<{ ctx: AudioContext; media: MediaStream; node: ScriptProcessorNode } | null>(null);
  const targets = useRef(polyTargets);
  useEffect(() => {
    targets.current = polyTargets;
  });

  const start = async () => {
    try {
      const media = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      const ctx = new AudioContext();
      const src = ctx.createMediaStreamSource(media);
      const node = ctx.createScriptProcessor(2048, 1, 1);
      const feed = new TunerFeed(seconds);
      node.onaudioprocess = (e) => {
        const chunk = new Float32Array(e.inputBuffer.getChannelData(0));
        const r = feed.push(chunk, ctx.sampleRate, ctx.currentTime, targets.current);
        if (!r) return;
        if ('hz' in r) setHz(r.hz);
        else setPoly(r.poly);
      };
      src.connect(node);
      node.connect(ctx.destination);
      session.current = { ctx, media, node };
      setHz(null);
      setPoly(null);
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
    setPoly(null);
  };

  return { hz, poly, status, isStreaming, start, stop };
}
