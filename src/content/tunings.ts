import type { Instrument } from '@/types/guide';

export interface Tuning {
  id: string;
  label: string;
  /** 낮은 줄부터 MIDI 번호 */
  strings: number[];
}

// E2=40, A2=45, D3=50, G3=55, B3=59, E4=64 / 베이스 B0=23, E1=28, A1=33, D2=38, G2=43
export const tunings: Record<Instrument, Tuning[]> = {
  'electric-guitar': [
    { id: 'standard', label: '스탠다드', strings: [40, 45, 50, 55, 59, 64] },
    { id: 'drop-d', label: '드롭 D', strings: [38, 45, 50, 55, 59, 64] },
    { id: 'half-down', label: '반음 내림', strings: [39, 44, 49, 54, 58, 63] },
    { id: 'whole-down', label: '온음 내림', strings: [38, 43, 48, 53, 57, 62] },
  ],
  bass: [
    { id: 'standard', label: '4현 스탠다드', strings: [28, 33, 38, 43] },
    { id: 'five', label: '5현 (Low B)', strings: [23, 28, 33, 38, 43] },
    { id: 'drop-d', label: '드롭 D', strings: [26, 33, 38, 43] },
    { id: 'half-down', label: '반음 내림', strings: [27, 32, 37, 42] },
  ],
};
