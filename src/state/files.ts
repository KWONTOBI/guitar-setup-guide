// 사진 저장, 백업 파일 내보내기·불러오기 (iOS·Android)
import * as DocumentPicker from 'expo-document-picker';
import { Directory, File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import * as Sharing from 'expo-sharing';

const photoDir = () => new Directory(Paths.document, 'photos');

/** 앨범이나 카메라에서 사진 한 장을 골라 앱 안에 복사하고 그 주소를 돌려줍니다 */
export async function pickPhoto(source: 'library' | 'camera'): Promise<string | null> {
  const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.7 };
  let result: ImagePicker.ImagePickerResult;
  if (source === 'camera') {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return null;
    result = await ImagePicker.launchCameraAsync(opts);
  } else {
    result = await ImagePicker.launchImageLibraryAsync(opts);
  }
  if (result.canceled || !result.assets?.length) return null;
  const dir = photoDir();
  if (!dir.exists) dir.create({ intermediates: true });
  const src = new File(result.assets[0].uri);
  const dest = new File(dir, `${Date.now().toString(36)}.jpg`);
  src.copy(dest);
  return dest.uri;
}

export const cameraSupported = true;

export function deletePhoto(uri: string): void {
  try {
    const f = new File(uri);
    if (f.exists) f.delete();
  } catch {
    // 이미 지워진 파일
  }
}

/** 백업 파일을 만들어 공유 시트로 보냅니다 */
export async function exportBackup(json: string, name: string): Promise<boolean> {
  const f = new File(Paths.cache, name);
  if (f.exists) f.delete();
  f.create();
  f.write(json);
  if (!(await Sharing.isAvailableAsync())) return false;
  await Sharing.shareAsync(f.uri, { mimeType: 'application/json', dialogTitle: '셋업 노트 백업' });
  return true;
}

/** 백업 파일을 골라 내용을 읽습니다 */
export async function importBackup(): Promise<string | null> {
  const r = await DocumentPicker.getDocumentAsync({ type: 'application/json', copyToCacheDirectory: true });
  if (r.canceled || !r.assets?.length) return null;
  return new File(r.assets[0].uri).text();
}

/** 녹음 파일을 앱 안 보관 폴더로 옮깁니다 */
export function keepRecording(uri: string): string {
  const dir = new Directory(Paths.document, 'recordings');
  if (!dir.exists) dir.create({ intermediates: true });
  const src = new File(uri);
  const ext = uri.split('.').pop() || 'm4a';
  const dest = new File(dir, `${Date.now().toString(36)}.${ext}`);
  src.copy(dest);
  return dest.uri;
}
