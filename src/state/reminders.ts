// 습도 확인·환절기 점검 알림 (기기 안에서 예약하는 로컬 알림)
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export const remindersSupported = true;

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const CHANNEL = 'care';

async function ensurePermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL, {
      name: '악기 관리 알림',
      // 런타임에는 내보내지만 eslint가 컴파일된 enum을 찾지 못합니다
      // eslint-disable-next-line import/namespace
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  const cur = await Notifications.getPermissionsAsync();
  if (cur.granted) return true;
  const req = await Notifications.requestPermissionsAsync();
  return req.granted;
}

/** 매주 같은 요일·시간에 습도 확인 알림. weekday: 1=일요일 ~ 7=토요일 */
export async function scheduleWeekly(weekday: number, hour: number): Promise<string | null> {
  if (!(await ensurePermission())) return null;
  return Notifications.scheduleNotificationAsync({
    content: { title: '습도 확인할 시간이에요', body: '습도계를 보고 기록해 두세요. 45~55%가 악기에 가장 좋아요.' },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.WEEKLY, weekday, hour, minute: 0, channelId: CHANNEL },
  });
}

// 환절기: 3월·6월·9월·12월 1일 오전 10시 (month는 0부터)
const SEASONS = [
  { month: 2, body: '봄이 오면서 습도가 올라가요. 넥 휨과 줄 높이를 한 번 재 보세요.' },
  { month: 5, body: '장마철 전이에요. 넥이 앞으로 휘기 쉬우니 넥 휨을 확인하고 제습을 준비하세요.' },
  { month: 8, body: '가을이 되면 공기가 마르기 시작해요. 넥 휨과 줄 높이를 다시 확인해 보세요.' },
  { month: 11, body: '난방이 시작되면 아주 건조해져요. 가습을 준비하고 프렛 끝이 튀어나오지 않았는지 보세요.' },
];

export async function scheduleSeasonal(): Promise<string[] | null> {
  if (!(await ensurePermission())) return null;
  const ids: string[] = [];
  for (const s of SEASONS) {
    ids.push(
      await Notifications.scheduleNotificationAsync({
        content: { title: '환절기 셋업 점검', body: s.body },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.YEARLY, month: s.month, day: 1, hour: 10, minute: 0, channelId: CHANNEL },
      }),
    );
  }
  return ids;
}

export async function cancel(ids: string[]): Promise<void> {
  await Promise.all(ids.map((id) => Notifications.cancelScheduledNotificationAsync(id)));
}

/** 줄 교체 알림 하나를 예약 (date: YYYY-MM-DD, 오전 10시). 지난 날짜면 예약하지 않음 */
export async function scheduleRestring(name: string, date: string): Promise<string | null> {
  const [y, m, d] = date.split('-').map(Number);
  const when = new Date(y, m - 1, d, 10, 0, 0);
  if (when.getTime() <= Date.now()) return null;
  if (!(await ensurePermission())) return null;
  return Notifications.scheduleNotificationAsync({
    content: { title: `${name} 줄 갈 때가 됐어요`, body: '소리가 먹먹하거나 튜닝이 자주 틀어지면 줄을 바꿔 보세요. 갈고 나서 노트에 남기면 다음 날짜를 다시 알려 드려요.' },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: when, channelId: CHANNEL },
  });
}
