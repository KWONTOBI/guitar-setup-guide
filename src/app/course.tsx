import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { course } from '@/content/course';
import { resetCourse, toggleDay, useCourse } from '@/state/course';
import { confirm } from '@/ui/confirm';
import { Button } from '@/ui/form';
import { Grid, usePageWidth } from '@/ui/layout';
import { usePalette } from '@/ui/theme';

/** 초보 30일 코스 */
export default function Course() {
  const p = usePalette();
  const done = useCourse();
  const next = course.findIndex((_, i) => !done.includes(i));
  const pageWidth = usePageWidth();

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
      <Text style={[styles.intro, { color: p.muted }]}>
        하루 5~10분씩, 기타를 하나씩 알아 가는 순서예요. 꼭 하루에 하나가 아니어도 돼요. 끝낸 날을 체크하면 다음 할 일이 홈 화면에 떠요.
      </Text>
      <Text style={{ color: p.text, fontWeight: '800', fontSize: 16 }}>{`30일 중 ${done.length}일 끝`}</Text>
      <Grid max={3} gap={10}>
        {course.map((d, i) => {
          const on = done.includes(i);
          const isNext = i === next;
          return (
            <View
              key={d.title}
              style={[styles.day, { backgroundColor: on ? p.tipBg : p.card, borderColor: isNext ? p.accent : on ? p.tipText : p.border }, isNext && { borderWidth: 2 }]}>
              <Pressable onPress={() => toggleDay(i)} style={styles.head} accessibilityRole="checkbox" accessibilityState={{ checked: on }}>
                <View style={[styles.box, { borderColor: on ? p.tipText : p.border, backgroundColor: on ? p.tipText : 'transparent' }]}>
                  {on ? <Text style={{ color: p.card, fontWeight: '900' }}>✓</Text> : null}
                </View>
                <Text style={[styles.n, { color: p.accent }]}>{`${i + 1}일`}</Text>
                <Text style={[styles.title, { color: p.text }]}>{d.title}</Text>
              </Pressable>
              <Text style={[styles.todo, { color: p.muted }]}>{d.todo}</Text>
              <Pressable onPress={() => router.push(d.link.href)}>
                <Text style={[styles.link, { color: p.accent }]}>{`${d.link.label} →`}</Text>
              </Pressable>
            </View>
          );
        })}
      </Grid>
      <Button kind="secondary" label="처음부터 다시" onPress={() => confirm('코스를 처음부터 다시 할까요?', '체크한 날이 모두 지워져요.', resetCourse)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 10, paddingBottom: 48 },
  intro: { fontSize: 15, lineHeight: 22 },
  day: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 6, flexGrow: 1 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  box: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  n: { fontSize: 13, fontWeight: '800', width: 34 },
  title: { fontSize: 16, fontWeight: '700', flex: 1 },
  todo: { fontSize: 14, lineHeight: 20, marginLeft: 76 },
  link: { fontSize: 14, fontWeight: '700', marginLeft: 76 },
});
