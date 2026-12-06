import { useSyncExternalStore } from 'react';

import { load, save } from './storage';

// 30일 코스에서 끝낸 날 (0부터)
const KEY = 'course.v1';
let done: number[] = (() => {
  try {
    return JSON.parse(load(KEY) ?? '[]') as number[];
  } catch {
    return [];
  }
})();
const subs = new Set<() => void>();

export function toggleDay(i: number) {
  done = done.includes(i) ? done.filter((d) => d !== i) : [...done, i];
  save(KEY, JSON.stringify(done));
  subs.forEach((f) => f());
}

export function resetCourse() {
  done = [];
  save(KEY, '[]');
  subs.forEach((f) => f());
}

export function useCourse(): number[] {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => done,
    () => done,
  );
}
