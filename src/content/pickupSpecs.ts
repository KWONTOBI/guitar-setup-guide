// 브랜드별 출고 픽업 높이. 각 브랜드가 밝힌 값을 mm로 옮기고 원래 인치 값을 괄호에 적었어요.
import type { Instrument } from '@/types/guide';

export interface PickupRow {
  label: string;
  /** 굵은 줄 쪽 */
  low: string;
  /** 얇은 줄 쪽 */
  high: string;
}

export interface PickupBrand {
  brand: string;
  instrument: Instrument;
  rows: PickupRow[];
  /** 재는 방법이 기본과 다를 때, 또는 덧붙일 말 */
  note?: string;
  sources: { title: string; url: string }[];
}

/** 기본 재는 법: 마지막 프렛을 누르고 폴피스 윗면에서 줄 아랫면까지 */
export const pickupMethod = '줄을 마지막 프렛에서 누른 채, 폴피스 윗면에서 줄 아랫면까지 재요. 따로 적힌 브랜드는 그 방법을 따라요.';

const fender = { title: 'What are factory setup specs — Fender', url: 'https://support.fender.com/hc/en-us/articles/42507226762651-What-are-factory-setup-specs' };
const fenderBass = { title: 'Fender Bass Owner’s Manual', url: 'https://archive.org/download/manualsonline-id-f8a8e51e-b02a-4fd8-8817-e302a81fe817/f8a8e51e-b02a-4fd8-8817-e302a81fe817.pdf' };
const esp = { title: 'ESP Owner’s Manual', url: 'https://dk1xgl0d43mu1.cloudfront.net/user_files/esp/site_assets/000/000/436/original.pdf' };
const gretsch = { title: 'Gretsch Setup Specs', url: 'https://www.fmicassets.com/Damroot/Original/10003/Gretsch%20Setup%20Specs%20pdf.pdf' };
const emg = { title: 'EMG 설치 안내서', url: 'https://im.static-thomann.de/pics/atg/atgdata/document/installation/235647_datasheet.pdf' };

export const pickupSpecs: PickupBrand[] = [
  {
    brand: '펜더 (Fender)',
    instrument: 'electric-guitar',
    rows: [
      { label: '텍사스 스페셜', low: '3.2mm (8/64")', high: '2.4mm (6/64")' },
      { label: '빈티지 스타일 싱글', low: '2.4mm (6/64")', high: '2.0mm (5/64")' },
      { label: '아메리칸·멕시코 스탠더드 싱글', low: '2.0mm (5/64")', high: '1.6mm (4/64")' },
      { label: '험버커', low: '1.6mm (4/64")', high: '1.6mm (4/64")' },
      { label: '노이즈리스', low: '3.2mm (8/64")', high: '2.4mm (6/64")' },
    ],
    note: '펜더는 이 값을 “최소값이자 길잡이”라고 해요. 레이스 센서는 숫자 없이 “줄이 떨 공간만 남기고 원하는 만큼 가깝게”라고 안내해요.',
    sources: [fender],
  },
  {
    brand: '깁슨 (Gibson)',
    instrument: 'electric-guitar',
    rows: [
      { label: '넥 험버커', low: '2.4mm (3/32")', high: '2.4mm (3/32")' },
      { label: '브릿지 험버커', low: '1.6mm (1/16")', high: '1.6mm (1/16")' },
    ],
    note: '깁슨 예전 안내 글의 값이에요. 깁슨 멤피스 공장 검수자가 포럼에 22프렛 기준 브릿지 2.4mm (3/32")·넥 3.2mm (4/32")라고 쓴 글도 있어서 자료가 서로 달라요. 에피폰도 보통 이 값을 따라요.',
    sources: [
      { title: 'Measuring pickup height — Gibson 포럼', url: 'https://forum.gibson.com/topic/14515-measuring-pickup-height/' },
      { title: 'Humbucker pickup height — Premier Guitar', url: 'https://www.premierguitar.com/diy/mod-garage/humbucker-pickup-height' },
    ],
  },
  {
    brand: '잭슨·샤벨 (Jackson·Charvel)',
    instrument: 'electric-guitar',
    rows: [
      { label: '험버커', low: '1.6mm (4/64")', high: '1.6mm (4/64")' },
      { label: '싱글', low: '2.0mm (5/64")', high: '1.6mm (4/64")' },
      { label: '노이즈리스 싱글', low: '3.2mm (8/64")', high: '2.4mm (6/64")' },
    ],
    sources: [{ title: 'Jackson Owner’s Manual', url: 'https://assets.ctfassets.net/4jcppgetbqrc/2ij831nbwkKOQqyEssKGu/078cf8200da122322833d13dc22e1910/Jackson-Owners-Manual.pdf' }],
  },
  {
    brand: 'ESP·LTD',
    instrument: 'electric-guitar',
    rows: [{ label: '브릿지 픽업 (최대)', low: '2.5mm', high: '1.5mm' }],
    note: '픽업 윗면에서 줄 아랫면까지 재요. 이보다 더 멀지 않게 맞추고, 액티브 픽업은 더 가까워도 돼요. 넥 픽업은 두 픽업 음량이 비슷해지게 맞춰요.',
    sources: [esp],
  },
  {
    brand: 'PRS',
    instrument: 'electric-guitar',
    rows: [{ label: '험버커', low: '약 2.4mm (3/32")', high: '약 2.0mm (5/64")' }],
    note: '픽업 가운데에서 커버나 보빈 윗면까지 재요. PRS는 “취향에 맞게”라고 덧붙여요.',
    sources: [{ title: 'Pickup height specifications — PRS', url: 'https://support.prsguitars.com/hc/en-us/articles/4408310400667-Pickup-Height-Specifications-and-Adjustment' }],
  },
  {
    brand: '그레치 (Gretsch)',
    instrument: 'electric-guitar',
    rows: [{ label: '높이 조절되는 픽업', low: '2.4mm (3/32")', high: '1.6mm (2/32")' }],
    note: '필터트론과 다이나소닉 픽업은 바디에 바로 고정돼서 높이 조절이 안 돼요.',
    sources: [gretsch],
  },
  {
    brand: '야마하 (Yamaha)',
    instrument: 'electric-guitar',
    rows: [{ label: '사용 설명서', low: '약 2~3mm', high: '약 2~3mm' }, { label: '홈페이지 안내', low: '2~2.5mm', high: '약 1.5mm' }],
    note: '설명서와 홈페이지 값이 조금 달라요.',
    sources: [
      { title: 'Yamaha 일렉기타 사용 설명서', url: 'https://data.yamaha.com/files/download/other_assets/2/335682/EG_QC67530_body_en_web.pdf' },
      { title: 'Maintenance — Yamaha', url: 'https://www.yamaha.com/en/musical_instrument_guide/electric_guitar/maintenance/maintenance002.html' },
    ],
  },
  {
    brand: '아이바니즈 (Ibanez)',
    instrument: 'electric-guitar',
    rows: [{ label: '사용 설명서', low: '2~3mm', high: '2~3mm' }],
    note: '픽업별 숫자 대신 범위만 알려 주고, 넥과 브릿지 음량이 거의 같아지게 맞추라고 해요.',
    sources: [{ title: 'Ibanez 사용 설명서 (사본)', url: 'https://www.manualslib.com/manual/522328/Ibanez-Guitar.html?page=30' }],
  },
  {
    brand: '세이무어 던컨 (교체용 픽업)',
    instrument: 'electric-guitar',
    rows: [{ label: '험버커', low: '2.4mm (3/32")', high: '2.4mm (3/32")' }],
    note: '맞춘 뒤 귀로 들으며 반 바퀴씩 바꿔 보라고 해요.',
    sources: [{ title: 'Recommended pickup height — Seymour Duncan', url: 'https://seymourduncan.zendesk.com/hc/en-us/articles/35863782111895-What-is-the-recommended-pickup-height-for-Seymour-Duncan-humbucker-pickups' }],
  },
  {
    brand: '디마지오 (교체용 픽업)',
    instrument: 'electric-guitar',
    rows: [
      { label: '브릿지 험버커 (최소)', low: '2.0mm (5/64")', high: '1.5mm (1/16")' },
      { label: '싱글 넥·미들', low: '3.2mm (1/8")', high: '2.4mm (3/32")' },
      { label: '싱글 브릿지', low: '2.4mm (3/32")', high: '1.6mm (1/16")' },
    ],
    note: '험버커 넥 픽업은 숫자 없이 브릿지와 음량이 맞게 귀로 맞춰요.',
    sources: [{ title: 'FAQ — DiMarzio', url: 'https://www.dimarzio.com/faq' }],
  },
  {
    brand: 'EMG (액티브 픽업)',
    instrument: 'electric-guitar',
    rows: [{ label: '숫자 없음', low: '최대한 가깝게', high: '최대한 가깝게' }],
    note: '자력이 약해서 가까이 붙여도 줄 울림을 방해하지 않는다고 해요.',
    sources: [emg],
  },
  {
    brand: '베어 너클 (교체용 픽업)',
    instrument: 'electric-guitar',
    rows: [{ label: '숫자 없음', low: '방법만 안내', high: '방법만 안내' }],
    note: '맨 끝 프렛을 누르고 브릿지 픽업을 가깝게 올렸다가, 잡음 섞인 배음이 사라질 때까지 조금씩 내려요. 다른 픽업은 귀로 음량을 맞춰요.',
    sources: [{ title: 'Pickup height adjustment — Bare Knuckle', url: 'https://www.bareknucklepickups.co.uk/news/article/tech-tips-pickup-height-adjustment' }],
  },
  {
    brand: '펜더 (Fender) 베이스',
    instrument: 'bass',
    rows: [
      { label: '빈티지 스타일 P·J', low: '3.2mm (8/64")', high: '2.4mm (6/64")' },
      { label: '스탠더드·아메리칸 스탠더드 P·J', low: '2.8mm (7/64")', high: '2.0mm (5/64")' },
      { label: '노이즈리스 J', low: '3.2mm (8/64")', high: '2.4mm (6/64")' },
      { label: '스페셜 디자인 험버커', low: '2.8mm (7/64")', high: '2.0mm (5/64")' },
    ],
    note: '베이스 설명서 값이에요. 펜더 고객지원 페이지에는 아메리칸·멕시코 스탠더드가 2.4mm (6/64")·2.0mm (5/64")로 나와서 자료가 서로 달라요.',
    sources: [fenderBass, { title: 'How do I set up my bass — Fender', url: 'https://support.fender.com/hc/en-gb/articles/42584762257819-How-do-I-set-up-my-bass-guitar-properly' }],
  },
  {
    brand: '뮤직맨 스팅레이 (Music Man)',
    instrument: 'bass',
    rows: [
      { label: '픽업 1개', low: '4.8mm (6/32")', high: '-' },
      { label: '픽업 2개: 브릿지 / 넥', low: '4.8mm / 6.4mm', high: '-' },
      { label: '픽업 3개: 가운데', low: '5.6mm (7/32")', high: '-' },
    ],
    note: '픽업 커버에서 G줄 아랫면까지 재고, 픽업의 굵은 줄 쪽은 픽가드와 나란하게 둬요.',
    sources: [{ title: 'FAQ — Music Man', url: 'https://www.music-man.com/faq' }],
  },
  {
    brand: 'ESP·LTD 베이스',
    instrument: 'bass',
    rows: [{ label: '최대', low: '3.5mm', high: '2.5mm' }],
    note: '픽업 윗면에서 줄 아랫면까지 재요.',
    sources: [esp],
  },
  {
    brand: '그레치 (Gretsch) 베이스',
    instrument: 'bass',
    rows: [{ label: '픽업', low: '3.2mm (4/32")', high: '2.4mm (3/32")' }],
    sources: [gretsch],
  },
  {
    brand: 'EMG 베이스 (액티브 픽업)',
    instrument: 'bass',
    rows: [{ label: '숫자 없음', low: '최대한 가깝게', high: '최대한 가깝게' }],
    note: '세트에 따라 “나에게 맞는 거리를 찾아 보라”고만 안내하기도 해요.',
    sources: [emg],
  },
];
