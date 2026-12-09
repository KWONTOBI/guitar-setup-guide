// 다다리오 XL 니켈 공식 장력표 (줄당 파운드, 1번 줄부터)
// 기타 표는 25.5인치(647.7mm), 베이스 표는 34인치(863.6mm) 기준
export interface StringSet {
  id: string;
  label: string;
  kind: 'guitar' | 'bass';
  /** 표가 만들어진 튜닝: 스탠다드에서 몇 반음 내렸는지 */
  chartDown: number;
  lbs: number[];
  note?: string;
}

export const LB = 0.4536;
export const GUITAR_CHART_MM = 647.7;
export const BASS_CHART_MM = 863.6;

export const stringSets: StringSet[] = [
  { id: 'EXL130', label: '8-38', kind: 'guitar', chartDown: 0, lbs: [10.4, 9.1, 12.9, 12.0, 13.9, 11.8] },
  { id: 'EXL120', label: '9-42', kind: 'guitar', chartDown: 0, lbs: [13.1, 11.0, 14.7, 15.7, 15.5, 14.4] },
  { id: 'EXL125', label: '9-46', kind: 'guitar', chartDown: 0, lbs: [13.1, 11.0, 14.7, 18.4, 19.0, 16.9] },
  { id: 'EXL110', label: '10-46', kind: 'guitar', chartDown: 0, lbs: [16.2, 15.4, 16.6, 18.4, 19.0, 16.9] },
  { id: 'EXL140', label: '10-52', kind: 'guitar', chartDown: 0, lbs: [16.2, 15.4, 16.6, 24.7, 25.6, 21.1] },
  { id: 'EXL115', label: '11-49', kind: 'guitar', chartDown: 0, lbs: [19.6, 17.8, 18.6, 21.1, 21.0, 19.0] },
  { id: 'EXL117', label: '11-56', kind: 'guitar', chartDown: 2, lbs: [15.6, 14.2, 16.4, 21.9, 22.1, 20.0], note: '다다리오 표는 모든 줄을 온음 내린 D 스탠다드 튜닝 기준' },
  { id: 'EXL145', label: '12-54', kind: 'guitar', chartDown: 0, lbs: [23.4, 23.3, 22.9, 27.6, 25.6, 23.6] },
  { id: 'EXL148', label: '12-60', kind: 'guitar', chartDown: 4, lbs: [14.7, 14.7, 14.5, 19.3, 19.0, 18.5], note: '다다리오 표는 모든 줄을 두 음(반음 4개) 내린 C 스탠다드 튜닝 기준' },
  { id: 'EXL220', label: '40-95', kind: 'bass', chartDown: 0, lbs: [32.4, 40.9, 35.4, 31.7] },
  { id: 'EXL170', label: '45-100', kind: 'bass', chartDown: 0, lbs: [42.5, 48.4, 40.1, 34.7] },
  { id: 'EXL165', label: '45-105', kind: 'bass', chartDown: 0, lbs: [42.5, 48.4, 45.3, 38.1] },
];

/** 줄 길이와 음높이가 바뀌면 장력은 각각의 제곱에 비례해 바뀝니다 */
export function tensionKg(lb: number, chartMm: number, mm: number, semitones: number) {
  return lb * LB * (mm / chartMm) ** 2 * 2 ** ((2 * semitones) / 12);
}
