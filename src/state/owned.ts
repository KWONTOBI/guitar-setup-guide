import { useSyncExternalStore } from 'react';

import { load, save } from './storage';

// 내가 가진 공구 이름 목록. 여러 화면이 같은 값을 보도록 작은 저장소로 둡니다.
const KEY = 'owned-tools.v1';
let owned: string[] = (() => {
  try {
    return JSON.parse(load(KEY) ?? '[]') as string[];
  } catch {
    return [];
  }
})();
const subs = new Set<() => void>();

function set(next: string[]) {
  owned = next;
  save(KEY, JSON.stringify(next));
  subs.forEach((f) => f());
}

export function toggleOwned(name: string) {
  set(owned.includes(name) ? owned.filter((n) => n !== name) : [...owned, name]);
}

export function useOwned(): string[] {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => owned,
    () => owned,
  );
}
