// 웹 미리보기에서는 알림을 예약하지 않습니다.
export const remindersSupported = false;

export async function scheduleWeekly(): Promise<string | null> {
  return null;
}

export async function scheduleSeasonal(): Promise<string[] | null> {
  return null;
}

export async function cancel(): Promise<void> {}

export async function scheduleRestring(): Promise<string | null> {
  return null;
}
