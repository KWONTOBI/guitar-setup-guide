import { SRC } from '../sources';
import type { Guide } from '@/types/guide';

export const noise: Guide = {
  id: 'noise',
  title: '지직거림 잡기 (잭·노브·스위치)',
  summary: '케이블 꽂는 곳이 헐겁거나 노브를 돌릴 때 지직거리면, 대부분 조이고 닦는 것만으로 해결됩니다.',
  level: 1,
  instruments: ['electric-guitar', 'bass'],
  minutes: 20,
  when: ['케이블을 건드리면 소리가 끊기거나 “지직”', '볼륨·톤 노브를 돌릴 때 잡음', '픽업 스위치를 바꿀 때 “딱” 소리나 끊김'],
  tools: {
    essential: [
      { name: '드라이버 세트(십자 1번·2번, 일자)' },
      { name: '스패너(10mm 등) 또는 몽키 스패너', note: '잭 너트 조이기' },
      { name: '전자 접점 부활제(접점 클리너 스프레이)', note: '전자제품 매장에서 구할 수 있어요' },
    ],
    upgrade: [
      { name: '잭 렌치 (잭 전용 공구)', note: '잭 안쪽을 잡아 주어 너트를 조일 때 안쪽 배선이 꼬이지 않아요' },
      { name: '케이블 테스터', note: '문제가 기타인지 케이블인지 바로 구분' },
      { name: '멀티미터', note: '잭과 선이 제대로 이어졌는지 삐 소리로 확인' },
    ],
  },
  beforeYouStart: [
    '먼저 다른 케이블로 바꿔 보세요. 생각보다 케이블이 원인인 경우가 많아요.',
    '앰프 볼륨을 낮춘 상태에서 작업하세요.',
    '납땜이 떨어졌거나 선이 끊어졌다면 이 가이드 범위를 넘습니다. “납땜 기초” 가이드(레벨 3)를 보거나 수리점에 맡기세요.',
  ],
  steps: [
    {
      title: '원인 좁히기',
      instructions: [
        '다른 케이블로 바꿔 봅니다. 그래도 같으면 기타 쪽 문제입니다.',
        '케이블을 꽂은 채 잭 부분을 살짝 흔들어 봅니다. 이때 잡음이 나면 잭 문제.',
        '노브를 돌릴 때만 나면 노브(포트) 문제, 스위치를 바꿀 때만 나면 스위치 문제입니다.',
      ],
    },
    {
      title: '헐거운 잭 조이기',
      instructions: [
        '잭 바깥쪽 너트가 헐거워 잭이 돌아가면, 안쪽 배선이 꼬이기 전에 바로잡아야 합니다.',
        '잭 플레이트를 열 수 있으면 열어서 안쪽 잭 몸통을 손으로 잡습니다.',
        '안쪽을 잡은 채로 바깥 너트를 렌치로 조입니다.',
      ],
      caution: '안쪽을 잡지 않고 너트만 돌리면 잭 전체가 같이 돌면서 선이 끊어질 수 있어요.',
    },
    {
      title: '노브·스위치 닦기',
      instructions: [
        '뒷판(또는 픽가드)을 열고 노브 부품(포트)의 작은 구멍과 스위치 접점을 찾습니다.',
        '접점 부활제를 짧게 한 번 뿌립니다.',
        '노브를 끝에서 끝까지 10번 정도 돌리고, 스위치를 여러 번 바꿉니다.',
      ],
      tip: '한 번에 해결이 안 되면 한 번 더 뿌리고 돌려 보세요.',
      caution: '스프레이를 눈에 뿌리지 않게 조심하세요. 많이 뿌릴 필요는 없습니다.',
    },
    {
      title: '확인',
      instructions: ['앰프에 연결하고 노브·스위치·잭을 다시 움직여 보며 잡음이 사라졌는지 듣습니다.'],
      checkpoint: '잡음이 사라졌나요? 계속되면 배선이나 납땜 문제일 수 있어요.',
    },
  ],
  whenToStop: [
    '안쪽 선이 끊어졌거나 납땜이 떨어진 게 보일 때',
    '잭이 바디 안으로 빠져 버렸을 때',
    '잡음이 “웅~” 하는 험(hum)이고 손을 줄에 대면 줄어들 때 (접지·쉴딩 문제)',
  ],
  videos: [{ youtubeId: '2K2NLJSSoxg', title: 'How To Fix A Noisy Jack In A Telecaster', note: '텔레캐스터 잭 수리 과정' }],
  sources: [SRC.guitarPlayer12, SRC.stringjoy, SRC.hazeShielding],
};

export const strapButton: Guide = {
  id: 'strap-button',
  title: '헐거운 스트랩 버튼 고치기',
  summary: '스트랩 버튼이 빠지면 악기가 바닥으로 떨어집니다. 헐거울 때 바로 고치세요.',
  level: 1,
  instruments: ['electric-guitar', 'bass'],
  minutes: 15,
  when: ['스트랩 버튼이 손으로 돌아가거나 흔들릴 때'],
  tools: {
    essential: [
      { name: '드라이버 세트(십자 1번·2번, 일자)' },
      { name: '나무 이쑤시개 2~3개' },
      { name: '목공용 풀(흰색 PVA)' },
      { name: '커터 칼' },
    ],
    upgrade: [
      { name: '스트랩 락', note: '스트랩이 버튼에서 빠지는 것 자체를 막아요' },
      { name: '펠트 와셔', note: '버튼과 도장면 사이에 끼워 도장을 보호' },
    ],
  },
  beforeYouStart: [
    '나사를 그냥 더 세게 조이면 구멍이 더 망가집니다.',
    '풀이 마르는 데 몇 시간 걸리니 연주 일정이 없을 때 하세요.',
  ],
  steps: [
    {
      title: '나사 빼기',
      instructions: ['스트랩 버튼 나사를 끝까지 풀어 빼냅니다.', '버튼과 펠트 와셔를 잃어버리지 않게 따로 둡니다.'],
    },
    {
      title: '구멍 채우기',
      instructions: [
        '이쑤시개에 목공 풀을 묻혀 구멍에 꽂습니다.',
        '구멍이 꽉 찰 때까지 2~3개를 넣습니다.',
        '튀어나온 부분은 커터 칼로 바디 표면에 맞춰 잘라 냅니다.',
      ],
      image: 'strap-button',
      caution: '도장면에 흠이 생기지 않게, 칼을 바디와 평행하게 눕혀 자르세요.',
    },
    {
      title: '말리고 다시 박기',
      instructions: [
        '풀이 완전히 마를 때까지 기다립니다 (몇 시간 이상).',
        '버튼을 대고 나사를 다시 박습니다. 처음 박을 때는 천천히.',
      ],
      checkpoint: '버튼을 손으로 비틀어도 움직이지 않나요?',
    },
  ],
  whenToStop: ['구멍 주변 나무가 갈라졌거나 도장이 크게 들떴을 때'],
  videos: [{ youtubeId: 'zRSRU48hC_g', title: 'How to check and replace your guitar strap button - best method', note: '스트랩 버튼 점검과 교체' }],
  sources: [SRC.guitarPlayer12],
};
