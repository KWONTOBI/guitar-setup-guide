import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { factorySpecs, fretText, mmText, otherSpecLabel, type FactorySpec, type Measure } from '@/content/references';
import { useInstrument } from '@/state/instrument';
import { Callout } from '@/ui/callout';
import { Grid, usePageWidth } from '@/ui/layout';
import { Card, InstrumentToggle } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

function Row({ label, m }: { label: string; m?: Measure | null }) {
  const p = usePalette();
  if (!m) return null;
  const mm = mmText(m);
  const where = fretText(m);
  return (
    <View style={styles.row}>
      <Text style={[styles.label, { color: p.muted }]}>{label}</Text>
      <View style={{ flex: 1 }}>
        <Text style={[styles.big, { color: p.text }]}>{mm ?? m.value}</Text>
        <Text style={[styles.small, { color: p.muted }]}>
          {[m.value && mm && m.value.replace(/\s/g, '') !== mm ? m.value : null, where ? `${where}에서 잼` : null]
            .filter(Boolean)
            .join(' · ')}
        </Text>
      </View>
    </View>
  );
}

function Text2({ label, value }: { label: string; value?: string | null }) {
  const p = usePalette();
  if (!value) return null;
  return (
    <View style={styles.row}>
      <Text style={[styles.label, { color: p.muted }]}>{label}</Text>
      <Text style={[styles.small, { color: p.text, flex: 1 }]}>{value}</Text>
    </View>
  );
}

/** 중첩된 값을 사람이 읽을 수 있는 한 줄로 */
function plain(v: unknown): string {
  if (v == null) return '';
  if (typeof v === 'string' || typeof v === 'number') return String(v);
  if (Array.isArray(v)) return v.map(plain).join(' / ');
  const o = v as Record<string, unknown>;
  // value 문장에 이미 mm 값이 들어 있으면 따로 붙은 mm 칸은 생략
  const hasMm = typeof o.value === 'string' && /mm/.test(o.value);
  return Object.entries(o)
    .filter(([k]) => !(k === 'mm' && hasMm))
    .map(([k, x]) => (k === 'value' ? plain(x) : k === 'mm' ? `(${plain(x)}mm)` : `${otherSpecLabel[k] ?? k}: ${plain(x)}`))
    .join(' ');
}

function SpecCard({ s }: { s: FactorySpec }) {
  const p = usePalette();
  const [open, setOpen] = useState(false);
  return (
    <Card fill>
      <View style={styles.head}>
        <Text style={[styles.models, { color: p.text }]}>{s.models}</Text>
        {s.needsCheck ? (
          <Text style={[styles.badge, { backgroundColor: p.cautionBg, color: p.cautionText }]}>확인 필요</Text>
        ) : (
          <Text style={[styles.badge, { backgroundColor: p.tipBg, color: p.tipText }]}>제조사 자료</Text>
        )}
      </View>
      <Text2 label="지판 곡률" value={s.fingerboardRadius} />
      <Row label="넥 휨" m={s.neckRelief} />
      <Row label="줄 높이 · 저음" m={s.actionBass} />
      <Row label="줄 높이 · 고음" m={s.actionTreble} />
      {s.pickupHeight?.values?.map((v) => (
        <Text2
          key={v.pickupType ?? 'pickup'}
          label={`픽업 · ${v.pickupType ?? ''}`}
          value={`저음 ${v.bassMm ? `${v.bassMm}mm` : (v.bass ?? '-')} / 고음 ${v.trebleMm ? `${v.trebleMm}mm` : (v.treble ?? '-')}`}
        />
      ))}
      <Text2 label="출고 줄" value={s.stringGauge} />
      <Text2 label="튜닝" value={s.tuning} />

      <Pressable onPress={() => setOpen(!open)}>
        <Text style={[styles.more, { color: p.accent }]}>{open ? '▲ 접기' : '▼ 재는 법·자세한 설명·출처'}</Text>
      </Pressable>
      {open ? (
        <View style={styles.detail}>
          <Text2 label="넥 휨 재는 법" value={s.neckRelief?.method} />
          <Text2 label="줄 높이 재는 법" value={s.actionMethod} />
          <Text2 label="픽업 재는 법" value={s.pickupHeight?.method} />
          <Text2 label="인토네이션" value={s.intonationMethod} />
          <Text2 label="너트" value={s.nutNotes} />
          {s.otherSpecs
            ? Object.entries(s.otherSpecs).map(([k, v]) => (
                <Text2 key={k} label={otherSpecLabel[k] ?? k} value={plain(v)} />
              ))
            : null}
          {s.sourceUrls?.map((u) => (
            <Pressable key={u} onPress={() => Linking.openURL(u)}>
              <Text style={[styles.link, { color: p.accent }]} numberOfLines={1}>
                🔗 {u}
              </Text>
            </Pressable>
          ))}
        </View>
      ) : null}
    </Card>
  );
}

export default function Specs() {
  const p = usePalette();
  const { instrument } = useInstrument();
  const kind = instrument === 'bass' ? 'bass' : 'guitar';
  const list = factorySpecs.filter((s) => s.instrument === kind);
  const brands = [...new Set(list.map((s) => s.brand))];
  const [brand, setBrand] = useState<string | null>(null);
  const shown = brand ? list.filter((s) => s.brand === brand) : list;
  const pageWidth = usePageWidth();

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
      <Text style={[styles.intro, { color: p.muted }]}>
        제조사가 공개한 출고 세팅 값이에요. 내 셋업의 “출발점”으로 쓰세요. 브랜드마다 줄 높이와 넥 휨을 재는 프렛(12·14·17프렛 등)이 달라서, 값 아래 적힌 “○프렛에서 잼”을 꼭 함께 보세요. 인치로 발표된 값은 mm로 바꿔 보여 줘요.
      </Text>
      <InstrumentToggle />
      <Callout kind="caution">
        “확인 필요” 표시가 붙은 값은 따라 하기 전에 아래 출처 링크의 제조사 원문에서 한 번 더 확인하세요. 트러스로드를 한 번에 돌리는 양(1/4~1/2바퀴)과 다시 잴 때까지 기다리는 시간(몇 분~다음 날)도 제조사마다 다르게 안내해요. 처음이라면 넥 휨 가이드대로 한 번에 1/16바퀴씩만 돌려요. 다시 튜닝해 바로 한 번 재고, 한 시간 이상(여유가 있으면 하루) 지나 한 번 더 재는 편이 안전해요.
      </Callout>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {[null, ...brands].map((b) => {
          const on = brand === b;
          return (
            <Pressable
              key={b ?? 'all'}
              onPress={() => setBrand(b)}
              style={[styles.chip, { borderColor: on ? p.accent : p.border, backgroundColor: on ? p.accent : p.card }]}>
              <Text style={{ color: on ? p.accentText : p.text, fontWeight: '600' }}>{b ?? '전체'}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Grid max={3}>
        {shown.map((s) => (
          <View key={s.id} style={{ gap: 6, flexGrow: 1 }}>
            <Text style={[styles.brand, { color: p.text }]}>{s.brand}</Text>
            <SpecCard s={s} />
          </View>
        ))}
      </Grid>
      <Text style={[styles.foot, { color: p.muted }]}>
        Schecter, Gibson SG·ES처럼 제조사가 셋업 수치를 공개하지 않은 모델은 목록에 없어요.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  intro: { fontSize: 15, lineHeight: 22 },
  chips: { gap: 8, paddingVertical: 4 },
  chip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
  brand: { fontSize: 17, fontWeight: '800', marginTop: 8 },
  head: { flexDirection: 'row', gap: 8, alignItems: 'flex-start' },
  models: { flex: 1, fontSize: 14, fontWeight: '600', lineHeight: 20 },
  badge: { fontSize: 12, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, overflow: 'hidden' },
  row: { flexDirection: 'row', gap: 10 },
  label: { width: 96, fontSize: 13, paddingTop: 2 },
  big: { fontSize: 17, fontWeight: '700' },
  small: { fontSize: 13, lineHeight: 19 },
  more: { fontSize: 14, fontWeight: '700', paddingTop: 4 },
  detail: { gap: 8 },
  link: { fontSize: 13 },
  foot: { fontSize: 12, lineHeight: 18, marginTop: 8 },
});
