// 만든 메트로놈 소리를 앱 캐시에 WAV 파일로 저장해요 (iOS·Android)
import { File, Paths } from 'expo-file-system';

let last: File | null = null;

export async function saveClick(wav: Uint8Array): Promise<string> {
  // 같은 이름을 다시 쓰면 플레이어가 예전 소리를 기억할 수 있어서 매번 새 이름을 써요
  const file = new File(Paths.cache, `metronome-${Date.now().toString(36)}.wav`);
  await file.write(wav);
  const old = last;
  last = file;
  if (old) {
    setTimeout(() => {
      try {
        if (old.exists) old.delete();
      } catch {
        // 이미 지워짐
      }
    }, 3000);
  }
  return file.uri;
}
