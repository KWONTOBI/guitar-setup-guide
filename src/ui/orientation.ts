import { useEffect } from 'react';
import { Dimensions, Platform } from 'react-native';
import * as ScreenOrientation from 'expo-screen-orientation';

/**
 * 앱 설정은 세로 고정이에요(휴대폰). 아이패드는 iOS가 알아서 모든 방향을 허용하고,
 * 안드로이드 태블릿(짧은 변 600dp 이상)만 여기서 방향 고정을 풀어 가로 화면을 쓸 수 있게 해요.
 */
export function useTabletRotation() {
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const { width, height } = Dimensions.get('screen');
    if (Math.min(width, height) < 600) return;
    ScreenOrientation.unlockAsync().catch(() => {});
  }, []);
}
