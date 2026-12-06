import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { instrumentLabel } from '@/content';
import { historyOf, useGarage } from '@/state/garage';
import { Button } from '@/ui/form';
import { usePalette } from '@/ui/theme';
import { fmt } from '@/ui/format';

/** 내 기타 목록 */
export default function MyInstruments() {
  const p = usePalette();
  const { instruments, measurements } = useGarage();
  const count = (id: string) => measurements.filter((m) => m.instrumentId === id).length;

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={[styles.intro, { color: p.muted }]}>
        가지고 있는 기타를 등록하고, 셋업할 때마다 언제 무엇을 어떻게 했는지 노트로 남겨 두세요. 기타가 여러 대면 기타마다 노트가 따로 쌓여요. 노트는 이 기기에만 저장돼요.
      </Text>

      {instruments.map((i) => {
        const last = historyOf(measurements, i.id)[0];
        return (
          <Pressable
            key={i.id}
            onPress={() => router.push({ pathname: '/my/[id]', params: { id: i.id } })}
            style={[styles.card, { backgroundColor: p.card, borderColor: p.border }]}>
            <View style={styles.row}>
              <Text style={[styles.name, { color: p.text }]}>{i.name}</Text>
              <Text style={[styles.kind, { color: p.muted }]}>{`${instrumentLabel[i.kind]} · 노트 ${count(i.id)}개`}</Text>
            </View>
            {i.brand || i.model ? (
              <Text style={[styles.sub, { color: p.muted }]}>{[i.brand, i.model].filter(Boolean).join(' ')}</Text>
            ) : null}
            <Text style={[styles.sub, { color: p.text }]}>
              {last
                ? [
                    `마지막 노트 ${last.date}`,
                    last.relief != null ? `넥 휨 ${fmt(last.relief)}` : null,
                    last.actionBass != null || last.actionTreble != null ? `줄 높이 ${fmt(last.actionBass)} / ${fmt(last.actionTreble)}` : null,
                    last.humidity != null ? `습도 ${last.humidity}%` : null,
                  ]
                    .filter(Boolean)
                    .join(' · ')
                : '아직 노트가 없어요'}
            </Text>
          </Pressable>
        );
      })}

      {!instruments.length ? (
        <View style={[styles.empty, { borderColor: p.border }]}>
          <Text style={[styles.emptyTitle, { color: p.text }]}>등록된 기타가 없어요</Text>
          <Text style={[styles.sub, { color: p.muted }]}>
            브랜드·모델을 공장 출고 수치와 연결해 두면, 잰 값이 기준과 얼마나 다른지 바로 알려 드려요.
          </Text>
        </View>
      ) : null}

      <Button label="＋ 기타 추가" onPress={() => router.push('/my/edit')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 12, paddingBottom: 48 },
  intro: { fontSize: 15, lineHeight: 22 },
  card: { borderWidth: 1, borderRadius: 16, padding: 16, gap: 6 },
  row: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  name: { fontSize: 18, fontWeight: '800', flex: 1 },
  kind: { fontSize: 13 },
  sub: { fontSize: 14, lineHeight: 20 },
  empty: { borderWidth: 1, borderStyle: 'dashed', borderRadius: 16, padding: 20, gap: 6, alignItems: 'center' },
  emptyTitle: { fontSize: 16, fontWeight: '700' },
});
