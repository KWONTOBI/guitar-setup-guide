import { SRC } from '../sources';
import type { Guide } from '@/types/guide';

export const clean: Guide = {
  id: 'clean',
  title: '지판 청소와 프렛 광택',
  summary: '줄을 뺀 김에 지판의 때를 벗기고 프렛을 반짝이게. 손끝 느낌이 확 달라집니다.',
  level: 1,
  instruments: ['electric-guitar', 'bass'],
  minutes: 20,
  when: ['줄 교체할 때 (1년에 1~2번이면 충분)', '프렛이 거뭇하고 벤딩할 때 긁히는 느낌일 때'],
  tools: {
    essential: [
      { name: '부드러운 천 2장 (극세사, 면 티셔츠)' },
      { name: '오래된 피크 또는 나무 막대', note: '프렛 옆에 낀 때 긁어내기' },
      { name: '마스킹 테이프', note: '프렛 광택 낼 때 지판 가리기' },
    ],
    upgrade: [
      { name: '지판 오일(전용 컨디셔너)', note: '로즈우드·에보니 같은 무도장 지판만. 메이플 지판은 쓰지 않음' },
      { name: '프렛 가드(금속 보호판)', note: '테이프보다 빠르고 지판 긁힘을 확실히 막아요' },
      { name: '프렛 전용 지우개 또는 마이크로 연마 페이퍼', note: '단계별 입자로 거울처럼 광이 납니다' },
      { name: '디지털 습도계', note: '악기 두는 방·케이스 습도 확인. 45~55%가 가장 좋아요 (“습도 관리” 화면 참고)' },
      { name: '넥 받침대', note: '작업 중 기타가 구르지 않게' },
    ],
  },
  beforeYouStart: [
    '먼저 내 지판이 어떤 나무인지 확인하세요. 밝은 노란색에 광택이 있으면 메이플(도장된 지판)입니다.',
    '메이플 지판에는 오일을 바르지 않습니다. 마른 천이나 약간 젖은 천으로만 닦으세요.',
    '철수세미나 차량용 연마제는 쓰지 마세요. 지판과 프렛 모두 상할 수 있습니다.',
  ],
  steps: [
    {
      title: '줄 모두 빼기',
      instructions: [
        '“줄 교체” 가이드의 1~2단계대로 줄을 모두 풉니다.',
        '튠오매틱 브릿지는 줄을 다 빼면 빠질 수 있으니, 위치를 사진 찍어 두거나 테이프로 붙여 둡니다.',
        '스트랫 트레몰로는 줄을 다 빼도 괜찮지만 트레몰로 블록이 내려앉습니다. 새 줄을 끼울 때 다시 올라옵니다.',
      ],
    },
    {
      title: '지판 때 벗기기',
      instructions: [
        '마른 천으로 지판 전체를 닦습니다.',
        '프렛 옆에 낀 검은 때는 피크 끝으로 살살 긁어냅니다.',
        '심하면 천을 아주 살짝만 적셔 닦고, 바로 마른 천으로 물기를 없앱니다.',
      ],
      caution: '물을 직접 붓거나 흥건하게 적시지 마세요. 나무가 물을 먹으면 부풀 수 있습니다.',
    },
    {
      title: '프렛 광택 내기',
      instructions: [
        '마스킹 테이프나 프렛 가드로 프렛 양옆의 지판을 가립니다.',
        '프렛 지우개, 연마 페이퍼, 금속 광택 천 중 하나로 프렛을 길이 방향으로 문지릅니다.',
        '마른 천으로 가루를 닦고 테이프를 뗍니다.',
      ],
      image: 'fret-guard',
      tip: '테이프는 한 번에 3~4개 프렛씩 붙이면 덜 지칩니다.',
    },
    {
      title: '지판 오일 (무도장 지판만)',
      instructions: [
        '로즈우드·에보니 같은 무도장 지판이면 오일을 천에 조금 묻혀 얇게 바릅니다.',
        '몇 분 뒤 남은 오일을 마른 천으로 깨끗이 닦아 냅니다.',
        '메이플 지판이면 이 단계는 건너뜁니다.',
      ],
      caution: '오일은 적을수록 좋아요. 1년에 한두 번이면 충분합니다.',
      checkpoint: '지판이 끈적이지 않고, 프렛이 반짝이나요?',
    },
    {
      title: '새 줄 끼우기',
      instructions: ['이제 “줄 교체” 가이드로 새 줄을 끼웁니다.'],
    },
  ],
  videos: [
    { youtubeId: 'cECJpVSzW40', title: 'How to Clean and Polish Your Guitar Frets with Fret Erasers', note: '프렛 지우개 쓰는 법' },
    { youtubeId: 'IqDIIGS3nM0', title: 'Fret Polishing Tricks You Should Know', note: '프렛 광택 요령' },
  ],
  sources: [SRC.guitarPlayer12, SRC.stringjoy, SRC.solidBodyCare],
};
