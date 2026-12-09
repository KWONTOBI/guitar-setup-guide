import { SRC } from '../sources';
import type { Guide } from '@/types/guide';

export const action: Guide = {
  id: 'action',
  title: '줄 높이(액션) 맞추기',
  summary: '넥 휨을 맞춘 다음, 브릿지에서 줄 높이를 내 손에 맞게 낮추거나 올립니다.',
  level: 2,
  instruments: ['electric-guitar', 'bass'],
  minutes: 25,
  when: ['줄이 높아 누르기 힘들 때', '줄이 떨리고(버징) 소리가 죽을 때', '넥 휨 조정을 마친 직후'],
  tools: {
    essential: [
      { name: '쇠자(0.5mm 눈금)', note: '눈금이 0에서 바로 시작하는 mm 자가 좋아요' },
      { name: '브릿지 높이 조절 공구', note: '스트랫 새들은 작은 육각 렌치, 튠오매틱은 손이나 일자 드라이버' },
      { name: '튜너' },
    ],
    upgrade: [
      { name: '줄 높이 게이지(스트링 액션 게이지)', note: '프렛 위에 세워 바로 읽는 전용 자. 훨씬 빠르고 정확해요' },
      { name: '레디어스 게이지', note: '새들 높이를 지판 곡률에 맞출 때' },
      { name: '육각 렌치 세트(mm·인치)', note: '나사 규격은 브랜드마다 달라요. Fender 같은 미국 브랜드는 인치 규격 렌치가 필요한 경우가 많습니다' },
    ],
  },
  beforeYouStart: [
    '넥 휨(트러스로드)을 먼저 맞추세요. 순서가 바뀌면 다시 해야 합니다.',
    '“가장 낮게”가 목표가 아닙니다. 떨림 없이 편한 높이가 목표예요. 세게 치는 사람은 조금 높게.',
    '줄을 갈 계획이라면 새 줄을 먼저 끼우고 하세요.',
  ],
  choices: [
    {
      id: 'bridge',
      question: '높이를 조절하는 방식은?',
      options: [
        { id: 'individual', label: '새들마다 따로', hint: '스트랫, 텔레, 대부분의 베이스. 새들 양옆에 작은 나사' },
        { id: 'posts', label: '양쪽 기둥 두 개', hint: '튠오매틱, 랩어라운드. 브릿지 양끝 큰 나사(휠)', only: 'electric-guitar' },
      ],
    },
  ],
  steps: [
    {
      title: '지금 높이 재기',
      instructions: [
        '정확히 튜닝합니다.',
        '12프렛 프렛 윗면부터 줄 아랫면까지를 자로 잽니다.',
        '가장 굵은 줄과 가장 얇은 줄을 재서 적어 둡니다.',
      ],
      image: 'action-measure',
      tip: '출발점(12프렛) — 기타: 얇은 줄 약 1.2~1.6mm, 굵은 줄 약 1.6~2.0mm면 낮은 편. 베이스(낮은 편 예시): E 2.0 · A 1.75 · D 1.6 · G 1.6mm. 내 브랜드 값은 “브랜드별 출고 세팅 스펙” 화면에서.',
    },
    {
      title: '높이 조절하기',
      instructions: ['브릿지 나사를 돌려 목표 높이로 맞춥니다.'],
      variants: {
        choice: 'bridge',
        byOption: {
          individual: {
            instructions: [
              '각 새들 양옆의 작은 나사 두 개를 같은 만큼 돌립니다.',
              '시계 방향은 올라가고, 반시계 방향은 내려갑니다.',
              '굵은 줄부터 한 줄씩, 1/4바퀴 정도씩 돌리고 다시 잽니다.',
            ],
            image: 'saddle-height',
            caution: '한쪽 나사만 돌리면 새들이 기울어 줄이 미끄러지거나 잡음이 납니다.',
          },
          posts: {
            instructions: [
              '줄 장력을 살짝 풀어 두면 휠이 잘 돌아갑니다.',
              '굵은 줄 쪽 기둥은 굵은 줄 높이를, 얇은 줄 쪽 기둥은 얇은 줄 높이를 정합니다.',
              '조금씩 돌리고 다시 튜닝한 뒤 다시 잽니다.',
            ],
            tip: '가운데 줄들의 높이는 새들 홈과 지판 곡률이 정하므로 따로 조절하지 않습니다.',
          },
        },
      },
    },
    {
      title: '가운데 줄 맞추기 (지판 곡률 따라가기)',
      instructions: [
        '양끝 줄을 맞췄다면, 가운데 줄들이 지판처럼 둥근 곡선을 그리는지 봅니다.',
        '브릿지 쪽에서 줄 끝을 바라보면 지판 곡률과 줄 높이 곡선이 비슷해야 해요.',
      ],
      only: 'electric-guitar',
      tip: '개별 새들 브릿지라면 가운데 새들을 미세하게 올리고 내려 곡선을 맞춥니다. 레디어스 게이지가 있으면 쉬워요.',
    },
    {
      title: '쳐 보며 확인',
      instructions: [
        '다시 정확히 튜닝합니다.',
        '모든 줄을 1프렛부터 끝까지 쳐 보고, 한 음 벤딩(기타)도 해 봅니다.',
        '떨림이 많으면 그 줄을 조금 올리고, 여유가 있으면 조금 내립니다.',
      ],
      tip: '앰프에 꽂았을 때 안 들리는 아주 작은 떨림은 괜찮아요. 너무 낮추는 것보다 낫습니다.',
      checkpoint: '떨림이 거의 없고 누르기 편한가요? 다음은 “인토네이션”.',
    },
  ],
  whenToStop: [
    '특정 프렛 한두 곳에서만 떨리거나 음이 죽을 때 (프렛 높이 문제 → 수리점)',
    '새들을 끝까지 내려도 줄이 높을 때 (넥 각도 문제, 심(shim) 작업이 필요할 수 있음)',
    '개방현만 떨리고 1프렛을 누르면 괜찮을 때 (너트 문제)',
  ],
  videos: [
    { youtubeId: 'XiUJxrLAd44', title: 'Fix Fret Buzz Without Removing the Strings', note: '버징 원인 찾기' },
    { youtubeId: 'Q8GHkouWD0U', title: 'Fret buzz can be caused by the bridge!', note: '브릿지 때문에 생기는 떨림' },
    { youtubeId: 'MOhKg_noW3Y', title: 'Make your bass play like a DREAM! (5 basic steps)', note: '베이스 줄 높이' },
  ],
  sources: [SRC.guitarPlayer12, SRC.stringjoy, SRC.benchGuide],
};

export const pickupHeight: Guide = {
  id: 'pickup-height',
  title: '픽업 높이 맞추기',
  summary: '픽업과 줄 사이 거리만 바꿔도 소리의 크기·밸런스·질감이 달라집니다.',
  level: 2,
  instruments: ['electric-guitar', 'bass'],
  minutes: 20,
  when: ['픽업마다 소리 크기가 너무 다를 때', '굵은 줄과 얇은 줄의 음량 차이가 클 때', '줄 높이를 바꾼 뒤'],
  tools: {
    essential: [
      { name: '드라이버 세트(십자 1번·2번, 일자)' },
      { name: '쇠자(0.5mm 눈금)' },
      { name: '앰프와 케이블' },
    ],
    upgrade: [{ name: '줄 높이 게이지(스트링 액션 게이지)', note: '좁은 틈도 정확히 읽을 수 있어요' }],
  },
  beforeYouStart: [
    '줄 높이를 먼저 맞추세요. 줄이 움직이면 픽업 거리도 바뀝니다.',
    '폴피스(픽업 위 동그란 금속)가 아니라 픽업 양옆 높이 나사를 돌립니다.',
    '너무 가까우면 자석이 줄을 끌어당겨 음이 흔들리고 튜닝이 이상해질 수 있어요.',
  ],
  steps: [
    {
      title: '거리 재기',
      instructions: [
        '마지막 프렛에서 가장 굵은 줄을 누른 상태로, 폴피스 윗면과 줄 아랫면 사이를 잽니다.',
        '가장 얇은 줄도 같은 방법으로 잽니다.',
      ],
      image: 'pickup-height',
      tip: '시작점은 내 브랜드의 출고 픽업 높이를 쓰는 것이 가장 안전합니다. 가이드 첫 화면의 “브랜드별 출고 픽업 높이”를 보세요.',
    },
    {
      title: '한 픽업 먼저 소리 만들기',
      instructions: [
        '앰프에 연결해, 가장 자주 쓰는 픽업부터 높이 나사를 조금씩 돌립니다.',
        '가까이 → 소리가 크고 진하며 압축된 느낌, 멀리 → 작고 열린 소리.',
        '굵은 줄 쪽은 조금 멀게, 얇은 줄 쪽은 조금 가깝게 기울이면 밸런스가 맞는 경우가 많아요.',
      ],
    },
    {
      title: '픽업끼리 음량 맞추기',
      instructions: [
        '같은 줄을 치면서 픽업 스위치를 바꿔 봅니다.',
        '음량 차이가 크면 작은 쪽 픽업을 조금 올리거나 큰 쪽을 내립니다.',
      ],
      checkpoint: '스위치를 바꿔도 음량이 크게 튀지 않나요?',
    },
    {
      title: '전체 프렛에서 확인',
      instructions: ['높은 프렛까지 쳐 보며 음이 떨리거나 “와우” 하고 흔들리지 않는지 듣습니다.', '흔들리면 그 픽업을 조금 내립니다.'],
    },
  ],
  sources: [SRC.guitarPlayer12],
};

export const intonation: Guide = {
  id: 'intonation',
  title: '인토네이션 맞추기',
  summary: '개방현은 맞는데 높은 프렛에서 음이 틀리다면, 새들을 앞뒤로 옮겨 줄 길이를 맞춥니다.',
  level: 2,
  instruments: ['electric-guitar', 'bass'],
  minutes: 30,
  when: ['코드를 높은 곳에서 잡으면 음이 안 맞을 때', '줄 굵기나 줄 높이를 바꾼 뒤', '셋업의 마지막 단계'],
  tools: {
    essential: [
      { name: '튜너', note: '이 앱의 튜너, 클립 튜너 모두 돼요. 바늘이 안정적인 것일수록 좋아요' },
      { name: '드라이버 세트(십자 1번·2번, 일자)', note: '새들 나사가 십자 나사일 때' },
      { name: '육각 렌치 세트(mm·인치)', note: '새들 나사가 육각 나사일 때' },
    ],
    upgrade: [
      { name: '스트로브 튜너 또는 정밀 페달 튜너', note: '1센트 단위까지 읽혀 훨씬 정확합니다' },
      { name: '새 줄 세트', note: '오래된 줄로는 인토네이션이 맞지 않아요' },
    ],
  },
  beforeYouStart: [
    '새 줄, 넥 휨, 줄 높이를 먼저 마치세요. 인토네이션은 항상 마지막입니다.',
    '연주할 때처럼 자세를 잡고, 평소 힘으로 누르세요. 세게 누르면 음이 올라갑니다.',
    '더블락킹 트레몰로(플로이드 로즈 등) 같은 플로팅 트레몰로는 이 가이드 대상이 아닙니다.',
  ],
  choices: [
    {
      id: 'bridge',
      question: '새들 종류는?',
      options: [
        { id: 'screw-back', label: '뒤쪽 나사로 움직임', hint: '스트랫, 텔레, 대부분의 베이스' },
        { id: 'tom', label: '튠오매틱', hint: '새들 앞이나 뒤에 작은 일자 나사', only: 'electric-guitar' },
        { id: 'fixed', label: '조절 불가 (일체형 바)', hint: '단순 랩어라운드 등', only: 'electric-guitar' },
      ],
    },
  ],
  steps: [
    {
      title: '정확히 튜닝',
      instructions: ['모든 줄을 튜너로 정확히 맞춥니다.'],
    },
    {
      title: '12프렛 비교',
      instructions: [
        '한 줄의 12프렛 하모닉(살짝 대고 튕기기)이나 개방현 음을 튜너로 봅니다.',
        '같은 줄 12프렛을 평소처럼 눌러 음을 봅니다.',
        '눌렀을 때 음이 높으면(♯) 줄이 짧은 것, 낮으면(♭) 줄이 긴 것입니다.',
      ],
      image: 'intonation',
    },
    {
      title: '새들 옮기기',
      instructions: ['음이 높으면 새들을 뒤로(줄을 길게), 낮으면 앞으로(줄을 짧게) 옮깁니다.'],
      image: 'intonation',
      variants: {
        choice: 'bridge',
        byOption: {
          'screw-back': {
            instructions: [
              '줄을 살짝 풀어 둡니다 (나사를 돌리기 쉽고 새들 손상도 줄어요).',
              '음이 높았다면: 뒤쪽 나사를 조여 새들을 뒤로 당깁니다.',
              '음이 낮았다면: 나사를 풀어 새들을 앞으로 보냅니다.',
              '한 번에 반 바퀴~한 바퀴 정도씩만 돌립니다.',
            ],
            image: 'intonation',
          },
          tom: {
            instructions: [
              '줄을 살짝 풀어 둡니다.',
              '새들의 작은 나사를 돌려 새들을 앞뒤로 움직입니다.',
              '나사 방향은 브릿지가 어느 쪽을 보고 끼워졌는지에 따라 다르니, 조금 돌려 새들이 어느 쪽으로 가는지 보고 판단하세요.',
            ],
            image: 'intonation',
            tip: '새들이 끝까지 가도 모자라면, 그 새들을 뒤집어 끼우는 경우도 있어요. 처음이라면 리페어맨에게 물어보세요.',
          },
          fixed: {
            instructions: [
              '줄마다 조절할 수 없는 구조예요. 브릿지 양쪽의 큰 나사로 전체를 조금 옮길 수 있는 모델도 있습니다.',
              '굵은 줄과 얇은 줄 중 더 틀린 쪽에 맞춰 타협합니다.',
            ],
          },
        },
      },
    },
    {
      title: '다시 튜닝하고 반복',
      instructions: [
        '다시 정확히 튜닝한 뒤 12프렛을 비교합니다.',
        '개방현과 12프렛이 같아질 때까지 반복합니다.',
        '나머지 줄도 같은 방법으로 맞춥니다.',
      ],
      checkpoint: '12프렛 음이 튜너에서 ±2~3센트 안에 들어오나요? 그러면 충분합니다.',
    },
  ],
  whenToStop: [
    '새들이 끝까지 가도 맞지 않을 때 (브릿지 위치·줄 문제)',
    '나사를 돌려도 새들이 움직이지 않거나 나사 머리가 뭉개졌을 때',
    '플로팅 트레몰로(더블락킹 트레몰로 등)',
  ],
  videos: [
    { youtubeId: '0-dAFibWW84', title: 'Want Your Guitar to Sound Better? Master These 6 Techniques!', note: '셋업 전반 팁' },
    { youtubeId: 'MOhKg_noW3Y', title: 'Make your bass play like a DREAM! (5 basic steps)', note: '베이스 인토네이션' },
  ],
  sources: [SRC.guitarPlayer12, SRC.stringjoy, SRC.benchGuide],
};
