import { addDays, lastRestring, type Measurement, type MyInstrument } from './garage';
import { cancel, scheduleRestring } from './reminders';

/** 다음 줄 교체 권장일 */
export function nextRestring(inst: MyInstrument, all: Measurement[]): string | undefined {
  const last = lastRestring(all, inst.id);
  return inst.restringDays && last ? addDays(last.date, inst.restringDays) : undefined;
}

/** 줄 교체 알림을 다시 예약하고, 알림 id를 넣은 악기 정보를 돌려줍니다 */
export async function syncRestring(inst: MyInstrument, all: Measurement[]): Promise<MyInstrument> {
  if (inst.restringNotif) await cancel([inst.restringNotif]).catch(() => {});
  const due = nextRestring(inst, all);
  const id = due ? await scheduleRestring(inst.name, due).catch(() => null) : null;
  return { ...inst, restringNotif: id ?? undefined };
}
