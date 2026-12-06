// 내 기타 알아보기: 생김새로 계열을 고르면 셋업할 때 알아 둘 점을 보여 줍니다
import type { Instrument } from '@/types/guide';

export interface Family {
  id: string;
  instrument: Instrument;
  name: string;
  /** 알아보는 법 */
  looks: string;
  /** 보통의 스케일 */
  scale: string;
  neck: string;
  /** 줄 교체 가이드의 브릿지 선택지 id (대표값) */
  bridge?: string;
  /** 이 계열에서 특히 볼 가이드 */
  guides: string[];
  notes: string[];
}

export const families: Family[] = [
  {
    id: 'strat',
    instrument: 'electric-guitar',
    name: '스트랫 계열',
    looks: '양쪽에 뿔처럼 튀어나온 바디, 싱글코일 3개(또는 험버커 섞임), 바가 달린 트레몰로',
    scale: '648mm',
    neck: '볼트 온 (넥 뒤 바디에 나사 4개)',
    bridge: 'strat-trem',
    guides: ['trem-springs', 'action', 'neck-shim'],
    notes: ['트레몰로가 띄워져 있으면 줄 굵기를 바꿀 때 스프링도 다시 맞춰야 해요.', '볼트 온이라 넥 각도 문제는 심으로 쉽게 고칠 수 있어요.'],
  },
  {
    id: 'tele',
    instrument: 'electric-guitar',
    name: '텔레 계열',
    looks: '한쪽만 파인 납작한 바디, 브릿지 픽업이 금속판 위에 비스듬히, 뒷면에 줄 구멍 6개',
    scale: '648mm',
    neck: '볼트 온',
    bridge: 'through-body',
    guides: ['action', 'intonation', 'neck-shim'],
    notes: ['빈티지형 브릿지는 새들 하나에 줄 두 개가 올라가서 인토네이션을 완벽히 맞추기 어려워요. 그게 정상이에요.'],
  },
  {
    id: 'lp',
    instrument: 'electric-guitar',
    name: '레스폴 계열',
    looks: '한쪽만 파인 두툼한 바디, 험버커 2개(또는 P-90), 브릿지와 꼬리판이 따로',
    scale: '628.6mm',
    neck: '셋 넥 (접착)',
    bridge: 'tom-stopbar',
    guides: ['action', 'intonation', 'pickup-height'],
    notes: ['헤드가 뒤로 꺾여 있어 넘어지면 헤드 뒤가 잘 부러져요. 스탠드에 세우거나 케이스에 두세요.', '스케일이 짧아 같은 굵기라도 스트랫보다 줄이 부드럽게 느껴져요.'],
  },
  {
    id: 'sg',
    instrument: 'electric-guitar',
    name: 'SG 계열',
    looks: '양쪽에 뾰족한 뿔, 얇고 가장자리를 깎은 바디',
    scale: '628.6mm',
    neck: '셋 넥 (접착)',
    bridge: 'tom-stopbar',
    guides: ['action', 'intonation', 'pickup-height'],
    notes: ['바디가 가벼워 스트랩을 메면 헤드 쪽으로 기우는 경우가 있어요.'],
  },
  {
    id: 'offset',
    instrument: 'electric-guitar',
    name: '오프셋 계열 (재즈마스터·재규어·머스탱)',
    looks: '허리가 비대칭으로 비틀린 바디, 넓적하거나 테두리가 있는 싱글코일',
    scale: '648mm (재규어·머스탱은 610mm가 많아요)',
    neck: '볼트 온',
    bridge: 'strat-trem',
    guides: ['action', 'intonation', 'restring'],
    notes: ['떠 있는 트레몰로와 브릿지 구조가 독특해서 줄이 새들에서 빠지기도 해요. 줄을 너무 가늘게 쓰지 않는 편이 안정적이에요.'],
  },
  {
    id: 'superstrat',
    instrument: 'electric-guitar',
    name: '슈퍼스트랫 계열 (아이바니즈·잭슨 등)',
    looks: '뾰족한 뿔, 24프렛, 험버커, 너트에서 쇠 조각으로 줄을 꽉 잠그는 락킹 트레몰로',
    scale: '648mm',
    neck: '볼트 온 또는 넥 스루',
    guides: ['floyd-restring', 'trem-springs', 'action'],
    notes: ['플로이드 로즈는 줄 교체 방법이 완전히 달라요. 꼭 전용 가이드를 따라 하세요.', '고정형 브릿지 모델도 있어요. 트레몰로 바가 없으면 일반 가이드를 보면 돼요.'],
  },
  {
    id: 'semi',
    instrument: 'electric-guitar',
    name: '세미 할로우·할로우 바디',
    looks: '바디에 f 모양 구멍, 두툼하거나 얇은 통 울림 바디',
    scale: '약 622~629mm (모델마다 달라요)',
    neck: '셋 넥이 많아요',
    bridge: 'tom-stopbar',
    guides: ['restring', 'action', 'intonation'],
    notes: ['나무 브릿지가 올려져만 있는 모델은 줄을 한 번에 다 빼면 브릿지가 움직여요. 한 줄씩 바꾸세요.', '습도 변화에 더 민감해요.'],
  },
  {
    id: 'pbass',
    instrument: 'bass',
    name: '프레시전 베이스 계열',
    looks: '둘로 나뉜 픽업 하나',
    scale: '864mm',
    neck: '볼트 온',
    bridge: 'bass-through',
    guides: ['restring', 'action', 'pickup-height'],
    notes: ['두 조각 픽업이 험을 지우는 구조라 조용해요.'],
  },
  {
    id: 'jbass',
    instrument: 'bass',
    name: '재즈 베이스 계열',
    looks: '싱글코일 2개, 비대칭 바디, 너트 쪽이 좁은 넥',
    scale: '864mm',
    neck: '볼트 온',
    bridge: 'bass-through',
    guides: ['restring', 'action', 'pickup-height', 'noise'],
    notes: ['픽업 하나만 켜면 험이 생기고, 두 개를 똑같이 켜면 조용해져요.'],
  },
  {
    id: 'mmbass',
    instrument: 'bass',
    name: '스팅레이 계열 (액티브)',
    looks: '큰 험버커 하나, 뒷면에 9V 배터리 칸',
    scale: '864mm',
    neck: '볼트 온',
    bridge: 'bass-through',
    guides: ['restring', 'action', 'noise'],
    notes: ['소리가 작아지거나 찌그러지면 먼저 배터리를 바꾸세요. 케이블을 꽂아 두면 배터리가 계속 닳아요.'],
  },
  {
    id: 'shortbass',
    instrument: 'bass',
    name: '쇼트 스케일 베이스',
    looks: '기타처럼 작고 넥이 짧음 (회프너, 머스탱 베이스, SG형 베이스 등)',
    scale: '약 762mm',
    neck: '모델마다 달라요',
    guides: ['restring', 'action'],
    notes: ['줄은 반드시 쇼트 스케일용을 사세요. 롱 스케일용은 너무 길어서 감기지 않거나, 굵은 부분이 줄감개에 걸려요.'],
  },
];
