import { Alert, Platform } from 'react-native';

/** 확인 창 (웹에서는 브라우저 confirm) */
export function confirm(title: string, message: string, onOk: () => void) {
  if (Platform.OS === 'web') {
    if (globalThis.confirm?.(`${title}\n${message}`)) onOk();
    return;
  }
  Alert.alert(title, message, [
    { text: '취소', style: 'cancel' },
    { text: '삭제', style: 'destructive', onPress: onOk },
  ]);
}
