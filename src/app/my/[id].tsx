import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';


import { getGuide, instrumentLabel } from '@/content';
import { humidityStatus } from '@/content/humidity';
import { compare, specById, targetsOf, type Target } from '@/content/targets';

import { daysSince, historyOf, lastRestring, newId, today, trussText, useGarage, type Measurement, type MyInstrument } from '@/state/garage';
import { nextRestring } from '@/state/restring';
import { Callout } from '@/ui/callout';
import { ClipList } from '@/ui/clips';
import { Photos } from '@/ui/photos';
import { Trend } from '@/ui/trend';
import { confirm } from '@/ui/confirm';
import { Button } from '@/ui/form';
import { delta, fmt } from '@/ui/format';
import { Columns, usePageWidth, useWide } from '@/ui/layout';
import { Card, H2 } from '@/ui/parts';
import { usePalette, type Palette } from '@/ui/theme';

function toneColor(p: Palette, tone?: 'ok' | 'high' | 'low') {
  return tone === 'ok' ? p.tipText : tone ? p.cautionText : p.muted;
}

function TargetRow({ label, value, t, fret }: { label: string; value?: number; t?: Target; fret?: number }) {
  const p = usePalette();
  // 줄 높이는 같은 프렛에서 잰 값끼리만 비교
  const sameFret = !t?.fret || !fret || t.fret === fret;
  const c = sameFret ? compare(value, t) : undefined;
  return (
    <View style={styles.trow}>
      <Text style={[styles.tlabel, { color: p.muted }]}>{label}</Text>
      <View style={{ flex: 1 }}>
        <Text style={[styles.tvalue, { color: p.text }]}>
          {fmt(value)}
          {t ? <Text style={{ color: p.muted, fontWeight: '400', fontSize: 13 }}>{`  기준 ${t.mm}mm${t.fret ? ` (${t.fret}프렛)` : ''}`}</Text> : null}
        </Text>
        {c ? <Text style={{ color: toneColor(p, c.tone), fontSize: 13, fontWeight: '700' }}>{c.text}</Text> : null}
        {!sameFret && value !== undefined ? (
          <Text style={{ color: p.muted, fontSize: 12 }}>{`기준값은 ${t?.fret}프렛에서 잰 값이라, 다른 프렛에서 잰 값과는 비교하지 않아요`}</Text>
        ) : null}
      </View>
    </View>
  );
}

function Record({ m, prev }: { m: Measurement; prev?: Measurement }) {
  const p = usePalette();
  const { removeMeasurement } = useGarage();
  const parts: [string, number | undefined, number | undefined, string?][] = [
    ['넥 휨', m.relief, prev?.relief],
    [`줄 높이 저음${m.actionFret ? `(${m.actionFret}F)` : ''}`, m.actionBass, prev?.actionBass],
    ['줄 높이 고음', m.actionTreble, prev?.actionTreble],
    ['너트 틈', m.nutGap, prev?.nutGap],
    ['습도', m.humidity, prev?.humidity, '%'],
  ];
  return (
    <View style={[styles.record, { borderColor: p.border, backgroundColor: p.card }]}>
      <View style={styles.recordHead}>
        <Text style={[styles.date, { color: p.text }]}>{m.date}</Text>
        <Pressable onPress={() => router.push({ pathname: '/my/log', params: { instrument: m.instrumentId, id: m.id } })}>
          <Text style={{ color: p.accent, fontWeight: '700' }}>수정</Text>
        </Pressable>
        <Pressable onPress={() => confirm('노트를 삭제할까요?', m.date, () => removeMeasurement(m.id))}>
          <Text style={{ color: p.cautionText, fontWeight: '700' }}>삭제</Text>
        </Pressable>
      </View>
      {parts
        .filter(([, v]) => v !== undefined)
        .map(([label, v, pv, unit]) => {
          const d = delta(v, pv);
          return (
            <Text key={label} style={{ color: p.text, fontSize: 14 }}>
              {label} {fmt(v, unit)}
              {d ? <Text style={{ color: p.muted }}>{`  (지난번 대비 ${d})`}</Text> : null}
            </Text>
          );
        })}
      {m.strings ? <Text style={{ color: p.text, fontSize: 14 }}>새 줄 {m.strings}</Text> : null}
      {m.tuning ? <Text style={{ color: p.text, fontSize: 14 }}>튜닝 {m.tuning}</Text> : null}
      {m.truss ? <Text style={{ color: p.text, fontSize: 14 }}>트러스로드 {trussText(m.truss)}</Text> : null}
      {m.pickup ? (
        <Text style={{ color: p.text, fontSize: 14 }}>
          픽업 높이{' '}
          {[
            m.pickup.neckBass != null || m.pickup.neckTreble != null ? `넥 ${fmt(m.pickup.neckBass)} / ${fmt(m.pickup.neckTreble)}` : null,
            m.pickup.bridgeBass != null || m.pickup.bridgeTreble != null ? `브릿지 ${fmt(m.pickup.bridgeBass)} / ${fmt(m.pickup.bridgeTreble)}` : null,
          ]
            .filter(Boolean)
            .join(' · ')}
        </Text>
      ) : null}
      {m.work?.length ? (
        <Text style={{ color: p.muted, fontSize: 13 }}>
          한 작업: {m.work.map((w) => getGuide(w)?.title ?? w).join(', ')}
        </Text>
      ) : null}
      {m.memo ? <Text style={{ color: p.muted, fontSize: 13 }}>{m.memo}</Text> : null}
      {m.photos?.length ? <Photos value={m.photos} /> : null}
      {m.clips?.length ? <ClipList clips={m.clips.map((uri, i) => ({ uri, label: `녹음 ${i + 1}` }))} /> : null}
    </View>
  );
}

/** 다음에 할 일 목록 */
function Todos({ inst }: { inst: MyInstrument }) {
  const p = usePalette();
  const { saveInstrument } = useGarage();
  const [text, setText] = useState('');
  const todos = inst.todos ?? [];
  const set = (t: MyInstrument['todos']) => saveInstrument({ ...inst, todos: t });
  const add = () => {
    const v = text.trim();
    if (!v) return;
    set([...todos, { id: newId(), text: v, date: today() }]);
    setText('');
  };
  const open = todos.filter((t) => !t.done);
  const done = todos.filter((t) => t.done);
  return (
    <Card>
      {open.length ? null : <Text style={[styles.small, { color: p.muted }]}>할 일이 없어요. 셋업 노트의 ‘다음에 할 일’에 적으면 여기에 모여요.</Text>}
      {[...open, ...done].map((t) => (
        <Pressable
          key={t.id}
          onPress={() => set(todos.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: !!t.done }}
          style={styles.todo}>
          <View style={[styles.box, { borderColor: t.done ? p.tipText : p.border, backgroundColor: t.done ? p.tipText : 'transparent' }]}>
            {t.done ? <Text style={{ color: p.card, fontWeight: '900', fontSize: 12 }}>✓</Text> : null}
          </View>
          <Text style={{ flex: 1, fontSize: 15, color: t.done ? p.muted : p.text, textDecorationLine: t.done ? 'line-through' : 'none' }}>{t.text}</Text>
          <Text style={{ color: p.muted, fontSize: 12 }}>{t.date.slice(5)}</Text>
        </Pressable>
      ))}
      <View style={[styles.addRow, { borderColor: p.border }]}>
        <TextInput
          value={text}
          onChangeText={setText}
          onSubmitEditing={add}
          placeholder="할 일 추가"
          placeholderTextColor={p.muted}
          style={{ flex: 1, minWidth: 0, color: p.text, fontSize: 15, paddingVertical: 8 }}
          accessibilityLabel="할 일 추가"
          returnKeyType="done"
        />
        <Pressable onPress={add}>
          <Text style={{ color: p.accent, fontWeight: '800' }}>추가</Text>
        </Pressable>
      </View>
      {done.length ? (
        <Pressable onPress={() => set(open)}>
          <Text style={{ color: p.muted, fontSize: 13 }}>{`끝낸 일 ${done.length}개 지우기`}</Text>
        </Pressable>
      ) : null}
    </Card>
  );
}

/** 내 악기 한 대: 정보, 기준과 비교, 측정 기록 */
export default function InstrumentDetail() {
  const p = usePalette();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { instruments, measurements } = useGarage();
  const inst = instruments.find((i) => i.id === id);
  const wide = useWide();
  const pageWidth = usePageWidth();
  if (!inst) return <Text style={{ color: p.text, padding: 16 }}>기타를 찾을 수 없어요.</Text>;

  const hist = historyOf(measurements, inst.id);
  const last = hist.find((m) => m.relief !== undefined || m.actionBass !== undefined || m.actionTreble !== undefined) ?? hist[0];
  const rs = lastRestring(measurements, inst.id);
  const rsDays = rs ? daysSince(rs.date) : undefined;
  const due = nextRestring(inst, measurements);
  const dueIn = due ? -daysSince(due) : undefined;
  const pts = (k: 'relief' | 'actionBass' | 'actionTreble' | 'humidity') =>
    hist.filter((m) => m[k] !== undefined).map((m) => ({ date: m.date, v: m[k] as number }));
  const spec = specById(inst.specId);
  const t = targetsOf(spec);
  const restring = getGuide('restring');
  const opt = (c: string, v?: string) => restring?.choices?.find((x) => x.id === c)?.options.find((o) => o.id === v)?.label;

  const info = (
    <>
      <Card>
        <Text style={[styles.sub, { color: p.muted }]}>
          {[instrumentLabel[inst.kind], inst.brand, inst.model].filter(Boolean).join(' · ')}
        </Text>
        {[
          ['줄 굵기', inst.stringGauge],
          ['튜닝', inst.tuning],
          ['브릿지', opt('bridge', inst.bridge)],
          ['줄감개', opt('tuner', inst.tuner)],
          ['메모', inst.memo],
        ]
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <View key={k} style={styles.trow}>
              <Text style={[styles.tlabel, { color: p.muted }]}>{k}</Text>
              <Text style={{ color: p.text, flex: 1, fontSize: 14 }}>{v}</Text>
            </View>
          ))}
        {rs ? (
          <View style={styles.trow}>
            <Text style={[styles.tlabel, { color: p.muted }]}>마지막 줄 교체</Text>
            <Text style={{ color: p.text, flex: 1, fontSize: 14 }}>
              {rs.date}
              {rsDays !== undefined && rsDays >= 0 ? ` (${rsDays === 0 ? '오늘' : `${rsDays}일 전`})` : ''}
            </Text>
          </View>
        ) : null}
        {due ? (
          <View style={styles.trow}>
            <Text style={[styles.tlabel, { color: p.muted }]}>다음 줄 교체</Text>
            <Text style={{ color: dueIn !== undefined && dueIn <= 0 ? p.cautionText : p.text, flex: 1, fontSize: 14, fontWeight: dueIn !== undefined && dueIn <= 0 ? '700' : '400' }}>
              {due}
              {dueIn !== undefined ? (dueIn > 0 ? ` (${dueIn}일 남음)` : dueIn === 0 ? ' (오늘)' : ` (${-dueIn}일 지남)`) : ''}
            </Text>
          </View>
        ) : null}
        {[
          ['구매일', inst.purchaseDate],
          ['구매 가격', inst.purchasePrice],
          ['구매처', inst.purchasePlace],
          ['시리얼 번호', inst.serial],
        ]
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <View key={k} style={styles.trow}>
              <Text style={[styles.tlabel, { color: p.muted }]}>{k}</Text>
              <Text style={{ color: p.text, flex: 1, fontSize: 14 }} selectable>{v}</Text>
            </View>
          ))}
        {inst.photos?.length ? <Photos value={inst.photos} /> : null}
        <Pressable onPress={() => router.push({ pathname: '/my/edit', params: { id: inst.id } })}>
          <Text style={{ color: p.accent, fontWeight: '700' }}>정보 수정</Text>
        </Pressable>
      </Card>
    </>
  );

  const todos = (
    <>
      <H2>다음에 할 일</H2>
      <Todos inst={inst} />
      <Button kind="secondary" label="🧾 리페어맨에게 보여 줄 메모 만들기" onPress={() => router.push({ pathname: '/my/shop', params: { id: inst.id } })} />
    </>
  );

  const status = (
    <>
      <H2>지금 상태</H2>
      <Card>
        {last ? <Text style={[styles.sub, { color: p.muted }]}>{last.date} 기록 기준</Text> : null}
        <TargetRow label="넥 휨" value={last?.relief} t={t.relief} />
        <TargetRow label="줄 높이 · 저음" value={last?.actionBass} t={t.actionBass} fret={last?.actionFret} />
        <TargetRow label="줄 높이 · 고음" value={last?.actionTreble} t={t.actionTreble} fret={last?.actionFret} />
        {spec ? (
          <Text style={[styles.small, { color: p.muted }]}>
            기준: {spec.brand} 출고 세팅 스펙{spec.needsCheck ? ' (확인 필요 표시가 있는 값)' : ''}
          </Text>
        ) : (
          <Text style={[styles.small, { color: p.muted }]}>‘정보 수정’에서 브랜드별 출고 세팅 스펙과 연결하면 기준값과 비교해 드려요.</Text>
        )}
      </Card>

      {(() => {
        const h = hist.find((m) => m.humidity !== undefined);
        const st = humidityStatus(h?.humidity);
        return st && (st.tone === 'dry' || st.tone === 'humid') ? (
          <Callout kind="caution">{`최근 습도 ${h?.humidity}% · ${st.text}. ${st.advice}`}</Callout>
        ) : null;
      })()}

      <Button label="＋ 셋업 노트 쓰기" onPress={() => router.push({ pathname: '/my/log', params: { instrument: inst.id } })} />
      {inst.bridge && inst.tuner ? (
        <Button
          kind="secondary"
          label="내 브릿지·줄감개로 줄 교체 시작"
          onPress={() =>
            router.push({
              pathname: '/step/[id]',
              params: { id: 'restring', sel: JSON.stringify({ bridge: inst.bridge, tuner: inst.tuner }) },
            })
          }
        />
      ) : null}
    </>
  );

  const graphs = (
    <>
      {pts('relief').length + pts('actionBass').length + pts('humidity').length > 2 ? (
        <>
          <H2>변화 그래프</H2>
          <Card>
            <Trend title="넥 휨" unit="mm" series={[{ label: '넥 휨', color: p.accent, points: pts('relief') }]} />
            <Trend
              title="줄 높이"
              unit="mm"
              series={[
                { label: '저음 쪽', color: p.accent, points: pts('actionBass') },
                { label: '고음 쪽', color: p.checkText, points: pts('actionTreble') },
              ]}
            />
            <Trend title="습도" unit="%" series={[{ label: '습도', color: p.tipText, points: pts('humidity') }]} />
            <Text style={[styles.small, { color: p.muted }]}>
              습도가 오르면 넥이 앞으로 휘어 넥 휨과 줄 높이가 커지고, 마르면 반대로 움직이는 경우가 많아요. 두 그래프를 나란히 보면 내 기타의 계절 패턴이 보여요.
            </Text>
          </Card>
        </>
      ) : null}
    </>
  );

  const clips = (
    <>
      {hist.some((m) => m.clips?.length) ? (
        <>
          <H2>소리 비교</H2>
          <Card>
            <Text style={[styles.small, { color: p.muted }]}>날짜순으로 모아 봤어요. 하나씩 들어 보며 셋업 전후를 비교해 보세요.</Text>
            <ClipList
              clips={[...hist]
                .reverse()
                .flatMap((m) => (m.clips ?? []).map((uri, i) => ({ uri, label: `${m.date} · 녹음 ${i + 1}${m.work?.length ? ` · ${m.work.map((w) => getGuide(w)?.title ?? w).join(', ')}` : ''}` })))}
            />
          </Card>
        </>
      ) : null}
    </>
  );

  const notes = (
    <>
      <H2>셋업 노트</H2>
      {hist.length ? (
        hist.map((m, i) => <Record key={m.id} m={m} prev={hist[i + 1]} />)
      ) : (
        <Text style={[styles.sub, { color: p.muted }]}>
          언제 무엇을 어떻게 바꿨는지 적어 두세요. 줄 교체, 트러스로드 조정, 픽업 높이, 잰 값까지 한곳에 모이면 다음 셋업 때 그대로 따라 할 수 있고, 계절마다 넥이 어떻게 움직이는지도 보여요.
        </Text>
      )}
    </>
  );

  return (
    <>
      <Stack.Screen options={{ title: inst.name }} />
      <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
        {wide ? (
          <Columns weights={[1, 1]}>
            <View style={styles.column}>
              {info}
              {todos}
              {status}
            </View>
            <View style={styles.column}>
              {graphs}
              {clips}
              {notes}
            </View>
          </Columns>
        ) : (
          <>
            {info}
            {todos}
            {status}
            {graphs}
            {clips}
            {notes}
          </>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  column: { gap: 12 },
  sub: { fontSize: 14, lineHeight: 20 },
  small: { fontSize: 12, lineHeight: 17 },
  trow: { flexDirection: 'row', gap: 10 },
  tlabel: { width: 96, fontSize: 13, paddingTop: 2 },
  tvalue: { fontSize: 17, fontWeight: '700' },
  record: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 4 },
  recordHead: { flexDirection: 'row', gap: 14, alignItems: 'center', marginBottom: 2 },
  date: { fontSize: 16, fontWeight: '800', flex: 1 },
  todo: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 4 },
  box: { width: 20, height: 20, borderRadius: 6, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  addRow: { flexDirection: 'row', alignItems: 'center', gap: 10, borderTopWidth: 1, marginTop: 4, paddingTop: 4 },
});
