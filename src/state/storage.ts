// 기기 안에 작은 데이터를 저장합니다. (iOS·Android: SQLite 기반 key-value)
import Storage from 'expo-sqlite/kv-store';

export function load(key: string): string | null {
  return Storage.getItemSync(key);
}

export function save(key: string, value: string): void {
  Storage.setItemSync(key, value);
}
