// 웹 미리보기용: 사진은 브라우저 안 주소로만, 백업은 파일 다운로드로
import * as ImagePicker from 'expo-image-picker';

// 고른 사진은 임시 주소라 껐다 켜면 사라져요. 그래서 알맞게 줄여서 글자(data URL)로 바꿔 저장합니다.
const MAX_SIDE = 1280;

function toDataUrl(uri: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, MAX_SIDE / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(uri);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', 0.75));
    };
    img.onerror = () => resolve(uri);
    img.src = uri;
  });
}

export async function pickPhoto(): Promise<string | null> {
  const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.5 });
  if (r.canceled || !r.assets?.length) return null;
  const uri = r.assets[0].uri;
  const saved = await toDataUrl(uri);
  if (saved !== uri && uri.startsWith('blob:')) URL.revokeObjectURL(uri);
  return saved;
}

export const cameraSupported = false;

export function deletePhoto(): void {}

export async function exportBackup(json: string, name: string): Promise<boolean> {
  const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
  return true;
}

export function importBackup(): Promise<string | null> {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return resolve(null);
      file.text().then(resolve, () => resolve(null));
    };
    input.click();
  });
}

export function keepRecording(uri: string): string {
  return uri;
}
