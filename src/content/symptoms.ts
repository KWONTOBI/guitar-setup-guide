// 증상으로 찾기: 증상 → 먼저 볼 가이드 순서 (가능성이 높은 원인부터)
import type { Instrument } from '@/types/guide';

export interface Symptom {
  id: string;
  title: string;
  /** 검색에 함께 쓰는 다른 표현 */
  keywords: string[];
  group: '떨림·소리' | '연주감' | '튜닝·음정' | '전기·잡음' | '하드웨어·외관';
  /** 확인 순서대로 가이드 id */
  guides: string[];
  /** 짧은 안내 */
  hint?: string;
  only?: Instrument;
}

export const symptoms: Symptom[] = [
  {
    id: 'buzz-low',
    title: '낮은 프렛(1~5프렛)에서 줄이 떨려요',
    keywords: ['버징', '지잉', '징', '버즈', '1프렛', '저음'],
    group: '떨림·소리',
    guides: ['neck-relief', 'action', 'nut-check'],
    hint: '넥이 너무 곧거나 뒤로 휜 경우가 가장 흔해요.',
  },
  {
    id: 'buzz-high',
    title: '높은 프렛(12프렛 이후)에서만 떨려요',
    keywords: ['버징', '하이프렛', '바디 쪽', '솔로'],
    group: '떨림·소리',
    guides: ['neck-relief', 'action', 'neck-issues', 'fret-work'],
    hint: '넥 휨이 크거나, 바디 위 지판 끝이 솟아 있을 수 있어요.',
  },
  {
    id: 'buzz-one-fret',
    title: '특정 프렛 한두 곳에서만 떨려요',
    keywords: ['버징', '한 프렛', '높은 프렛', '들뜬 프렛'],
    group: '떨림·소리',
    guides: ['fret-work', 'neck-relief'],
    hint: '그 바로 다음 프렛이 높을 가능성이 커요.',
  },
  {
    id: 'buzz-open',
    title: '개방현에서만 떨려요',
    keywords: ['개방현', '오픈', '너트', '버징'],
    group: '떨림·소리',
    guides: ['nut-check', 'nut-work'],
    hint: '너트 홈이 너무 깊은 경우가 많아요.',
  },
  {
    id: 'bend-choke',
    title: '벤딩하면 소리가 “툭” 끊겨요',
    keywords: ['초킹', '벤딩', '끊김', '프렛아웃'],
    group: '떨림·소리',
    guides: ['action', 'neck-relief', 'fret-work'],
  },
  {
    id: 'rattle-all',
    title: '모든 프렛에서 “찌르르” 잡소리가 나요',
    keywords: ['덜그럭', '진동', '나사', '잡소리'],
    group: '떨림·소리',
    guides: ['inspect', 'action', 'neck-relief'],
    hint: '줄 문제가 아니라 헐거운 나사·부품이 울리는 경우도 많아요.',
  },
  {
    id: 'high-action',
    title: '줄이 높아서 누르기 힘들어요',
    keywords: ['액션', '줄높이', '손 아픔', '플레이감'],
    group: '연주감',
    guides: ['neck-relief', 'action', 'nut-check', 'neck-shim'],
  },
  {
    id: 'hard-first-frets',
    title: '1~3프렛 코드만 유난히 누르기 힘들어요',
    keywords: ['너트', '코드', '바레', '1프렛'],
    group: '연주감',
    guides: ['nut-check', 'nut-work'],
    hint: '1프렛을 누르면 음이 약간 높게 나는지도 들어 보세요.',
  },
  {
    id: 'saddles-bottom',
    title: '새들을 끝까지 내렸는데도 줄이 높아요',
    keywords: ['새들', '넥 각도', '심'],
    group: '연주감',
    guides: ['neck-relief', 'neck-shim', 'neck-issues'],
  },
  {
    id: 'sharp-fret-ends',
    title: '넥 옆면에서 프렛 끝이 손을 긁어요',
    keywords: ['프렛 끝', '따가움', '건조', '겨울'],
    group: '연주감',
    guides: ['fret-ends', 'clean'],
  },
  {
    id: 'dirty',
    title: '줄이 녹슬고 소리가 둔해졌어요',
    keywords: ['녹', '줄 교체', '먹먹', '때'],
    group: '연주감',
    guides: ['restring', 'clean'],
  },
  {
    id: 'out-of-tune',
    title: '튜닝이 자꾸 풀려요',
    keywords: ['튜닝', '안정', '줄감개', '음 떨어짐'],
    group: '튜닝·음정',
    guides: ['restring', 'nut-check', 'inspect', 'trem-springs'],
    hint: '새 줄을 충분히 늘렸는지, 줄감개에 너무 많이 감지 않았는지부터 보세요.',
  },
  {
    id: 'ping',
    title: '튜닝할 때 “핑” 소리와 함께 음이 튀어요',
    keywords: ['핑', '너트 걸림', '튐'],
    group: '튜닝·음정',
    guides: ['nut-check'],
  },
  {
    id: 'trem-return',
    title: '아밍 후 음이 원래대로 안 돌아와요',
    keywords: ['아밍', '트레몰로', '와미바', '암'],
    group: '튜닝·음정',
    guides: ['trem-springs', 'nut-check', 'floyd-restring'],
    only: 'electric-guitar',
  },
  {
    id: 'bridge-tilt',
    title: '브릿지가 앞으로 들리거나 바디에 붙어 버렸어요',
    keywords: ['트레몰로', '브릿지 각도', '플로팅', '스프링'],
    group: '튜닝·음정',
    guides: ['trem-springs'],
    only: 'electric-guitar',
  },
  {
    id: 'intonation',
    title: '개방현은 맞는데 높은 프렛으로 갈수록 음이 틀려요',
    keywords: ['인토네이션', '옥타브', '12프렛', '음정'],
    group: '튜닝·음정',
    guides: ['intonation', 'restring'],
    hint: '헌 줄은 인토네이션이 맞지 않아요. 새 줄로 먼저 바꾸세요.',
  },
  {
    id: 'crackle-cable',
    title: '케이블을 움직이면 “지직” 하거나 소리가 끊겨요',
    keywords: ['잭', '잡음', '끊김', '케이블'],
    group: '전기·잡음',
    guides: ['noise', 'soldering', 'electronics'],
  },
  {
    id: 'scratchy-knob',
    title: '노브를 돌리면 “지직” 소리가 나요',
    keywords: ['팟', '볼륨', '톤', '노브', '잡음'],
    group: '전기·잡음',
    guides: ['noise', 'soldering', 'electronics'],
  },
  {
    id: 'dead-pickup',
    title: '한 픽업이나 스위치 위치에서 소리가 안 나요',
    keywords: ['픽업', '스위치', '무음', '배선'],
    group: '전기·잡음',
    guides: ['soldering', 'electronics'],
  },
  {
    id: 'hum',
    title: '“웅—” 하는 잡음이 커요',
    keywords: ['험', '노이즈', '접지', '쉴딩'],
    group: '전기·잡음',
    guides: ['noise', 'soldering', 'electronics'],
    hint: '줄을 만지면 잡음이 줄어드는 건 정상이에요. 반대로 만질 때 커지면 접지를 확인하세요.',
  },
  {
    id: 'uneven-volume',
    title: '줄마다, 픽업마다 음량이 달라요',
    keywords: ['픽업 높이', '밸런스', '음량'],
    group: '전기·잡음',
    guides: ['pickup-height'],
  },
  {
    id: 'strap',
    title: '스트랩이 빠지거나 스트랩 버튼이 헐거워요',
    keywords: ['스트랩', '버튼', '떨어짐'],
    group: '하드웨어·외관',
    guides: ['strap-button'],
  },
  {
    id: 'loose-neck',
    title: '넥이 흔들리거나 넥 나사가 헛돌아요',
    keywords: ['넥 나사', '볼트온', '헛돎'],
    group: '하드웨어·외관',
    guides: ['screw-holes', 'neck-shim'],
  },
  {
    id: 'truss-limit',
    title: '트러스로드가 더 안 돌아가요',
    keywords: ['트러스로드', '뻑뻑', '헛돎', '넥 휨'],
    group: '하드웨어·외관',
    guides: ['neck-issues'],
  },
  {
    id: 'crack',
    title: '헤드 뒤나 지판에 금이 갔어요',
    keywords: ['크랙', '금', '헤드', '떨어뜨림', '갈라짐'],
    group: '하드웨어·외관',
    guides: ['cracks', 'choosing-shop'],
    hint: '줄부터 풀어 두세요.',
  },
  {
    id: 'finish',
    title: '도장이 찍히거나 떨어졌어요',
    keywords: ['도장', '찍힘', '칩', '흠집'],
    group: '하드웨어·외관',
    guides: ['finish-chip'],
  },
];

export const symptomGroups: Symptom['group'][] = ['떨림·소리', '연주감', '튜닝·음정', '전기·잡음', '하드웨어·외관'];
