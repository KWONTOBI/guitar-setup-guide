import { useColorScheme } from 'react-native';

const light = {
  bg: '#FAF7F2',
  card: '#FFFFFF',
  text: '#1F1A17',
  muted: '#6B625B',
  border: '#E6DED4',
  accent: '#B5651D', // 로즈우드/선버스트 느낌의 주황 갈색
  accentText: '#FFFFFF',
  tipBg: '#EEF6EE',
  tipText: '#245C2A',
  cautionBg: '#FDEDEA',
  cautionText: '#8A2414',
  checkBg: '#EEF2FA',
  checkText: '#1E3A6E',
};

const dark: typeof light = {
  bg: '#141210',
  card: '#1F1C19',
  text: '#F3EEE8',
  muted: '#A79D93',
  border: '#34302B',
  accent: '#E08A3C',
  accentText: '#141210',
  tipBg: '#18291A',
  tipText: '#A6D8AB',
  cautionBg: '#331914',
  cautionText: '#F2A796',
  checkBg: '#18213A',
  checkText: '#A9C1F0',
};

export type Palette = typeof light;

export function usePalette(): Palette {
  return useColorScheme() === 'dark' ? dark : light;
}
