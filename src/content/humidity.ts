// 습도 기준: 목재 악기는 45~55%가 가장 좋고, 40~60% 안이면 안전한 편이에요.
export const HUMIDITY = { idealMin: 45, idealMax: 55, safeMin: 40, safeMax: 60 };

export function humidityStatus(h?: number) {
  if (h === undefined) return undefined;
  if (h < HUMIDITY.safeMin) return { tone: 'dry' as const, text: '건조해요', advice: '방 가습기나 케이스용 가습제로 습도를 올려 주세요. 나무가 말라 줄어들면서 프렛 끝이 넥 옆으로 튀어나오거나 지판이 갈라지고, 넥이 뒤로 휘어 줄이 프렛에 닿아 떨리기(버징) 쉬워요.' };
  if (h > HUMIDITY.safeMax) return { tone: 'humid' as const, text: '습해요', advice: '제습기나 케이스용 습도 조절제로 습도를 낮춰 주세요. 나무가 물기를 먹어 넥이 앞으로 휘면서 줄이 높아지고, 줄과 금속 부품에 녹이 슬기 쉬워요.' };
  if (h < HUMIDITY.idealMin || h > HUMIDITY.idealMax) return { tone: 'ok' as const, text: '괜찮아요', advice: '안전한 범위예요. 45~55%로 맞추면 더 좋아요.' };
  return { tone: 'good' as const, text: '아주 좋아요', advice: '악기에 가장 좋은 습도예요. 지금처럼만 유지하세요.' };
}
