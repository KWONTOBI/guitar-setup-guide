// 습도 기준: 목재 악기는 45~55%가 가장 좋고, 40~60% 안이면 안전한 편입니다.
export const HUMIDITY = { idealMin: 45, idealMax: 55, safeMin: 40, safeMax: 60 };

export function humidityStatus(h?: number) {
  if (h === undefined) return undefined;
  if (h < HUMIDITY.safeMin) return { tone: 'dry' as const, text: '건조해요', advice: '케이스 가습제나 방 가습기를 쓰세요. 프렛 끝 튀어나옴, 지판 갈라짐, 넥이 뒤로 휘는 버징이 생기기 쉬워요.' };
  if (h > HUMIDITY.safeMax) return { tone: 'humid' as const, text: '습해요', advice: '제습기나 케이스용 습도 조절제를 쓰세요. 넥이 앞으로 휘어 줄이 높아지고, 줄과 금속 부품에 녹이 생기기 쉬워요.' };
  if (h < HUMIDITY.idealMin || h > HUMIDITY.idealMax) return { tone: 'ok' as const, text: '괜찮아요', advice: '안전한 범위예요. 45~55%면 더 좋아요.' };
  return { tone: 'good' as const, text: '아주 좋아요', advice: '악기에 가장 좋은 습도예요.' };
}
