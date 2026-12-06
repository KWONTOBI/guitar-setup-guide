import { SRC } from '../sources';
import type { Guide } from '@/types/guide';

// 레벨 4: 수리점에 맡기는 작업.
// tools.essential = 증상을 직접 확인할 때 쓰는 것, tools.upgrade = 수리점에서 쓰는 공구(참고용)
// steps = 증상 확인 → 원인 → 수리점에서 하는 일 → 맡길 때 → 받은 뒤 확인

const handOver = {
  title: '맡길 때 이렇게 말하세요',
  instructions: [
    '증상이 나는 줄과 프렛, 언제부터 그랬는지를 구체적으로 말합니다. (예: “3번 줄 5~7프렛에서 벤딩하면 소리가 끊겨요”)',
    '평소 쓰는 줄 굵기와 튜닝을 알려 주세요. 수리 뒤 셋업이 이 기준으로 맞춰집니다.',
    '원하는 줄 높이가 있다면 mm로 말해 주세요. 앱의 “줄 높이” 가이드에서 잰 값을 그대로 쓰면 됩니다.',
    '작업 전에 견적과 기간을 먼저 받고, 수리 뒤 셋업이 포함되는지 물어봅니다.',
  ],
  tip: '맡기기 전 악기 사진을 앞·뒤·헤드·문제 부위로 찍어 두세요.',
};

export const fretWork: Guide = {
  id: 'fret-work',
  title: '프렛 레벨링 · 리프렛',
  summary: '셋업이 맞는데도 특정 프렛에서만 떨리거나 소리가 끊긴다면, 프렛 높이가 고르지 않거나 닳은 것일 수 있어요.',
  level: 4,
  instruments: ['electric-guitar', 'bass'],
  minutes: 10,
  when: [
    '넥 휨과 줄 높이가 기준 안인데도 특정 프렛에서만 줄이 떨릴 때',
    '벤딩하면 소리가 “툭” 끊길 때',
    '낮은 프렛 윗면에 줄 자국(홈)이 파였을 때',
    '프렛 끝이 지판에서 들떠 보일 때',
  ],
  tools: {
    essential: [
      { name: '프렛 로커', note: '프렛 3개에 걸쳐 올려 흔들리는지 보는 짧은 직선자. 신용카드 긴 변으로도 대략 가능' },
      { name: '손전등', note: '프렛 윗면의 홈과 평평해진 부분을 비스듬히 비춰 확인' },
    ],
    upgrade: [
      { name: '레벨링 빔(긴 평면 숫돌)', note: '프렛 윗면을 한 번에 평평하게 맞춤' },
      { name: '프렛 크라운 줄', note: '평평해진 프렛 윗면을 다시 둥글게' },
      { name: '프렛 풀러·프렛 해머', note: '리프렛 때 헌 프렛을 뽑고 새로 박음' },
      { name: '플렉(PLEK) 장비', note: '줄을 건 상태로 넥을 스캔해 기계로 깎는 장비. 일부 수리점만 보유' },
    ],
  },
  beforeYouStart: [
    '프렛 작업은 금속을 깎아 내는 일이라 되돌릴 수 없어요. 레벨링을 할 때마다 프렛 높이가 줄어듭니다.',
    '먼저 넥 휨 → 줄 높이 → 브릿지 점검까지 해 보고, 그래도 남는 떨림인지 확인하세요.',
  ],
  steps: [
    {
      title: '높은 프렛 찾기',
      instructions: [
        '줄을 느슨하게 풀거나 옆으로 비켜 둡니다.',
        '프렛 로커를 프렛 3개에 걸쳐 올립니다.',
        '양 끝을 번갈아 눌러 봅니다. 시소처럼 흔들리면 가운데 프렛이 높은 것이에요.',
        '1번 줄 쪽, 가운데, 6번 줄 쪽 세 군데에서 프렛마다 확인합니다.',
      ],
      image: 'fret-rocker',
      checkpoint: '흔들린 프렛 번호와 위치를 적어 두었나요?',
    },
    {
      title: '닳은 프렛 보기',
      instructions: [
        '손전등을 비스듬히 비춰 1~7프렛 윗면을 봅니다.',
        '줄이 닿는 곳에 홈이 파였거나, 윗면이 납작하게 넓어졌는지 확인합니다.',
      ],
      tip: '홈이 얕으면 레벨링으로, 깊거나 프렛이 낮게 닳았다면 리프렛으로 갑니다.',
    },
    {
      title: '왜 생기나',
      instructions: [
        '연주하면서 자주 누르는 프렛이 조금씩 닳습니다.',
        '습도 변화로 프렛이 지판에서 살짝 들뜨면 그 프렛만 높아집니다.',
        '공장에서부터 높이가 고르지 않은 경우도 있어요.',
      ],
    },
    {
      title: '수리점에서 하는 일',
      instructions: [
        '레벨링: 넥을 곧게 맞춘 뒤 긴 평면 숫돌로 모든 프렛 윗면을 같은 높이로 깎습니다.',
        '크라운: 깎여 평평해진 윗면을 다시 둥글게 다듬습니다.',
        '폴리싱: 사포 자국을 없애고 광을 냅니다.',
        '리프렛: 프렛이 너무 낮으면 모두 뽑고 새 프렛을 박습니다. 이때 스테인리스 프렛처럼 잘 닳지 않는 재질도 고를 수 있어요.',
      ],
      tip: '들뜬 프렛 한두 개는 다시 눌러 접착하는 것만으로 해결되기도 합니다.',
    },
    handOver,
    {
      title: '받은 뒤 확인',
      instructions: [
        '모든 줄을 1프렛부터 마지막 프렛까지 하나씩 쳐 봅니다.',
        '문제였던 프렛에서 벤딩해 소리가 끊기지 않는지 봅니다.',
        '프렛 끝이 손에 걸리지 않는지 넥 옆면을 쓸어 봅니다.',
      ],
    },
  ],
  whenToStop: [
    '프렛이 지판에서 눈에 보이게 들떠 있을 때',
    '줄이 프렛 홈에 걸려 음정이 흔들릴 때',
    '레벨링을 이미 여러 번 해서 프렛이 많이 낮아졌을 때',
  ],
  videos: [
    { youtubeId: 'pN8leRZgnxM', title: "StewMac's Essential Fretwork Masterclass", note: '레벨링·크라운·폴리싱 전체 과정' },
    { youtubeId: 'ETobAGGHmoE', title: 'Quick Tip: Leveling Frets with Strings!', note: '줄을 건 상태로 높은 프렛 찾기' },
    { youtubeId: 'BYTVAYgN1RE', title: 'How to Install Frets on a Bound Fingerboard', note: '리프렛은 이렇게 진행됩니다' },
  ],
  sources: [SRC.plek, SRC.commonIssues, SRC.repairCost],
};

export const nutWork: Guide = {
  id: 'nut-work',
  title: '너트 홈 파기 · 너트 교체',
  summary: '너트가 높거나 깨졌거나 줄 굵기를 크게 바꿨을 때. 0.1mm 단위로 홈을 파는 작업이라 전용 줄과 경험이 필요해요.',
  level: 4,
  instruments: ['electric-guitar', 'bass'],
  minutes: 10,
  when: [
    '“너트 높이 점검”에서 너트가 높다고 나왔을 때',
    '줄을 많이 굵게 바꿔 줄이 홈에 꽉 끼거나 홈 위에 얹혀 있을 때',
    '너트에 금이 가거나 일부가 깨졌을 때',
    '줄 간격이 고르지 않아 1번·6번 줄이 지판 밖으로 잘 미끄러질 때',
  ],
  tools: {
    essential: [
      { name: '필러 게이지(틈새 게이지)', note: '“너트 높이 점검” 가이드로 1프렛 위 틈을 재 두면 상담이 쉬워요' },
      { name: '튜너' },
    ],
    upgrade: [
      { name: '너트 파일(줄 굵기별 홈 줄)', note: '줄마다 굵기가 다른 전용 줄. 한 세트 가격이 꽤 높아요' },
      { name: '너트 블랭크(뼈, TUSQ, 그래파이트, 황동 등)', note: '새 너트의 재료' },
      { name: '너트 높이 게이지·홈 깊이 게이지' },
    ],
  },
  beforeYouStart: [
    '홈을 0.1mm만 더 깊게 파도 개방현이 떨릴 수 있어요. 너무 깊어지면 너트를 새로 만들어야 합니다.',
    '너트를 뽑을 때 지판 끝 도장이 함께 뜯어질 수 있어, 접착된 너트는 칼집을 내고 빼는 등 요령이 필요합니다.',
  ],
  steps: [
    {
      title: '증상 확인',
      instructions: [
        '“너트 높이 점검” 가이드로 줄마다 1프렛 위 틈을 재 둡니다.',
        '튜닝할 때 “핑” 소리가 나거나 음이 튀는 줄을 적어 둡니다.',
        '너트 옆면과 윗면에 금이 있는지 봅니다.',
      ],
      image: 'nut-check',
    },
    {
      title: '수리점에서 하는 일',
      instructions: [
        '홈 낮추기: 줄 굵기에 맞는 너트 파일로 홈 바닥을 조금씩 파고, 줄을 걸어 틈을 재기를 반복합니다.',
        '홈 넓히기: 굵은 줄로 바꿨다면 홈 폭을 줄에 맞게 넓힙니다.',
        '너트 교체: 헌 너트를 빼고 새 재료를 깎아 모양·높이·줄 간격을 처음부터 맞춥니다.',
      ],
      tip: '재질마다 느낌이 조금 다르지만, 홈을 얼마나 잘 팠는지가 재질보다 훨씬 중요합니다.',
    },
    handOver,
    {
      title: '받은 뒤 확인',
      instructions: [
        '개방현을 세게 쳐도 떨림이 없는지 봅니다.',
        '1프렛 코드가 이전보다 가볍게 눌리는지 봅니다.',
        '튜닝할 때 줄이 걸리지 않고 부드럽게 움직이는지 확인합니다.',
      ],
    },
  ],
  whenToStop: ['너트가 깨져 줄이 홈에서 빠질 때 (줄을 풀고 바로 맡기세요)'],
  videos: [
    { youtubeId: 'fruFJxmWe5I', title: 'Three Tips for Filing a Guitar Nut', note: '홈 깊이와 각도를 맞추는 법' },
    { youtubeId: 'im1Qw2CI8BQ', title: 'How to Make a Guitar Nut', note: '너트를 새로 만드는 과정' },
  ],
  sources: [SRC.commonIssues, SRC.benchGuide],
};

export const cracks: Guide = {
  id: 'cracks',
  title: '헤드 · 넥 · 지판 크랙',
  summary: '떨어뜨린 뒤 헤드 뒤에 금이 갔거나, 건조해서 지판 끝이 갈라졌을 때. 처음 대처가 수리 결과를 크게 바꿉니다.',
  level: 4,
  instruments: ['electric-guitar', 'bass'],
  minutes: 5,
  when: [
    '기타가 넘어지거나 떨어진 뒤 헤드 뒤쪽에 가는 선이 보일 때',
    '지판 끝이나 지판과 넥 사이에 틈이 생겼을 때',
    '지판 인레이가 들떠 손에 걸릴 때',
    '바디 도장에 금이 길게 이어질 때',
  ],
  tools: {
    essential: [
      { name: '손전등', note: '금이 어디까지 이어지는지 비스듬히 비춰 봄' },
      { name: '휴대폰 카메라', note: '발견했을 때 상태를 그대로 기록' },
    ],
    upgrade: [
      { name: '목공용 접착제·아교', note: '틈 속까지 스며들게 넣고 굳힘' },
      { name: '전용 클램프·지그', note: '금이 간 부분을 원래 위치로 정확히 눌러 고정' },
      { name: '보강 나무 조각(스플라인)', note: '심한 헤드 크랙에 끼워 넣어 강도를 보강' },
      { name: '도장 보수 장비', note: '수리한 자리의 도장을 다시 입힘' },
    ],
  },
  beforeYouStart: [
    '순간접착제나 목공풀을 직접 흘려 넣지 마세요. 틈이 오염되면 수리점에서 제대로 붙이기가 훨씬 어려워지고 비용도 올라갑니다.',
    '크랙이 있는 상태로 줄을 감아 연주하면 금이 더 벌어집니다.',
  ],
  steps: [
    {
      title: '바로 줄 풀기',
      instructions: [
        '모든 줄을 느슨하게 풀어 장력을 없앱니다.',
        '헤드 크랙이라면 헤드가 더 꺾이지 않게 케이스에 눕혀 둡니다.',
        '떨어진 조각이 있다면 버리지 말고 모아 둡니다.',
      ],
      caution: '금이 벌어지는지 확인하려고 헤드를 휘어 보지 마세요.',
    },
    {
      title: '상태 기록하기',
      instructions: [
        '금이 시작하는 곳과 끝나는 곳을 사진으로 찍습니다.',
        '언제, 어떻게 생겼는지(넘어짐, 건조한 방, 이동 중 등) 적어 둡니다.',
      ],
    },
    {
      title: '왜 생기나',
      instructions: [
        '헤드 크랙: 헤드가 뒤로 꺾인 기타가 넘어지면 헤드 뒤쪽 얇은 부분에 힘이 몰립니다.',
        '지판 크랙: 매우 건조하면 지판 나무가 줄어들며 갈라집니다. 프렛 끝 튀어나옴과 함께 생기기 쉬워요.',
        '인레이 들뜸: 습도 변화로 나무와 인레이가 다르게 늘고 줄어 생깁니다.',
      ],
      tip: '실내 습도를 45~55%로 유지하면 지판 크랙과 인레이 들뜸을 대부분 막을 수 있어요.',
    },
    {
      title: '수리점에서 하는 일',
      instructions: [
        '틈을 살짝 벌려 접착제를 깊이 넣고, 전용 클램프로 원래 자리에 맞춰 굳힙니다.',
        '심한 헤드 크랙은 나무 조각을 끼워 넣거나 뒤쪽에 덧대 강도를 보강합니다.',
        '지판 크랙은 같은 나무 가루와 접착제로 메우고 다듬습니다.',
        '필요하면 수리 자리의 도장을 다시 입힙니다.',
      ],
      tip: '잘 붙인 헤드 크랙은 원래 강도에 가깝게 돌아옵니다. 다만 수리 자국은 대개 남아요.',
    },
    handOver,
    {
      title: '받은 뒤 확인',
      instructions: [
        '며칠 동안 튜닝이 계속 떨어지지 않는지 봅니다. (헤드가 움직이면 튜닝이 떨어져요)',
        '수리 자리에 다시 선이 생기지 않는지 가끔 확인합니다.',
      ],
    },
  ],
  whenToStop: ['헤드가 완전히 떨어졌거나 덜렁거릴 때', '넥 뒤쪽 금이 넥 길이 방향으로 길게 이어질 때'],
  videos: [
    { youtubeId: 'a5F9tVqGCBg', title: 'How to Fix a Guitar Crack', note: '접착제를 넣고 클램프로 붙이는 과정' },
    { youtubeId: 'zhHNN6gmmhM', title: 'How to Fix Fingerboard Cracks Easily', note: '지판 크랙 메우기' },
    { youtubeId: '9aLjS2wW2AY', title: 'How to Fix a Raised Fretboard Inlay', note: '들뜬 인레이 다시 붙이기' },
  ],
  sources: [SRC.humidity, SRC.commonIssues, SRC.repairCost],
};

export const neckIssues: Guide = {
  id: 'neck-issues',
  title: '넥 비틀림 · 트러스로드 한계',
  summary: '트러스로드를 끝까지 돌려도 넥 휨이 안 잡히거나, 넥이 한쪽으로 비틀렸을 때. 넥 자체를 다루는 큰 수리예요.',
  level: 4,
  instruments: ['electric-guitar', 'bass'],
  minutes: 15,
  when: [
    '트러스로드를 끝까지 조였는데도 넥이 앞으로 많이 휘어 있을 때',
    '트러스로드 너트가 헛돌거나, 손으로 돌릴 수 없을 만큼 뻑뻑할 때',
    '저음 쪽은 떨리고 고음 쪽은 높은 것처럼, 줄마다 넥 휨이 다를 때',
    '바디 위 지판 끝(15프렛 이후)에서만 줄이 떨릴 때',
  ],
  tools: {
    essential: [
      { name: '카포' },
      { name: '필러 게이지(틈새 게이지)', note: '1번 줄과 6번 줄에서 각각 넥 휨을 재 비교' },
      { name: '노치드 스트레이트 엣지', note: '있으면 줄 없이 지판 자체의 휨과 비틀림을 정확히 봄' },
    ],
    upgrade: [
      { name: '넥 히팅 지그', note: '넥을 데워 휜 방향의 반대로 눌러 고정' },
      { name: '트러스로드 너트·와셔 교체 공구' },
      { name: '레벨링 빔', note: '비틀림이 작을 때 프렛 높이로 보정' },
    ],
  },
  beforeYouStart: [
    '트러스로드가 끝까지 조여졌을 때 힘을 더 주면 로드가 부러질 수 있어요. 부러지면 지판을 떼어 내는 큰 수리가 됩니다.',
    '볼트온 넥은 수리비보다 새 넥으로 바꾸는 비용이 낮을 때도 있으니 견적을 함께 받아 보세요.',
  ],
  steps: [
    {
      title: '헤드 쪽에서 넥 보기',
      instructions: [
        '헤드 끝을 눈높이에 대고 넥을 따라 바디 쪽으로 봅니다.',
        '지판 양쪽 가장자리가 나란히 보이는지, 한쪽만 휘어 보이는지 봅니다.',
      ],
    },
    {
      title: '양쪽 넥 휨 비교하기',
      instructions: [
        '“넥 휨” 가이드와 같은 방법으로 6번 줄의 휨을 잽니다.',
        '같은 방법으로 1번 줄의 휨을 잽니다. (베이스는 4번 줄과 1번 줄)',
        '두 값의 차이가 크면 넥이 비틀렸을 가능성이 있어요.',
      ],
      image: 'relief-measure',
      checkpoint: '두 줄의 값을 mm로 적어 두었나요?',
    },
    {
      title: '트러스로드 여유 확인',
      instructions: [
        '트러스로드를 아주 살짝(1/16바퀴) 풀었다가 다시 원래대로 조여 봅니다.',
        '조이는 방향으로 더 이상 돌아가지 않거나 아주 뻑뻑하면 여유가 없는 것입니다.',
      ],
      caution: '여기서 억지로 더 조이지 마세요.',
    },
    {
      title: '수리점에서 하는 일',
      instructions: [
        '트러스로드 너트 아래 와셔를 추가해 조일 여유를 만듭니다.',
        '넥을 데워 반대 방향으로 눌러 두는 방법으로 휨이나 비틀림을 줄입니다.',
        '작은 비틀림이나 지판 끝 솟음은 프렛 레벨링으로 보정합니다.',
        '로드가 부러졌다면 지판을 떼고 로드를 교체하거나, 볼트온이면 넥을 교체합니다.',
      ],
    },
    handOver,
    {
      title: '받은 뒤 확인',
      instructions: [
        '한두 주 동안 넥 휨을 다시 재서 값이 유지되는지 봅니다.',
        '계절이 바뀔 때 한 번 더 확인합니다.',
      ],
    },
  ],
  whenToStop: ['트러스로드 너트에서 “뚝” 소리가 났을 때', '넥과 지판 사이가 벌어졌을 때'],
  videos: [{ youtubeId: 'SAg6Kvbr_OU', title: "Dan's Tips on Truss Rod Adjustment", note: '트러스로드가 넥을 어떻게 움직이는지' }],
  sources: [SRC.commonIssues, SRC.guitarPlayer12],
};

export const screwHoles: Guide = {
  id: 'screw-holes',
  title: '넥 나사 구멍 · 큰 구멍 보수',
  summary: '넥 나사가 헛돌거나 넥이 흔들릴 때, 부품을 바꾸며 생긴 빈 구멍을 메울 때. 나무 심을 박고 다시 뚫는 작업이에요.',
  level: 4,
  instruments: ['electric-guitar', 'bass'],
  minutes: 5,
  when: [
    '넥 나사를 조여도 끝까지 헛돌 때',
    '넥이 포켓 안에서 좌우로 움직이거나 튜닝할 때마다 줄 위치가 바뀔 때',
    '픽업·브릿지를 다른 종류로 바꿔 쓰지 않는 구멍이 남았을 때',
  ],
  tools: {
    essential: [{ name: '십자(+) 드라이버 2번', note: '나사가 헛도는지 확인' }],
    upgrade: [
      { name: '나무 심(다월)과 같은 크기의 드릴 비트', note: '헌 구멍을 넓혀 나무 심을 박음' },
      { name: '드릴 프레스', note: '새 나사 구멍을 정확히 수직으로' },
      { name: '목공용 접착제' },
    ],
  },
  beforeYouStart: [
    '이쑤시개를 채우는 방법은 스트랩 버튼처럼 힘이 적게 걸리는 곳에만 맞아요. 넥 나사처럼 큰 힘을 받는 곳은 나무 심을 박고 다시 뚫어야 오래갑니다.',
  ],
  steps: [
    {
      title: '증상 확인',
      instructions: [
        '줄을 느슨하게 풀고 넥 나사를 하나씩 살짝 조여 봅니다.',
        '조여지지 않고 계속 헛도는 나사를 적어 둡니다.',
      ],
      caution: '헛도는 나사를 더 세게 조이면 구멍이 더 뭉개집니다.',
    },
    {
      title: '수리점에서 하는 일',
      instructions: [
        '헛도는 구멍을 조금 넓힌 뒤, 같은 굵기의 나무 심을 접착해 박습니다.',
        '굳으면 평평하게 자르고, 원래 위치에 새 나사 구멍을 정확히 뚫습니다.',
        '쓰지 않는 큰 구멍은 나무 조각으로 메우고, 겉에서 보이면 도장까지 다시 입힙니다.',
      ],
    },
    handOver,
    {
      title: '받은 뒤 확인',
      instructions: ['넥을 잡고 좌우로 살짝 힘을 줘도 움직이지 않는지 봅니다.', '튜닝이 이전보다 오래 유지되는지 봅니다.'],
    },
  ],
  videos: [
    { youtubeId: 'gBaw0LKQAWk', title: 'How to Plug a Screw Hole', note: '나무 심을 박고 다시 뚫는 과정' },
    { youtubeId: 'yJZEXG0qjZ0', title: 'How to Patch a Hole in Your Guitar', note: '큰 구멍 메우기' },
  ],
  sources: [SRC.looseNeck, SRC.commonIssues],
};

export const electronics: Guide = {
  id: 'electronics',
  title: '픽업 · 배선 수리 (납땜)',
  summary: '잭 청소로도 지직거림이 안 사라지거나, 소리가 아예 안 나는 픽업이 있을 때. 인두로 부품을 바꾸는 작업이에요.',
  level: 4,
  instruments: ['electric-guitar', 'bass'],
  minutes: 10,
  when: [
    '“잡음 줄이기”를 해도 케이블을 움직이면 소리가 끊길 때',
    '특정 픽업이나 스위치 위치에서만 소리가 안 날 때',
    '노브를 돌리면 “지직” 소리가 계속 날 때',
    '험 노이즈가 유난히 크거나, 줄에서 손을 떼면 잡음이 커질 때',
    '픽업을 다른 제품으로 바꾸고 싶을 때',
  ],
  tools: {
    essential: [
      { name: '케이블과 앰프', note: '어느 위치에서 소리가 나고 안 나는지 확인' },
      { name: '휴대폰 메모', note: '스위치 위치별 증상을 적어 두면 진단이 빨라짐' },
      { name: '납땜 인두 (온도 조절형, 40~60W)', note: '떨어진 선 다시 붙이기·잭 교체는 “납땜 기초” 가이드(레벨 3)로 직접 할 수 있어요' },
    ],
    upgrade: [
      { name: '멀티미터', note: '픽업 저항과 끊어진 선을 찾음' },
      { name: '팟(볼륨·톤), 잭, 스위치 교체 부품' },
      { name: '구리 테이프·도전 페인트', note: '캐비티를 감싸 잡음을 줄이는 쉴딩' },
    ],
  },
  beforeYouStart: [
    '떨어진 선을 다시 붙이거나 잭·팟을 같은 규격으로 바꾸는 정도는 “납땜 기초” 가이드(레벨 3)로 직접 할 수 있어요. 픽업 교체나 배선 방식 바꾸기는 맡기는 편이 안전합니다.',
    '액티브 픽업(배터리를 쓰는 픽업)이라면 배터리부터 새것으로 바꿔 보세요. 소리가 약하거나 지직거리는 원인인 경우가 많아요.',
  ],
  steps: [
    {
      title: '증상 정리하기',
      instructions: [
        '앰프에 연결하고 스위치 위치마다 소리를 들어 봅니다.',
        '볼륨·톤 노브를 끝에서 끝까지 천천히 돌려 봅니다.',
        '잭에 꽂힌 케이블을 살짝 흔들어 봅니다.',
        '어떤 조작에서 문제가 생기는지 적어 둡니다.',
      ],
      tip: '다른 케이블로도 똑같은지 먼저 확인하세요. 케이블 문제가 의외로 많아요.',
    },
    {
      title: '왜 생기나',
      instructions: [
        '납땜이 떨어지거나 금이 가면 소리가 끊깁니다.',
        '팟 안에 먼지가 끼거나 닳으면 노브를 돌릴 때 지직거립니다.',
        '접지선이 떨어지면 험 노이즈가 커집니다.',
      ],
    },
    {
      title: '수리점에서 하는 일',
      instructions: [
        '멀티미터로 픽업과 배선을 하나씩 재서 끊어진 곳을 찾습니다.',
        '떨어진 납땜을 다시 하고, 닳은 팟·잭·스위치를 교체합니다.',
        '픽업 교체는 배선도에 맞춰 선을 연결하고 높이까지 맞춥니다.',
        '잡음이 크면 캐비티 안을 구리 테이프나 도전 페인트로 감싸는 쉴딩을 합니다.',
      ],
    },
    { ...handOver, instructions: [...handOver.instructions.slice(0, 1), '교체할 부품을 직접 샀다면 함께 가져갑니다.', ...handOver.instructions.slice(3)] },
    {
      title: '받은 뒤 확인',
      instructions: ['모든 스위치 위치에서 소리를 들어 봅니다.', '노브를 끝까지 돌려도 잡음이 없는지 봅니다.'],
    },
  ],
  videos: [
    { youtubeId: '-MbTPPwD3cU', title: "How to Change Your Guitar's Pickups", note: '픽업 교체와 납땜 과정' },
    { youtubeId: '2K2NLJSSoxg', title: 'How to Fix a Noisy Jack', note: '잭 문제 확인' },
  ],
  sources: [SRC.hazeShielding, SRC.shieldingPaintTape, SRC.tubeampdoctor],
};

export const finishChip: Guide = {
  id: 'finish-chip',
  title: '도장 찍힘 · 깨짐',
  summary: '부딪혀 도장이 찍히거나 조각이 떨어졌을 때. 더 번지지 않게 하는 법과 수리점에서 하는 보수를 알아 둡니다.',
  level: 4,
  instruments: ['electric-guitar', 'bass'],
  minutes: 5,
  when: ['부딪힌 자리에 도장 조각이 떨어졌을 때', '찍힌 자리 주변으로 금이 퍼져 있을 때'],
  tools: {
    essential: [{ name: '투명 테이프', note: '들뜬 도장 조각이 더 떨어지지 않게 임시로 붙여 둠' }],
    upgrade: [
      { name: '도장 보수용 접착제·필러', note: '찍힌 홈을 조금씩 채움' },
      { name: '면도날 스크레이퍼·고운 사포', note: '채운 부분을 주변 높이에 맞춤' },
      { name: '광택 컴파운드' },
    ],
  },
  beforeYouStart: [
    '빈티지 악기는 도장을 손대면 가치가 떨어질 수 있어요. 수리 전에 꼭 상담하세요.',
    '나무가 드러난 상태로 오래 두면 습기를 먹어 주변 도장이 더 들뜰 수 있습니다.',
  ],
  steps: [
    {
      title: '조각 지키기',
      instructions: ['떨어진 도장 조각이 있다면 모아 둡니다.', '들뜬 부분은 투명 테이프로 살짝 눌러 붙여 둡니다.'],
    },
    {
      title: '수리점에서 하는 일',
      instructions: [
        '들뜬 조각은 다시 접착합니다.',
        '떨어져 나간 자리는 투명 도료나 필러로 여러 번 채워 굳힙니다.',
        '주변 높이에 맞게 깎고 광을 냅니다.',
        '색이 있는 도장은 색을 맞춰 칠하지만, 가까이서 보면 자국이 남는 경우가 많아요.',
      ],
    },
    handOver,
  ],
  videos: [{ youtubeId: 'sMSrb3LZJaw', title: "How to Fix a Chip in Your Guitar's Finish", note: '찍힌 자리를 채우고 다듬는 과정' }],
  sources: [SRC.nitroPoly, SRC.vintageValue],
};

export const choosingShop: Guide = {
  id: 'choosing-shop',
  title: '수리점 고르고 맡기기',
  summary: '처음 악기를 맡길 때 어떤 곳을 고르고, 무엇을 물어보고, 받은 뒤 무엇을 확인하면 좋은지.',
  level: 4,
  instruments: ['electric-guitar', 'bass'],
  minutes: 5,
  when: ['레벨 4 작업이 필요할 때', '셋업을 직접 하다 멈추고 맡기기로 했을 때'],
  tools: {
    essential: [
      { name: '내 셋업 기록', note: '줄 굵기, 튜닝, 넥 휨, 줄 높이(mm)' },
      { name: '휴대폰 카메라', note: '맡기기 전 악기 상태 기록' },
    ],
  },
  beforeYouStart: ['모든 수리점이 모든 작업을 잘하는 것은 아니에요. 셋업만 하는 곳, 큰 구조 수리를 하는 곳이 다를 수 있습니다.'],
  steps: [
    {
      title: '수리점 고르기',
      instructions: [
        '내 악기와 비슷한 종류(일렉기타, 베이스, 빈티지 등)를 많이 다루는 곳을 찾습니다.',
        '수리 전후 사진이나 작업 기록을 공개하는 곳이 좋아요.',
        '주변 연주자에게 실제로 맡겨 본 곳을 물어봅니다.',
      ],
    },
    {
      title: '상담할 때',
      instructions: [
        '증상을 말하고, 직접 해 본 점검 결과를 보여 줍니다.',
        '수리사가 악기를 직접 보고 설명해 주는지, 내 말을 끝까지 듣는지 봅니다.',
        '견적, 기간, 셋업 포함 여부를 작업 전에 확인합니다.',
      ],
      tip: '작은 셋업부터 맡겨 보고 결과가 마음에 들면 큰 작업을 맡기는 것도 좋은 방법이에요.',
    },
    {
      title: '맡기기 전 준비',
      instructions: [
        '악기를 앞·뒤·헤드·문제 부위로 사진 찍어 둡니다.',
        '케이스 안의 소지품과 액세서리는 빼 둡니다.',
        '맡긴 날짜와 요청 내용을 영수증이나 메시지로 남겨 둡니다.',
      ],
    },
    {
      title: '받을 때 확인',
      instructions: [
        '그 자리에서 악기를 연주해 봅니다.',
        '요청한 증상이 해결됐는지, 줄 높이가 원한 값인지 확인합니다.',
        '어떤 작업을 했는지 설명을 듣고, 문제가 다시 생기면 어떻게 하는지 물어봅니다.',
      ],
      checkpoint: '수리 뒤 넥 휨과 줄 높이를 재서 내 기록에 남겨 두었나요?',
    },
  ],
  sources: [SRC.chooseRepairman, SRC.chooseRepairperson, SRC.findLuthier],
};
