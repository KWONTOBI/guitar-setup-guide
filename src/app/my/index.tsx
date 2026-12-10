import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { instrumentLabel } from '@/content';
import { useState } from 'react';

import { exportBackup, importBackup } from '@/state/files';
import { historyOf, parseBackup, today, useGarage } from '@/state/garage';
import { confirm } from '@/ui/confirm';
import { Button } from '@/ui/form';
import { Grid, usePageWidth } from '@/ui/layout';
import { isComputer } from '@/ui/device';
import { usePalette } from '@/ui/theme';
import { fmt } from '@/ui/format';

/** 내 기타 목록 */
export default function MyInstruments() {
  const p = usePalette();
  const { instruments, measurements, mergeBackup } = useGarage();
  const [msg, setMsg] = useState('');
  const pageWidth = usePageWidth();
  const count = (id: string) => measurements.filter((m) => m.instrumentId === id).length;

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
      <Text style={[styles.intro, { color: p.muted }]}>
        가지고 있는 기타를 등록하고, 셋업할 때마다 언제 무엇을 어떻게 했는지 노트로 남겨 두세요. 기타가 여러 대면 기타마다 노트가 따로 쌓여요. 노트는 이 기기에만 저장돼요.
      </Text>

      {instruments.length ? (
        <Grid max={3}>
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
        </Grid>
      ) : null}

      {!instruments.length ? (
        <View style={[styles.empty, { borderColor: p.border }]}>
          <Text style={[styles.emptyTitle, { color: p.text }]}>등록된 기타가 없어요</Text>
          <Text style={[styles.sub, { color: p.muted }]}>
            브랜드·모델을 출고 세팅 스펙과 연결해 두면, 잰 값이 기준과 얼마나 다른지 바로 알려 드려요.
          </Text>
        </View>
      ) : null}

      <Button label="＋ 기타 추가" onPress={() => router.push('/my/edit')} />

      <View style={[styles.backup, { borderColor: p.border }]}>
        <Text style={[styles.emptyTitle, { color: p.text }]}>백업</Text>
        <Text style={[styles.sub, { color: p.muted }]}>
          {isComputer
            ? '노트는 이 컴퓨터에만 있어서 프로그램을 지우거나 컴퓨터를 바꾸면 사라져요. 가끔 백업 파일을 만들어 메일이나 클라우드에 보관해 두세요. 사진은 백업 파일에 들어가지 않아요.'
            : '노트는 이 기기에만 있어서 앱을 지우거나 폰을 바꾸면 사라져요. 가끔 백업 파일을 만들어 메일이나 클라우드에 보관해 두세요. 사진은 백업 파일에 들어가지 않아요.'}
        </Text>
        <View style={styles.btns}>
          <View style={{ flex: 1 }}>
            <Button
              kind="secondary"
              label="백업 파일 만들기"
              disabled={!instruments.length}
              onPress={async () => {
                const json = JSON.stringify({ app: 'set-it-yourself', version: 1, exportedAt: today(), instruments, measurements }, null, 2);
                const ok = await exportBackup(json, `셋업노트-${today()}.json`);
                setMsg(ok ? '' : '이 기기에서는 파일 공유를 쓸 수 없어요.');
              }}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Button
              kind="secondary"
              label="백업 불러오기"
              onPress={async () => {
                const raw = await importBackup();
                if (!raw) return;
                const d = parseBackup(raw);
                if (!d) return setMsg('셋업 노트 백업 파일이 아니에요.');
                confirm(
                  '백업을 불러올까요?',
                  `기타 ${d.instruments.length}대, 노트 ${d.measurements.length}개. 지금 있는 노트는 그대로 두고 합쳐요.`,
                  () => {
                    mergeBackup(d);
                    setMsg('불러왔어요.');
                  },
                );
              }}
            />
          </View>
        </View>
        {msg ? <Text style={[styles.sub, { color: p.muted }]}>{msg}</Text> : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  intro: { fontSize: 15, lineHeight: 22 },
  card: { borderWidth: 1, borderRadius: 16, padding: 16, gap: 6, flexGrow: 1 },
  row: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  name: { fontSize: 18, fontWeight: '800', flex: 1 },
  kind: { fontSize: 13 },
  sub: { fontSize: 14, lineHeight: 20 },
  empty: { borderWidth: 1, borderStyle: 'dashed', borderRadius: 16, padding: 20, gap: 6, alignItems: 'center' },
  emptyTitle: { fontSize: 16, fontWeight: '700' },
  backup: { borderWidth: 1, borderRadius: 16, padding: 16, gap: 8, marginTop: 12 },
  btns: { flexDirection: 'row', gap: 8 },
});
