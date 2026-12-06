import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { InstrumentProvider } from '@/state/instrument';
import { usePalette } from '@/ui/theme';

export default function RootLayout() {
  const p = usePalette();
  return (
    <InstrumentProvider>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: p.bg },
          headerTintColor: p.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: p.bg },
          headerBackTitle: '뒤로',
        }}>
        <Stack.Screen name="index" options={{ title: '기타 셋업 가이드' }} />
        <Stack.Screen name="guide/[id]" options={{ title: '' }} />
        <Stack.Screen name="step/[id]" options={{ title: '' }} />
        <Stack.Screen name="tools" options={{ title: '공구 모음' }} />
        <Stack.Screen name="specs" options={{ title: '공장 출고 수치' }} />
        <Stack.Screen name="artists" options={{ title: '아티스트 셋업' }} />
      </Stack>
    </InstrumentProvider>
  );
}
