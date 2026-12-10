import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { cameraSupported, pickPhoto } from '@/state/files';
import { Callout } from '@/ui/callout';
import { Button } from '@/ui/form';
import { Columns, usePageWidth, useWide } from '@/ui/layout';
import { H2 } from '@/ui/parts';
import { usePalette } from '@/ui/theme';

type Pt = { x: number; y: number };

const steps = [
  '자에서 눈금 하나를 눌러요 (예: 0mm)',
  '그 눈금에서 떨어진 다른 눈금을 눌러요 (예: 5mm)',
  '프렛 맨 윗면을 눌러요',
  '줄 아랫면을 눌러요',
];

/** 넓은 화면에서 사진이 너무 길어지지 않게 하는 최대 높이 */
const PHOTO_MAX_H = 640;

const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);

/** 사진에 찍힌 자 눈금으로 줄 높이 같은 작은 거리를 잽니다 */
export default function Measure() {
  const p = usePalette();
  const [uri, setUri] = useState<string | null>(null);
  const [ratio, setRatio] = useState(1);
  const [pts, setPts] = useState<Pt[]>([]);
  const [known, setKnown] = useState('5');
  const box = useRef<React.ComponentRef<typeof View>>(null);

  useEffect(() => {
    if (!uri) return;
    Image.getSize(uri, (w, h) => setRatio(h / w));
  }, [uri]);

  const choose = async (src: 'library' | 'camera') => {
    const u = await pickPhoto(src);
    if (u) {
      setUri(u);
      setPts([]);
    }
  };

  const k = Number(known.replace(',', '.'));
  const scale = pts.length >= 2 && k > 0 ? k / dist(pts[0], pts[1]) : null; // mm per px
  const result = scale && pts.length >= 4 ? dist(pts[2], pts[3]) * scale : null;

  const wide = useWide();
  const pageWidth = usePageWidth();

  const head = (
    <>
      <Text style={[styles.intro, { color: p.muted }]}>
        자를 12프렛 위에 세우고, 자 눈금과 줄이 함께 나오게 옆에서 찍어요. 사진 위를 차례로 누르면 프렛에서 줄까지의 거리(줄 높이)를 계산해 줘요.
      </Text>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Button label="📁 사진 고르기" kind={uri ? 'secondary' : 'primary'} onPress={() => choose('library')} />
        </View>
        {cameraSupported ? (
          <View style={{ flex: 1 }}>
            <Button label="📷 찍기" kind="secondary" onPress={() => choose('camera')} />
          </View>
        ) : null}
      </View>
    </>
  );

  const photo = uri ? (
    <>
      <Text style={[styles.step, { color: pts.length < 4 ? p.accent : p.tipText }]}>
        {pts.length < 4 ? `${pts.length + 1}/4 · ${steps[pts.length]}` : '다 눌렀어요'}
      </Text>
      <Pressable
        ref={box}
        onPress={(e) => {
          if (pts.length >= 4) return;
          const { pageX, pageY } = e.nativeEvent;
          box.current?.measureInWindow((x, y) => setPts((cur) => [...cur, { x: pageX - x, y: pageY - y }]));
        }}
        style={[{ width: '100%', aspectRatio: 1 / ratio }, wide && { maxWidth: PHOTO_MAX_H / ratio, alignSelf: 'center' }]}>
        <Image source={{ uri }} style={StyleSheet.absoluteFill} resizeMode="contain" />
        {pts.map((pt, i) => (
          <View
            key={i}
            pointerEvents="none"
            style={[styles.dot, { left: pt.x - 9, top: pt.y - 9, borderColor: i < 2 ? '#2f80ed' : '#eb5757' }]}
          />
        ))}
      </Pressable>
    </>
  ) : null;

  const controls = uri ? (
    <>
      <View style={styles.row}>
        <Text style={{ color: p.text, fontSize: 15 }}>두 눈금 사이 거리</Text>
        <TextInput
          value={known}
          onChangeText={setKnown}
          keyboardType="decimal-pad"
          style={[styles.input, { color: p.text, borderColor: p.border, backgroundColor: p.card }]}
        />
        <Text style={{ color: p.text, fontSize: 15 }}>mm</Text>
      </View>
      {result !== null ? (
        <View style={[styles.result, { backgroundColor: p.tipBg, borderColor: p.tipText }]}>
          <Text style={{ color: p.tipText, fontSize: 13, fontWeight: '700' }}>프렛에서 줄까지</Text>
          <Text style={{ color: p.text, fontSize: 40, fontWeight: '900' }}>{`약 ${result.toFixed(1)}mm`}</Text>
        </View>
      ) : null}
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Button label="하나 지우기" kind="secondary" onPress={() => setPts(pts.slice(0, -1))} />
        </View>
        <View style={{ flex: 1 }}>
          <Button label="처음부터" kind="secondary" onPress={() => setPts([])} />
        </View>
      </View>
    </>
  ) : null;

  const help = (
    <>
      <H2>정확하게 찍는 법</H2>
      <Callout kind="tip">
        휴대폰을 프렛과 같은 높이에 두고 정면에서 찍어요. 비스듬히 찍으면 값이 달라져요. 자는 줄 바로 옆에 붙여 세워서, 카메라에서 자 눈금과 줄까지의 거리가 같게 해야 해요. 가까이에서 크게 찍을수록 정확하지만, 0.1mm 차이까지 믿기는 어려워요. 정확한 값은 줄 높이 게이지로 재세요.
      </Callout>
    </>
  );

  return (
    <ScrollView contentContainerStyle={[styles.page, pageWidth]}>
      {wide ? (
        <Columns weights={[3, 2]}>
          <View style={styles.column}>
            {head}
            {photo}
          </View>
          <View style={styles.column}>
            {controls}
            {help}
          </View>
        </Columns>
      ) : (
        <>
          {head}
          {photo}
          {controls}
          {help}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, paddingBottom: 48 },
  intro: { fontSize: 15, lineHeight: 22 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  step: { fontSize: 16, fontWeight: '800' },
  dot: { position: 'absolute', width: 18, height: 18, borderRadius: 9, borderWidth: 3, backgroundColor: 'rgba(255,255,255,0.4)' },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 8, width: 70, fontSize: 16, textAlign: 'center' },
  column: { gap: 12 },
  result: { borderWidth: 1, borderRadius: 14, padding: 14, alignItems: 'center' },
});
