import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

import { HUMIDITY, humidityStatus } from '@/content/humidity';
import { historyOf, useGarage } from '@/state/garage';
import { cancel, remindersSupported, scheduleSeasonal, scheduleWeekly } from '@/state/reminders';
import { load, save } from '@/state/storage';
import { Callout } from '@/ui/callout';
import { Chips } from '@/ui/form';
import { Columns, usePageWidth, useWide } from '@/ui/layout';
import { Card, H2 } from '@/ui/parts';
import { usePalette, type Palette } from '@/ui/theme';

interface Settings {
  weekly?: { weekday: number; hour: number; id: string };
  seasonal?: { ids: string[] };
}
const KEY = 'reminders.v1';
const readSettings = (): Settings => {
  try {
    return JSON.parse(load(KEY) ?? '{}') as Settings;
  } catch {
    return {};
  }
};

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']; // 1=일요일
const HOURS = [9, 12, 18, 21];

function toneColor(p: Palette, tone?: string) {
  return tone === 'good' || tone === 'ok' ? p.tipText : tone ? p.cautionText : p.muted;
}

/** 습도 관리와 알림 */
export default function Care() {
  const p = usePalette();
  const { instruments, measurements } = useGarage();
  const [s, setS] = useState<Settings>(readSettings);
  const [weekday, setWeekday] = useState(s.weekly?.weekday ?? 1);
  const [hour, setHour] = useState(s.weekly?.hour ?? 21);
  const [msg, setMsg] = useState<string | null>(null);
  const wide = useWide();
  const pageWidth = usePageWidth();

  const commit = (next: Settings) => {
    setS(next);
    save(KEY, JSON.stringify(next));
  };

  const setWeekly = async (on: boolean, wd = weekday, hr = hour) => {
    if (s.weekly) await cancel([s.weekly.id]);
    if (!on) return commit({ ...s, weekly: undefined });
    const id = await scheduleWeekly(wd, hr);
    if (!id) {
      setMsg('알림 권한이 꺼져 있어요. 설정 앱에서 이 앱의 알림을 허용해 주세요.');
      return commit({ ...s, weekly: undefined });
    }
    setMsg(null);
    commit({ ...s, weekly: { weekday: wd, hour: hr, id } });
  };

  const setSeasonal = async (on: boolean) => {
    if (s.seasonal) await cancel(s.seasonal.ids);
    if (!on) return commit({ ...s, seasonal: undefined });
    const ids = await scheduleSeasonal();
    if (!ids) {
      setMsg('알림 권한이 꺼져 있어요. 설정 앱에서 이 앱의 알림을 허용해 주세요.');
      return commit({ ...s, seasonal: undefined });
    }
    setMsg(null);
    commit({ ...s, seasonal: { ids } });
  };

  const latest = instruments
    .map((i) => ({ i, m: historyOf(measurements, i.id).find((m) => m.humidity !== undefined) }))
    .filter((x) => x.m);

  const humidity = (
    <>
      <Text style={[styles.intro, { color: p.muted }]}>
        기타와 베이스는 나무로 만들어서, 습도가 높으면 물기를 먹어 부풀고 낮으면 말라 줄어들어요. 그래서 계절마다 넥 휨과 줄 높이가 달라져요. 습도를 일정하게 지키는 것이 가장 쉬운 셋업 유지법이에요.
      </Text>

      <Card>
        <Text style={[styles.big, { color: p.text }]}>
          {HUMIDITY.idealMin}~{HUMIDITY.idealMax}%
        </Text>
        <Text style={[styles.text, { color: p.text }]}>악기에 가장 좋은 습도예요. {HUMIDITY.safeMin}~{HUMIDITY.safeMax}% 안이면 안전한 편이에요.</Text>
        <View style={styles.row}>
          <Text style={[styles.tag, { color: p.cautionText }]}>{HUMIDITY.safeMin}% 아래</Text>
          <Text style={[styles.text, { color: p.muted, flex: 1 }]}>{humidityStatus(30)?.advice}</Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.tag, { color: p.cautionText }]}>{HUMIDITY.safeMax}% 위</Text>
          <Text style={[styles.text, { color: p.muted, flex: 1 }]}>{humidityStatus(70)?.advice}</Text>
        </View>
      </Card>

      <Callout kind="tip">
        휴대폰에는 습도 센서가 없어서 디지털 습도계가 필요해요. 악기를 두는 방이나 케이스 안에 두되 창가나 에어컨 바람이 바로 닿는 곳은 피하고, 잰 값을 셋업 노트에 남겨 주세요.
      </Callout>

      <H2>내 악기 주변 습도</H2>
      {latest.length ? (
        latest.map(({ i, m }) => {
          const st = humidityStatus(m!.humidity);
          return (
            <Pressable
              key={i.id}
              onPress={() => router.push({ pathname: '/my/[id]', params: { id: i.id } })}
              style={[styles.inst, { backgroundColor: p.card, borderColor: p.border }]}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.name, { color: p.text }]}>{i.name}</Text>
                <Text style={[styles.small, { color: p.muted }]}>{m!.date} 기록</Text>
              </View>
              <Text style={[styles.hum, { color: toneColor(p, st?.tone) }]}>{m!.humidity}%</Text>
              <Text style={[styles.small, { color: toneColor(p, st?.tone), width: 64 }]}>{st?.text}</Text>
            </Pressable>
          );
        })
      ) : (
        <Text style={[styles.text, { color: p.muted }]}>셋업 노트에 방 습도를 적으면 악기별로 여기에 모여요.</Text>
      )}
      <Pressable onPress={() => router.push('/my/log')}>
        <Text style={[styles.link, { color: p.accent }]}>＋ 오늘 습도 기록하기</Text>
      </Pressable>
    </>
  );

  const alerts = (
    <>
      <H2>알림</H2>
      {!remindersSupported ? (
        <Callout kind="check">알림은 iOS·Android 앱에서 동작해요.</Callout>
      ) : null}
      {msg ? <Callout kind="caution">{msg}</Callout> : null}

      <Card>
        <View style={styles.switchRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.name, { color: p.text }]}>매주 습도 확인</Text>
            <Text style={[styles.small, { color: p.muted }]}>정한 요일·시간에 습도계를 보라고 알려 드려요</Text>
          </View>
          <Switch value={!!s.weekly} onValueChange={(v) => setWeekly(v)} disabled={!remindersSupported} />
        </View>
        <Chips
          options={WEEKDAYS.map((d, i) => ({ id: String(i + 1), label: d }))}
          selected={[String(weekday)]}
          onToggle={(id) => {
            setWeekday(Number(id));
            if (s.weekly) setWeekly(true, Number(id), hour);
          }}
        />
        <Chips
          options={HOURS.map((h) => ({ id: String(h), label: `${h}시` }))}
          selected={[String(hour)]}
          onToggle={(id) => {
            setHour(Number(id));
            if (s.weekly) setWeekly(true, weekday, Number(id));
          }}
        />
      </Card>

      <Card>
        <View style={styles.switchRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.name, { color: p.text }]}>환절기 셋업 점검</Text>
            <Text style={[styles.small, { color: p.muted }]}>3·6·9·12월 1일에 넥 휨과 줄 높이를 확인하라고 알려 드려요</Text>
          </View>
          <Switch value={!!s.seasonal} onValueChange={(v) => setSeasonal(v)} disabled={!remindersSupported} />
        </View>
      </Card>
    </>
  );

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
      {wide ? (
        <Columns weights={[3, 2]}>
          <View style={styles.column}>{humidity}</View>
          <View style={styles.column}>{alerts}</View>
        </Columns>
      ) : (
        <>
          {humidity}
          {alerts}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  column: { gap: 12 },
  intro: { fontSize: 15, lineHeight: 22 },
  big: { fontSize: 32, fontWeight: '800' },
  text: { fontSize: 14, lineHeight: 20 },
  small: { fontSize: 12, lineHeight: 17 },
  row: { flexDirection: 'row', gap: 10 },
  tag: { width: 64, fontSize: 13, fontWeight: '800' },
  inst: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderRadius: 14, padding: 14 },
  name: { fontSize: 16, fontWeight: '700' },
  hum: { fontSize: 22, fontWeight: '800' },
  link: { fontSize: 15, fontWeight: '700' },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
});
