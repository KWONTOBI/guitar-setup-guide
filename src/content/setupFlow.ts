// 셋업 순서: 한 단계를 바꾸면 다음 단계 값이 달라지므로 이 순서로 진행해요
export interface FlowStep {
  guide: string;
  why: string;
  /** 해당 구조일 때만 */
  optional?: string;
}

export const setupFlow: FlowStep[] = [
  { guide: 'inspect', why: '헐거운 곳, 고장 난 곳을 먼저 찾아요. 문제가 있으면 셋업보다 수리가 먼저예요.' },
  { guide: 'clean', why: '줄을 갈 때 지판과 프렛을 닦아요. 줄을 모두 빼도 되는 기타라면 이때가 가장 편해요.' },
  { guide: 'restring', why: '셋업은 새 줄을 기준으로 해요. 헌 줄로 맞추면 줄을 갈 때 다시 틀어져요.' },
  { guide: 'trem-springs', why: '띄워 둔 트레몰로는 브릿지 위치가 줄 높이와 인토네이션에 영향을 줘요. 먼저 균형을 잡아 두세요.', optional: '트레몰로가 있는 기타만' },
  { guide: 'neck-relief', why: '넥 휨이 줄 높이의 바탕이에요. 넥을 먼저 맞추고 나서 줄 높이를 봐요.' },
  { guide: 'action', why: '넥을 맞춘 뒤 브릿지 새들로 줄 높이를 맞춰요.' },
  { guide: 'nut-check', why: '줄 높이를 맞춘 뒤에야 너트가 높은지 정확히 보여요.' },
  { guide: 'intonation', why: '줄 높이가 바뀌면 인토네이션도 바뀌어요. 그래서 거의 마지막에 맞춰요.' },
  { guide: 'pickup-height', why: '모든 게 자리를 잡은 뒤, 귀로 들으며 마무리해요.' },
];
