import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { GarageProvider } from '@/state/garage';
import { InstrumentProvider } from '@/state/instrument';
import { useTabletRotation } from '@/ui/orientation';
import { usePalette } from '@/ui/theme';

export default function RootLayout() {
  const p = usePalette();
  useTabletRotation();
  return (
    <InstrumentProvider>
      <GarageProvider>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: p.bg },
          headerTintColor: p.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: p.bg },
          headerBackTitle: '뒤로',
        }}>
        <Stack.Screen name="index" options={{ title: 'Set It Yourself' }} />
        <Stack.Screen name="guide/[id]" options={{ title: '' }} />
        <Stack.Screen name="step/[id]" options={{ title: '' }} />
        <Stack.Screen name="tools" options={{ title: '공구 모음' }} />
        <Stack.Screen name="specs" options={{ title: '브랜드별 출고 세팅 스펙' }} />
        <Stack.Screen name="artists" options={{ title: '아티스트 셋업' }} />
        <Stack.Screen name="symptoms" options={{ title: '증상으로 찾기' }} />
        <Stack.Screen name="tuner" options={{ title: '튜너' }} />
        <Stack.Screen name="intonation" options={{ title: '인토네이션 도우미' }} />
        <Stack.Screen name="check" options={{ title: '연주 전 1분 점검' }} />
        <Stack.Screen name="glossary" options={{ title: '용어 사전' }} />
        <Stack.Screen name="identify" options={{ title: '내 기타 알아보기' }} />
        <Stack.Screen name="care" options={{ title: '습도 관리' }} />
        <Stack.Screen name="learn/index" options={{ title: '기초 지식' }} />
        <Stack.Screen name="learn/[id]" options={{ title: '' }} />
        <Stack.Screen name="my/index" options={{ title: '내 기타' }} />
        <Stack.Screen name="my/[id]" options={{ title: '' }} />
        <Stack.Screen name="my/edit" options={{ title: '기타 추가' }} />
        <Stack.Screen name="my/log" options={{ title: '셋업 노트' }} />
        <Stack.Screen name="my/shop" options={{ title: '수리점 방문 메모' }} />
        <Stack.Screen name="setup" options={{ title: '셋업 순서 도우미' }} />
        <Stack.Screen name="course" options={{ title: '초보 30일 코스' }} />
        <Stack.Screen name="measure" options={{ title: '사진으로 재기' }} />
        <Stack.Screen name="string-calc" options={{ title: '줄 장력 계산기' }} />
        <Stack.Screen name="metronome" options={{ title: '메트로놈' }} />
      </Stack>
      </GarageProvider>
    </InstrumentProvider>
  );
}
