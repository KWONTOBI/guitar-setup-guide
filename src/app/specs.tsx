import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { factorySpecs, fretText, mmText, otherSpecLabel, type FactorySpec, type Measure } from '@/content/references';
import { useInstrument } from '@/state/instrument';
import { Callout } from '@/ui/callout';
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
    <Card>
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
          value={`저음 ${v.bass ?? '-'}${v.bassMm ? ` (${v.bassMm}mm)` : ''} / 고음 ${v.treble ?? '-'}${v.trebleMm ? ` (${v.trebleMm}mm)` : ''}`}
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
          <Text2 label="확인 메모" value={s.retrievedNote} />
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

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={[styles.intro, { color: p.muted }]}>
        제조사가 공개한 공장 출고 셋업 값입니다. 내 셋업의 “출발점”으로 쓰세요. 브랜드마다 재는 프렛 위치가 다르니 꼭 함께 보세요.
      </Text>
      <InstrumentToggle />
      <Callout kind="caution">
        “확인 필요” 표시는 공식 페이지를 직접 열지 못하고 검색 결과 발췌로 확인한 값입니다. 출처 링크에서 원문을 한 번 확인하세요.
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

      {shown.map((s) => (
        <View key={s.id} style={{ gap: 6 }}>
          <Text style={[styles.brand, { color: p.text }]}>{s.brand}</Text>
          <SpecCard s={s} />
        </View>
      ))}
      <Text style={[styles.foot, { color: p.muted }]}>
        자료에 없는 브랜드: Schecter, Gibson SG/ES 등은 제조사가 공개한 수치를 찾지 못해 넣지 않았습니다.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 12, paddingBottom: 48 },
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
