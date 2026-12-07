import { SRC } from '../sources';
import type { Guide } from '@/types/guide';

export const restring: Guide = {
  id: 'restring',
  title: '줄 교체하기',
  summary: '브릿지와 줄감개 종류에 맞춰 줄을 끼우고 감는 법. 셋업의 기본입니다.',
  level: 1,
  instruments: ['electric-guitar', 'bass'],
  minutes: 30,
  when: ['줄이 녹슬거나 색이 변했을 때', '튜닝이 잘 안 맞고 소리가 먹먹할 때', '셋업을 하기 전'],
  tools: {
    essential: [
      { name: '새 줄 세트', note: '처음에는 지금과 같은 굵기(게이지)로' },
      { name: '니퍼 (줄 커터)' },
      { name: '튜너', note: '스마트폰 튜너 앱도 OK' },
    ],
    upgrade: [
      { name: '스트링 와인더', note: '감는 시간이 1/5로. 커터가 달린 3-in-1 제품이 편해요' },
      { name: '넥 받침대', note: '작업 중 기타가 구르지 않게' },
      { name: '클립 튜너', note: '시끄러운 곳에서도 정확해요' },
    ],
  },
  beforeYouStart: [
    '줄 굵기(게이지)를 바꾸면 넥 휨, 줄 높이, 인토네이션도 달라집니다. 처음에는 같은 게이지로 바꾸세요.',
    '더블락킹 트레몰로(플로이드 로즈 등)는 이 가이드의 대상이 아닙니다. 레벨 3의 전용 가이드를 보세요.',
    '줄 끝은 날카롭습니다. 자를 때 얼굴 쪽으로 튀지 않게 하세요.',
  ],
  choices: [
    {
      id: 'bridge',
      question: '내 악기의 브릿지는?',
      options: [
        { id: 'strat-trem', label: '스트랫식 트레몰로', hint: '바 달린 브릿지, 줄을 뒷면에서 넣음', only: 'electric-guitar' },
        { id: 'through-body', label: '바디 관통 하드테일', hint: '텔레캐스터처럼 뒷면에 줄 구멍이 줄지어 있음', only: 'electric-guitar' },
        { id: 'top-load', label: '탑로드 하드테일', hint: '뒷면 구멍 없이 브릿지 뒤쪽으로 줄을 넣음', only: 'electric-guitar' },
        { id: 'tom-stopbar', label: '튠오매틱 + 스톱바', hint: '레스폴, SG처럼 브릿지와 테일피스가 따로', only: 'electric-guitar' },
        { id: 'wraparound', label: '랩어라운드(바 브릿지)', hint: '막대 하나가 브릿지와 테일피스 역할', only: 'electric-guitar' },
        { id: 'bigsby', label: '빅스비', hint: '큰 아치형 비브라토 테일피스', only: 'electric-guitar' },
        { id: 'bass-top', label: '베이스 탑로드', hint: '브릿지 뒤 구멍으로 넣음', only: 'bass' },
        { id: 'bass-through', label: '베이스 바디 관통', hint: '뒷면에서 넣음', only: 'bass' },
      ],
    },
    {
      id: 'tuner',
      question: '줄감개(머신헤드)는?',
      options: [
        { id: 'standard', label: '일반형', hint: '기둥 옆으로 구멍이 뚫려 있음', only: 'electric-guitar' },
        { id: 'vintage', label: '빈티지형 (가운데 구멍)', hint: '기둥 꼭대기 가운데 구멍 + 세로 홈', only: 'electric-guitar' },
        { id: 'locking', label: '락킹 줄감개', hint: '뒤에 잠금 다이얼이 있음', only: 'electric-guitar' },
        { id: 'bass-std', label: '베이스 줄감개', hint: '굵은 기둥, 가운데 구멍', only: 'bass' },
      ],
    },
  ],
  steps: [
    {
      title: '작업 자리 준비',
      instructions: [
        '평평한 테이블에 수건이나 매트를 깔고, 넥 아래를 받쳐 둡니다.',
        '새 줄 포장을 열고 줄 순서(굵기)를 확인합니다.',
      ],
      tip: '처음엔 한 줄씩 빼고 끼우면 순서와 감는 방향을 헷갈리지 않아요.',
      variants: {
        choice: 'bridge',
        byOption: {
          'tom-stopbar': {
            instructions: [
              '평평한 테이블에 수건을 깔고 넥 아래를 받쳐 둡니다.',
              '튠오매틱 브릿지는 줄 압력으로만 고정됩니다. 반드시 한 줄씩 교체하세요.',
              '모두 빼야 한다면 브릿지 방향(새들 나사가 어느 쪽을 보는지)을 사진으로 찍어 두세요.',
            ],
            caution: '브릿지를 반대로 끼우면 인토네이션이 틀어집니다.',
          },
          'strat-trem': {
            instructions: [
              '평평한 테이블에 수건을 깔고 넥 아래를 받쳐 둡니다.',
              '트레몰로 브릿지는 줄 장력과 뒤쪽 스프링이 균형을 이룹니다. 한 줄씩 교체하면 균형이 덜 무너져요.',
            ],
            tip: '줄 굵기를 바꾸면 브릿지가 들리거나 내려앉을 수 있어요. 그때는 뒷면 스프링 나사를 조정해야 합니다(레벨 3).',
          },
        },
      },
    },
    {
      title: '헌 줄 풀기',
      instructions: [
        '가장 굵은 줄부터 시작합니다.',
        '줄감개를 돌려 줄이 완전히 느슨해질 때까지 풉니다.',
        '느슨해지면 니퍼로 가운데를 잘라 양쪽으로 빼냅니다.',
      ],
      caution: '팽팽한 줄을 자르지 마세요. 줄이 튀어 다치거나 도장면에 흠이 생길 수 있어요.',
      checkpoint: '헤드 쪽과 브릿지 쪽 조각을 모두 빼냈나요?',
    },
    {
      title: '브릿지에 새 줄 끼우기',
      instructions: ['볼엔드(동그란 쇠 끝) 반대쪽부터 브릿지에 넣고, 볼엔드가 걸릴 때까지 당깁니다.'],
      variants: {
        choice: 'bridge',
        byOption: {
          'strat-trem': {
            instructions: [
              '기타 뒷면 트레몰로 덮개 구멍으로 줄을 넣습니다.',
              '트레몰로 블록 구멍을 지나 새들 위로 나오게 밀어 넣습니다.',
              '볼엔드가 블록 안에 “딱” 걸릴 때까지 넥 쪽으로 당깁니다.',
            ],
            image: 'bridge-through-body',
            tip: '볼엔드가 블록 구멍 안으로 끝까지 들어가야 튜닝이 안정돼요.',
          },
          'through-body': {
            instructions: [
              '기타 뒷면의 줄 구멍(페룰)으로 줄을 넣습니다.',
              '바디를 지나 브릿지 새들 위로 나오게 밀어 넣습니다.',
              '볼엔드가 페룰에 걸릴 때까지 당깁니다.',
            ],
            image: 'bridge-through-body',
          },
          'top-load': {
            instructions: [
              '브릿지 뒤쪽 구멍으로 줄을 넣어 새들 위로 빼냅니다.',
              '볼엔드가 브릿지 뒤에 걸릴 때까지 당깁니다.',
            ],
            image: 'bridge-bass',
          },
          'tom-stopbar': {
            instructions: [
              '스톱바 테일피스 뒤쪽(엔드핀 쪽) 구멍으로 줄을 넣어 앞(넥 쪽)으로 빼냅니다.',
              '브릿지 새들 홈 위로 줄을 올립니다.',
              '볼엔드가 스톱바에 걸릴 때까지 당깁니다.',
            ],
            image: 'bridge-tom',
          },
          wraparound: {
            instructions: [
              '줄을 브릿지 앞(넥 쪽)에서 구멍에 넣어 뒤로 빼냅니다.',
              '빼낸 줄을 브릿지 위로 넘겨 넥 쪽으로 향하게 합니다.',
              '볼엔드가 구멍 앞에 걸릴 때까지 당깁니다.',
            ],
            image: 'bridge-wrap',
            tip: '모델에 따라 뒤에서 넣는 것도 있어요. 헌 줄이 어떻게 걸려 있었는지 먼저 보고 똑같이 끼우세요.',
          },
          bigsby: {
            instructions: [
              '빅스비 롤러 아래로 줄을 넣어 볼엔드를 롤러의 핀에 겁니다.',
              '볼엔드 바로 앞을 손가락으로 살짝 꺾어 두면 핀에서 잘 빠지지 않아요.',
              '줄을 롤러 아래로 돌려 브릿지 쪽으로 빼고, 튜닝하는 동안 한 손으로 줄을 잡아 장력을 유지합니다.',
            ],
            caution: '빅스비는 줄이 팽팽해질 때까지 볼엔드가 계속 빠지려 합니다. 서두르지 말고 손으로 잡은 채 감으세요.',
          },
          'bass-top': {
            instructions: [
              '브릿지 뒤쪽 구멍으로 줄을 넣어 새들 위로 빼냅니다.',
              '볼엔드가 걸릴 때까지 당깁니다.',
            ],
            image: 'bridge-bass',
          },
          'bass-through': {
            instructions: [
              '베이스 뒷면 구멍으로 줄을 넣어 새들 위로 빼냅니다.',
              '볼엔드가 걸릴 때까지 당깁니다.',
            ],
            image: 'bridge-through-body',
          },
        },
      },
      checkpoint: '줄을 당겼을 때 볼엔드가 걸려 더 빠지지 않나요?',
    },
    {
      title: '줄감개에 걸기',
      instructions: ['줄 끝을 줄감개 기둥 구멍에 통과시킵니다.'],
      variants: {
        choice: 'tuner',
        byOption: {
          standard: {
            instructions: [
              '줄을 해당 줄감개 기둥까지 당긴 뒤, 손가락 두세 마디(약 5cm) 여유를 둡니다.',
              '줄 끝을 기둥 구멍에 통과시킵니다.',
              '통과한 줄 끝을 감기는 방향의 반대로 기둥에 한 번 둘러, 감길 때 줄 끝이 눌려 고정되게 합니다.',
            ],
            image: 'wind-standard',
            tip: '감은 줄(굵은 줄) 2~3바퀴, 민 줄(얇은 줄) 3~5바퀴가 적당해요. 너무 많이 감으면 튜닝이 불안정해집니다.',
          },
          vintage: {
            instructions: [
              '줄을 다음 줄감개(한 칸 더 먼 기둥) 정도 길이까지 당깁니다.',
              '그 지점에서 줄을 직각으로 꺾고, 꺾은 곳에서 약 2~3cm 남기고 자릅니다.',
              '자른 끝을 기둥 가운데 구멍에 꽂고, 꺾인 부분을 세로 홈에 맞춥니다.',
            ],
            image: 'wind-vintage',
            caution: '감은 줄은 꺾기 전에 자르면 코일이 풀릴 수 있어요. 꼭 꺾고 나서 자르세요.',
          },
          locking: {
            instructions: [
              '기둥 구멍이 줄 방향을 향하도록 줄감개를 돌려 둡니다.',
              '줄을 구멍에 끝까지 통과시키고 팽팽하게 당깁니다.',
              '뒤쪽 잠금 다이얼을 돌려 줄을 잠급니다.',
            ],
            image: 'wind-locking',
            tip: '락킹 줄감개는 1바퀴 미만만 감는 게 정상이에요. 그래서 튜닝이 빨리 안정됩니다.',
          },
          'bass-std': {
            instructions: [
              '줄을 다음 줄감개(한 칸 더 먼 기둥) 정도 길이까지 당깁니다.',
              '그 지점에서 직각으로 꺾고, 꺾은 곳에서 약 3~5cm 남기고 자릅니다.',
              '자른 끝을 기둥 가운데 구멍에 꽂습니다.',
            ],
            image: 'wind-vintage',
            caution: '베이스 줄은 꺾지 않고 자르면 감긴 코일이 풀려 줄을 못 쓰게 됩니다. 반드시 먼저 꺾고 자르세요.',
            tip: '베이스는 2~3바퀴 감기면 적당해요. 줄 끝의 실(실크) 감긴 부분이 기둥에 감기지 않게 길이를 맞추세요.',
          },
        },
      },
    },
    {
      title: '줄 감기',
      instructions: [
        '한 손으로 줄을 살짝 당겨 팽팽하게 잡고, 다른 손으로 줄감개를 돌립니다.',
        '줄이 기둥에 위에서 아래로 차곡차곡 감기게 합니다.',
        '줄이 헤드 안쪽(가운데 방향)을 지나도록 감는 방향을 맞춥니다.',
      ],
      tip: '아래로 감기면 너트 쪽 줄 각도가 깊어져 소리와 튜닝이 안정됩니다.',
      checkpoint: '줄이 너트 홈과 브릿지 새들 홈에 제대로 올라가 있나요?',
      image: 'wind-standard',
      variants: {
        choice: 'tuner',
        byOption: {
          locking: {
            instructions: [
              '줄감개를 돌려 튜닝 음 근처까지 올립니다. 1바퀴 미만이면 충분합니다.',
              '줄이 너트 홈과 새들 홈에 제대로 올라갔는지 확인합니다.',
            ],
            image: 'wind-locking',
          },
        },
      },
    },
    {
      title: '튜닝하고 늘리기',
      instructions: [
        '튜너를 보며 목표 음까지 천천히 올립니다.',
        '줄 가운데를 손가락으로 살짝 들어 올려, 줄 전체를 몇 번 늘려 줍니다.',
        '다시 튜닝합니다. 음이 거의 안 떨어질 때까지 2~3번 반복합니다.',
      ],
      caution: '세게 당기면 끊어집니다. 살짝 들어 올리는 정도면 충분해요.',
      checkpoint: '늘리고 다시 쳐도 음이 거의 안 떨어지나요?',
    },
    {
      title: '나머지 줄 반복하고 마무리',
      instructions: [
        '같은 방법으로 나머지 줄을 하나씩 교체합니다.',
        '모두 끝나면 남는 줄을 기둥에서 0.5cm 정도 남기고 자릅니다.',
        '마지막으로 전체를 한 번 더 튜닝합니다.',
      ],
      tip: '새 줄은 하루 정도 튜닝이 조금씩 내려갈 수 있어요. 정상입니다.',
      variants: {
        choice: 'bridge',
        byOption: {
          'strat-trem': {
            instructions: [
              '같은 방법으로 나머지 줄을 하나씩 교체합니다.',
              '남는 줄을 기둥에서 0.5cm 정도 남기고 자릅니다.',
              '트레몰로는 한 줄을 맞추면 다른 줄이 살짝 틀어집니다. 전체 튜닝을 3~4번 돌아가며 맞추세요.',
            ],
            checkpoint: '브릿지 뒤쪽이 원래 높이(바디에 붙어 있거나 살짝 떠 있는 상태)와 같나요?',
          },
        },
      },
    },
  ],
  whenToStop: [
    '같은 위치에서 줄이 반복해서 끊어질 때 (새들이나 너트에 날카로운 부분이 있을 수 있음)',
    '줄감개가 헛돌거나 너무 뻑뻑할 때',
    '트레몰로 브릿지가 크게 들리거나 내려앉아 돌아오지 않을 때',
    '더블락킹 트레몰로(플로이드 로즈 등)가 달린 기타',
  ],
  sources: [SRC.guitarPlayer12, SRC.benchGuide],
};
