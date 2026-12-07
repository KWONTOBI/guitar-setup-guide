import type { Article } from '@/types/learn';

const W = (title: string, url: string) => ({ title, url });
const DA = 'https://www.daddario.com/products/';

export const strings: Article = {
  id: 'strings',
  icon: '🧵',
  title: '줄 고르기: 굵기·종류·교체 시기',
  summary: '줄 굵기는 손에 닿는 느낌과 소리, 그리고 셋업 전체를 바꿔요. 숫자가 무엇을 뜻하는지, 언제 바꾸면 되는지 정리했어요.',
  sections: [
    {
      heading: '"10-46"은 무슨 뜻일까',
      paragraphs: [
        '가장 가는 1번 줄과 가장 굵은 6번 줄의 지름을 1/1000인치 단위로 적은 거예요. 10-46이면 1번 줄이 0.010인치(0.25mm), 6번 줄이 0.046인치(1.17mm)예요. 숫자가 클수록 굵고, 굵을수록 같은 음으로 맞췄을 때 줄이 더 팽팽해요(장력이 커요).',
      ],
    },
    {
      heading: '굵기별 장력 비교 (기타, 스탠더드 튜닝)',
      paragraphs: ['다다리오 XL 니켈 제품의 공식 장력표를 kg으로 바꾼 값이에요. 6줄 장력을 모두 더한 값이라 서로 비교하는 용도로 보세요.'],
      items: [
        { term: '8-38 · 약 31.8kg', desc: '아주 가볍게 눌려요. 벤딩이 쉽지만 세게 치면 음이 흔들리기 쉬워요.' },
        { term: '9-42 · 약 38.3kg', desc: '손가락이 덜 아파서 처음 시작하기 편해요.' },
        { term: '9-46 · 약 42.2kg', desc: '위 세 줄은 9-42처럼 가볍고, 아래 세 줄은 10-46처럼 단단해요.' },
        { term: '10-46 · 약 46.5kg', desc: '많이 쓰는 표준 굵기. 소리와 연주감의 균형이 좋아요.' },
        { term: '10-52 · 약 54.2kg', desc: '아래 줄만 굵어서 드롭 D처럼 6번 줄을 내릴 때 줄이 덜 흐물거려요.' },
        { term: '11-49 · 약 53.1kg', desc: '손힘이 좀 필요하지만 소리가 굵고 단단해요.' },
        { term: '12-54 · 약 66.4kg', desc: '꽤 뻑뻑해서 손힘이 많이 필요해요.' },
      ],
      tip: '굵기를 바꾸면 기타가 받는 힘이 달라져요. 9-42에서 10-46으로만 바꿔도 장력이 8kg쯤 늘어나요.',
    },
    {
      heading: '스케일이 짧으면 같은 줄도 덜 팽팽해요',
      paragraphs: [
        '장력은 줄이 떨리는 길이(스케일)의 제곱에 비례해요. 같은 10-46을 648mm (25.5인치) 스케일(스트랫·텔레)에서 628.6mm (24.75인치) 스케일(레스폴·SG)로 옮기면 장력이 약 6% 줄어, 약 46.5kg이 약 43.8kg쯤 돼요. 그래서 레스폴에 끼운 10-46이 스트랫에 끼운 10-46보다 부드럽게 느껴져요.',
      ],
    },
    {
      heading: '낮은 튜닝에는 한 단계 굵게',
      paragraphs: [
        '튜닝을 내리면 장력이 줄어 줄이 흐물거리고, 세게 치면 음이 떨어지거나 프렛에 닿아 떨려요. 그래서 낮게 내릴수록 굵은 줄을 써요. 예를 들어 12-60을 C 스탠더드(전체를 두 음 내림)로 맞추면 장력 합이 약 45.7kg으로, 10-46을 E 스탠더드로 맞춘 느낌(약 46.5kg)과 비슷해요.',
      ],
      bullets: ['드롭 D: 10-52처럼 아래 줄이 굵은 세트', 'D 스탠더드·드롭 C: 11-56 정도', 'C 스탠더드: 12-60 정도'],
    },
    {
      heading: '굵기를 바꾼 뒤 다시 볼 것',
      bullets: [
        '넥 휨: 장력이 바뀌면 넥이 휘는 정도도 바뀌어요. 줄을 건 뒤 몇 시간 지나 다시 재세요.',
        '너트 홈: 굵은 줄은 홈에 끼어 "핑" 소리가 나고, 가는 줄은 홈 안에서 흔들릴 수 있어요.',
        '인토네이션: 굵기가 바뀌면 새들 위치도 다시 맞춰야 해요.',
        '트레몰로 스프링: 띄워 둔 브릿지는 굵은 줄이면 앞으로 들리고, 가는 줄이면 뒤로 내려앉아요. 스프링 장력을 다시 맞추세요.',
        '줄 높이: 위 항목을 맞추고 마지막에 확인해요.',
      ],
    },
    {
      heading: '베이스 줄',
      items: [
        { term: '40-95 · 약 63.7kg', desc: '가벼운 세트. 손가락이 덜 아파요.' },
        { term: '45-100 · 약 75.2kg', desc: '다다리오에서 가장 많이 팔리는 베이스 굵기.' },
        { term: '45-105 · 약 79.1kg', desc: '아래 두 줄이 조금 더 굵어 저음이 단단해요.' },
        { term: '45-130 (5현) · 약 89.7kg', desc: '낮은 B줄이 하나 더 있는 5현용.' },
      ],
      paragraphs: [
        '베이스 줄은 스케일 길이에 맞는 "길이"를 골라야 해요. 롱 스케일 864mm (34인치), 미디엄 약 810mm (32인치), 쇼트 약 762mm (30인치)용이 따로 있어요. 같은 45-100이라도 쇼트 스케일용은 장력 합이 약 58.5kg으로 롱 스케일보다 훨씬 낮아요.',
        '줄 끝의 색실(실크) 감긴 부분이 줄감개 기둥에 감겨야 해요. 너무 짧은 줄을 끼워 떨리는 부분이 기둥에 반 바퀴 넘게 감기면 끊어지기 쉬워요. 제조사마다 길이가 조금씩 다르니, 브릿지에서 줄감개 기둥까지 재서 맞는 길이를 고르세요.',
      ],
    },
    {
      heading: '줄 종류',
      items: [
        { term: '라운드 와운드', desc: '가장 흔한 줄. 감은 선이 둥글어 표면이 오돌토돌해요. 밝고 고음이 또렷해요. 베이스 슬랩에도 이걸 써요.' },
        { term: '플랫 와운드', desc: '감은 선이 납작해 표면이 매끈해요. 따뜻하고 부드러운 소리, 손가락 마찰음이 적고 오래가요. 서스테인은 조금 짧아요.' },
        { term: '하프 라운드', desc: '라운드를 갈아서 표면을 다듬은 줄. 둘의 중간 느낌이에요.' },
        { term: '니켈 vs 스테인리스', desc: '니켈은 따뜻하고 매끄러워요. 스테인리스는 더 밝고 거칠며, 일반 니켈 실버 프렛을 조금 더 빨리 닳게 해요. 색으로도 구분돼요(스테인리스가 더 어두운 회색).' },
        { term: '코팅 줄', desc: '줄 표면에 얇은 막을 입혀 녹과 때가 덜 껴요. 비싸지만 오래가요.' },
      ],
    },
    {
      heading: '언제 바꿔야 할까',
      bullets: [
        '소리가 먹먹하고 금방 사라져요 (고음이 빠짐)',
        '튜닝이 잘 안 맞거나 금방 틀어져요',
        '줄에 녹이 슬거나 색이 변했고, 만지면 거칠어요',
        '브릿지 근처에서 감긴 선이 풀리거나, 프렛 자리에 꺾인 자국이 있어요',
        '높은 프렛에서 인토네이션이 안 맞기 시작해요',
      ],
      paragraphs: [
        '기간은 사람마다 달라요. 줄 회사와 기타 회사들은 자주 치는 사람 기준으로 기타 2~3달을 많이 말하고, 공연을 자주 하면 몇 주 만에도 바꿔요. 날짜보다 위 신호를 보고 판단하는 게 가장 정확해요. "내 기타 노트"에 줄 교체 주기를 정해 두면 다음 교체일을 알려 드려요.',
      ],
      tip: '치기 전에 손을 씻고, 친 뒤에 마른 천으로 줄을 닦기만 해도 줄 수명이 몇 주씩 늘어나요.',
    },
  ],
  sources: [
    W('EXL110 10-46 Tension Chart — D\'Addario', DA + 'exl110-xl-nickel-wound-electric-guitar-strings-regular-light-10-46'),
    W('EXL120 9-42 Tension Chart — D\'Addario', DA + 'exl120-xl-nickel-wound-electric-guitar-strings-super-light-09-42'),
    W('EXL148 12-60 Tension Chart — D\'Addario', DA + 'exl148-xl-nickel-wound-electric-guitar-strings-extra-heavy-12-60'),
    W('EXL170 45-100 Tension Chart — D\'Addario', DA + 'exl170-xl-nickel-wound-bass-guitar-strings-light-45-100-long-scale'),
    W('All About String Tension — D\'Addario', 'https://www.daddario.com/the-lesson-room/guitar/acoustic-guitar/care/all-about-string-tension'),
    W('Electric Guitar Drop Tuning Guide — D\'Addario', 'https://www.daddario.com/blogs/guitar/electric-guitar-drop-tuning-guide'),
    W('Drop Tuning Guitar Strings — Stringjoy', 'https://stringjoy.com/drop-tuning-guitar-strings-what-gauges-are-best'),
    W('Changing to Different String Gauges — Strandberg', 'https://support.strandbergguitars.com/article/41-things-to-consider-when-changing-to-different-string-gauges'),
    W('How to Set Up Your Tremolo — MusicRadar', 'https://musicradar.com/how-to/set-up-your-tremolo'),
    W('Scale Length Guide — Rotosound', 'https://rotosound.com/scale-length-guide/'),
    W('Flatwound vs Roundwound Bass Strings — Guitar World', 'https://www.guitarworld.com/features/flatwound-vs-roundwound-bass-strings'),
    W('Stainless Steel Bass Strings — Stringjoy', 'https://stringjoy.com/stainless-steel-bass-strings/'),
    W('When to Change Guitar Strings — D\'Addario', 'https://www.daddario.com/blogs/guitar/when-to-change-guitar-strings'),
    W('How Often Should You Change Guitar Strings — Taylor', 'https://blog.taylorguitars.com/how-often-should-you-change-guitar-strings'),
    W('When Should You Change Your Guitar Strings — Guitar World', 'https://www.guitarworld.com/gear/guitar-strings/when-should-you-change-your-guitar-strings'),
  ],
};

export const used: Article = {
  id: 'used-guitar',
  icon: '🔍',
  title: '중고 기타 살 때 체크리스트',
  summary: '중고 기타는 겉모습보다 넥과 프렛, 전기 부품 상태가 값을 좌우해요. 직거래 현장에서 10분 안에 확인할 순서대로 정리했어요.',
  sections: [
    {
      heading: '가져갈 것',
      bullets: ['케이블과 작은 앰프(또는 헤드폰 앰프)', '튜너(휴대폰 앱도 돼요)', '작은 거울', '곧은 자', '카포', '이 앱의 ‘브랜드별 출고 세팅 스펙’ 화면'],
    },
    {
      heading: '1. 넥',
      items: [
        { term: '헤드 쪽에서 넥을 따라 보기', desc: '한쪽 눈을 감고 헤드 끝에서 바디 쪽으로 지판 옆선을 봐요. 살짝 오목한 건 정상이지만, 크게 휘었거나, 비틀렸거나, 물결처럼 오르내리면 큰 수리가 필요해요.' },
        { term: '트러스로드가 도는지', desc: '판매자 허락을 받고 1/4바퀴 이내로만 살짝 돌려 봐요. 움직이면 일단 살아 있는 거예요. 뻑뻑해서 안 돌면 무리하지 마세요.' },
        { term: '프렛이 솟았는지', desc: '프렛이 군데군데 솟아 있으면 프렛 시팅(프렛을 다시 눌러 앉히기)과 레벨링이 필요할 수 있어요.' },
        { term: '넥 이음새', desc: '넥과 바디가 만나는 부분에 금이나 틈, 도장 갈라짐이 없는지 봐요.' },
        { term: '헤드 뒤', desc: '헤드와 넥 사이에 주름이나 볼록한 줄이 있으면 부러졌다 붙인 자국일 수 있어요. 잘 고쳤어도 값이 크게 떨어지는 부분이에요.' },
      ],
    },
    {
      heading: '2. 프렛과 줄 높이',
      items: [
        { term: '프렛 홈', desc: '1~7프렛 위에 줄 모양으로 파인 홈이 있는지 손톱으로 쓸어 봐요. 군데군데 오목하게 파인 곳이 깊으면 연주감과 소리에 영향을 줄 수 있어서, 드레싱과 크라우닝이 필요할 수 있어요.' },
        { term: '프렛 끝', desc: '넥 옆면을 손으로 쓸어 프렛 끝이 튀어나와 긁히는지 봐요. 건조해서 생기는 경우가 많고 다듬으면 돼요.' },
        { term: '줄 높이와 버징', desc: '모든 줄을 1프렛부터 끝까지 눌러 쳐 봐요. 새들을 끝까지 내렸는데도 줄이 높으면 넥 각도에 문제가 있을 수 있어요.' },
      ],
    },
    {
      heading: '3. 전기 부품',
      bullets: [
        '앰프에 꽂고 볼륨·톤 노브를 끝까지 돌려 "지직" 소리가 나는지 들어요.',
        '픽업 셀렉터를 모든 위치로 바꿔 봐요. 두 픽업을 같이 켰을 때 소리가 유난히 얇고 앵앵거리면 위상이 뒤집혀 있을 수 있어요.',
        '잭에 꽂힌 케이블을 살살 흔들어 봐요. 끊기거나 지직거리면 잭을 손봐야 해요.',
        '뒷판이 쉽게 열리면 안을 봐요. 전선이 뒤엉켜 있거나 납땜한 부분이 불량하면 잡음이 생기거나 소리가 나오지 않을 수 있어요.',
      ],
    },
    {
      heading: '4. 하드웨어',
      bullets: [
        '줄감개가 헛돌지 않고 부드럽게 도는지',
        '나사 머리가 뭉개졌거나 빠진 나사, 녹이 없는지',
        '튠오매틱 브릿지 가운데가 내려앉아 3·4번 줄이 더 낮은지(브릿지 교체 필요)',
        '더블락킹 트레몰로(플로이드 로즈 등)는 칼날처럼 생긴 받침이 닳지 않았는지. 닳으면 튜닝이 잘 안 돌아와요',
      ],
    },
    {
      heading: '5. 진품과 이력',
      bullets: [
        '헤드 뒤 시리얼 번호를 제조사 사이트에서 조회해 모델과 연도가 맞는지 봐요.',
        '로고 모양, 트러스로드 커버 나사 개수, 헤드 모양처럼 가품에서 자주 다른 부분을 정품 사진과 비교해요.',
        '다시 도장한 기타, 헤드를 수리한 기타는 상태가 좋아도 시세가 크게 낮아요. 판매자에게 수리·개조 이력을 물어보세요.',
      ],
      tip: '마음에 드는 기타라도 기본 셋업 비용 정도는 예산에 넣어 두세요. 대부분의 중고 기타는 줄 높이, 넥 휨, 인토네이션을 한 번 맞춰야 제소리가 나요.',
      caution: '트러스로드가 한계까지 조여져 있거나, 넥이 크게 휘었거나 비틀렸거나, 넥 이음새에 금이 있으면 싸더라도 다시 생각해 보세요. 고치는 비용이 기타 값을 넘을 수 있어요.',
    },
  ],
  sources: [
    W('Buying a Used Electric Guitar — Premier Guitar', 'https://www.premierguitar.com/diy/guitar-shop-101/buying-a-used-electric-guitar'),
    W('How to Shop for a Used Guitar — Acoustic Guitar', 'https://acousticguitar.com/how-to-shop-for-a-used-guitar/'),
    W('Things to Know When Buying a Second-hand Guitar — Guitar.com', 'https://guitar.com/features/gear/things-to-know-when-buying-a-second-hand-guitar/'),
    W('Making Your First Gibson Purchase — Gibson', 'https://www.gibson.com/blogs/gibson-gazette/making-your-first-gibson-brands-guitar-purchase-a-great-one'),
    W('Serial Number Search — Gibson', 'https://www.gibson.com/pages/serial-number-search'),
    W('How to Spot a Fake Gibson — Guitar.com', 'https://guitar.com/features/gear/how-to-spot-a-fake-gibson-guitar/'),
    W('How to Spot Fake Gibson Les Pauls — Guitar World', 'https://www.guitarworld.com/gear/electric-guitars/how-to-spot-fake-gibson-les-pauls'),
    W('Fret Sprout — Strandberg', 'https://strandbergguitars.com/en-CZ/magazine/fret-sprout-what-it-is-and-how-to-avoid'),
  ],
};

export const mistakes: Article = {
  id: 'mistakes',
  icon: '🙈',
  title: '처음 셋업할 때 자주 하는 실수',
  summary: '처음 직접 손볼 때 많이들 하는 실수와 피하는 방법이에요. 대부분은 "조금씩, 천천히"만 지켜도 막을 수 있어요.',
  sections: [
    {
      heading: '넥과 트러스로드',
      items: [
        { term: '트러스로드를 한 번에 많이 돌림', desc: '한 번에 1/4바퀴를 넘기지 마세요. 이 앱은 1/16바퀴씩을 권해요. 많이 돌리면 너트나 로드가 부러질 수 있어요.' },
        { term: '돌리자마자 다시 재기', desc: '넥은 빠르면 몇 초 안에 자리를 잡지만, 천천히 더 움직이기도 해요. 한 시간 이상 지난 뒤에 다시 재 보는 것을 권해요. 줄을 새로 걸었을 때도 마찬가지예요.' },
        { term: '뻑뻑한데 힘으로 돌리기', desc: '갑자기 뻑뻑해지면 바로 멈추세요. 렌치가 끝까지 들어갔는지, 크기가 맞는지 확인하고, 그래도 안 되면 수리점에 맡기세요.' },
      ],
    },
    {
      heading: '줄 교체',
      items: [
        { term: '줄감개에 너무 적게 또는 너무 많이 감기', desc: '너무 적으면 줄이 미끄러지고, 겹쳐 감기면 튜닝이 불안해요. 2~3바퀴를 겹치지 않게 아래로 감는 게 좋아요.' },
        { term: '띄워 둔 브릿지에서 줄을 한꺼번에 다 빼기', desc: '나무 브릿지가 올려져만 있는 할로우 바디 기타는 줄 힘으로 브릿지가 고정돼 있어요. 한 줄씩 바꾸세요. 다 빼면 브릿지 위치가 움직여 인토네이션이 틀어져요.' },
        { term: '베이스 줄을 짧게 자르기', desc: '색실 부분이 줄감개 기둥에 감겨야 해요. 떨리는 부분이 기둥에 반 바퀴 넘게 감기면 끊어지기 쉬워요.' },
      ],
    },
    {
      heading: '나사와 부품',
      items: [
        { term: '나사를 너무 자주 풀고 조이기', desc: '나무에 박힌 나사는 풀었다 조일 때마다 구멍이 조금씩 넓어져요. 헐거워진 구멍은 이쑤시개와 목공풀로 임시로 막을 수 있지만, 확실한 수리는 나무 막대를 박는 거예요.' },
        { term: '맞지 않는 드라이버 쓰기', desc: '크기가 안 맞는 드라이버는 나사 머리를 뭉개요. 십자(+) 나사도 크기가 여러 가지라 꼭 맞는 걸 쓰세요.' },
        { term: '너트 홈을 너무 깊게 파기', desc: '홈은 깎기는 쉬워도 다시 높이기는 어려워요. 너무 깊으면 개방현이 "지잉" 떨리고, 메우거나 너트를 새로 만들어야 해요. 조금 깎고 재고를 반복하세요.' },
        { term: '픽업을 줄에 너무 가깝게 올리기', desc: '소리가 커질 것 같지만 자석이 줄을 끌어당겨 음이 틀리게 들리고 서스테인이 줄어요. 맨 끝 프렛을 누르고 약 2.4mm에서 시작해 귀로 맞추세요.' },
      ],
    },
    {
      heading: '청소와 관리',
      items: [
        { term: '메이플 지판에 레몬 오일 바르기', desc: '레몬 오일은 로즈우드·에보니처럼 도장 안 된 어두운 지판용이에요. 도장된 밝은 메이플 지판은 마른 천과 기타 전용 폴리시면 돼요.' },
        { term: '오일을 너무 자주 바르기', desc: '도장 안 된 지판도 1년에 한두 번이면 충분해요.' },
        { term: 'WD-40 같은 일반 윤활제 쓰기', desc: '끈적한 막이 남아 먼지를 모아요. 포트·스위치는 접점 부활제, 지판은 지판 전용 제품을 쓰세요.' },
      ],
    },
    {
      heading: '납땜',
      items: [
        { term: '바디를 가리지 않고 납땜하기', desc: '뜨거운 납 한 방울이 떨어지면 도장에 바로 구멍이 나요. 두꺼운 종이나 천으로 주변을 덮으세요.' },
        { term: '포트를 너무 오래 달구기', desc: '열이 오래 가면 포트 안 저항 트랙이 상할 수 있어요. 빠르게 붙이고 떼세요. 인두는 25~60W, 보통 30W 정도면 돼요.' },
      ],
    },
  ],
  sources: [
    W('How to Adjust a Truss Rod — Guitar Center', 'https://www.guitarcenter.com/riffs/gear-tips/guitars/how-to-adjust-a-truss-rod-in-your-guitar'),
    W('How Your Truss Rod Works — Guitar.com', 'https://guitar.com/features/gear/this-is-how-your-guitars-truss-rod-actually-works-and-heres-what-youre-doing-wrong-with-it/'),
    W('Guitar Neck Relief — Premier Guitar', 'https://www.premierguitar.com/diy/guitar-shop-101/guitar-neck-relief'),
    W('How Many Windings Around Your Tuning Post — Strings Direct', 'https://www.stringsdirect.co.uk/blog/how-many-winding-around-you-tuning-post/'),
    W('Bridge Adjustment — Gretsch', 'https://gretschguitars.com/support/bridge-adjustment'),
    W('Scale Length Guide — Rotosound', 'https://rotosound.com/scale-length-guide/'),
    W('Got a Loose Screw? — Premier Guitar', 'https://www.premierguitar.com/gear/guitar-shop-101-got-a-loose-screw'),
    W('Adjusting the Nut Slots — Musicians Institute', 'https://nashville.mi.edu/adjusting-the-nut-slots'),
    W('Adjusting Pickup Height — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/adjusting-pickup-height'),
    W('Lemon Oil — D\'Addario', DA + 'guitar-lemon-oil'),
    W('Fretboard Oil — Taylor', 'https://blog.taylorguitars.com/fretboard-oil'),
    W('How to Solder — Seymour Duncan', 'https://www.seymourduncan.com/blog/the-players-room/how-to-solder'),
    W('Soldering 101 — Premier Guitar', 'https://www.premierguitar.com/gear/soldering-101-a-step-by-step-guide'),
  ],
};

export const travel: Article = {
  id: 'travel',
  icon: '🧳',
  title: '기타 들고 다니기: 차·비행기·겨울',
  summary: '기타가 가장 많이 다치는 건 연주할 때가 아니라 옮길 때예요. 차 안의 열, 겨울철 온도 차, 비행기 탈 때 알아 둘 것을 정리했어요.',
  sections: [
    {
      heading: '여름 차 안',
      paragraphs: [
        '바깥이 27°C 정도인 날에도 닫힌 차 안은 30분 만에 43~46°C까지 올라가요. 햇빛 아래 닫힌 차는 70°C를 넘기도 해요. 이런 열에서는 접착제가 물러져 브릿지가 들리거나, 도장이 상하고, 나무가 마르며 프렛 끝이 튀어나올 수 있어요.',
      ],
      bullets: ['기타는 차에 두고 내리지 마세요. 잠깐이라도 들고 내리는 게 안전해요.', '어쩔 수 없다면 그늘에 세우고 케이스를 덮어 햇빛을 가리세요.', '트렁크도 뜨거워져요. 실내보다 안전하지 않아요.'],
    },
    {
      heading: '겨울: 케이스는 바로 열지 마세요',
      paragraphs: [
        '차갑게 식은 기타가 갑자기 따뜻한 공기를 만나면 도장, 특히 니트로 도장에 실금이 갈 수 있어요. 실내에 들어오면 케이스를 닫은 채로 몇 시간 두세요.',
        '얼마나 기다릴지는 의견이 갈려요. 깁슨은 4~5시간 뒤 케이스를 만져 보고 아직 차가우면 더 기다리라고 하고, 다른 쪽에서는 케이스가 안보다 훨씬 빨리 데워지니 만져 보는 걸로는 알 수 없다며 6~24시간을 권해요. 여유가 있다면 오래 기다릴수록 안전해요.',
      ],
    },
    {
      heading: '비행기',
      items: [
        { term: '기내 반입', desc: '아시아나는 세 변 합이 115cm 이하인 악기를 기내에 들고 탈 수 있어요. 기타처럼 그보다 크면 좌석을 따로 사야 하고(높이 155cm까지), 위탁하려면 여행용 하드 케이스가 필요해요. 항공사마다 규정이 다르고 바뀌기도 하니 예약 전에 꼭 확인하세요.' },
        { term: '미국 노선', desc: '미국 교통부 규정상 기타는 탑승할 때 선반에 자리가 있으면 기내에 둘 수 있어요. 자리는 먼저 탄 순서대로예요. 일찍 탑승하는 게 유리해요.' },
        { term: '줄을 풀어야 할까', desc: '의견이 갈려요. 테일러는 기내와 화물칸 모두 기압이 유지되니 풀 필요가 없고, 오래 느슨하게 두면 오히려 넥이 뒤로 휠 수 있다고 해요. 반대로 기압 변화로 헤드가 부러지는 일이 있으니 풀라는 의견도 있어요. 어느 쪽이든 하드 케이스를 쓰는 것이 훨씬 중요해요.' },
        { term: '공구', desc: '트러스로드 렌치나 줄 커터는 보안 검색에서 걸릴 수 있어요. 위탁 수하물에 넣으세요.' },
      ],
      caution: '위탁할 때는 반드시 여행용 하드 케이스를 쓰세요. 비행기에서 생기는 손상은 대부분 짐을 옮기는 과정에서 생겨요. 소프트 케이스는 기내에 들고 탈 때만 쓰세요.',
    },
    {
      heading: '평소 보관',
      bullets: [
        '방 습도 45~55%가 가장 좋아요. "습도 관리" 화면에서 알림을 켜 둘 수 있어요.',
        '난방기, 에어컨 바람, 창가 햇빛이 바로 닿는 곳은 피하세요.',
        '오래 안 칠 때는 케이스에 넣어 두면 줄과 기타가 모두 오래가요.',
      ],
    },
  ],
  sources: [
    W('Hot Cars — National Weather Service', 'https://www.weather.gov/lzk/hotcar.htm'),
    W('Must-Know Seasonal Care — Premier Guitar', 'https://www.premierguitar.com/gear/reviews/play-it-smart-must-know-seasonal-care-for-acoustics'),
    W('Hot Cars Kill Guitars — Fretboard Journal', 'https://www.fretboardjournal.com/columns/hot-cars-kill-guitars/'),
    W('Guitar Care Tips for Summer — Taylor', 'https://blog.taylorguitars.com/guitar-care-tips-for-summer'),
    W('Guitar Storage and Seasonal Maintenance — Gibson', 'https://www.gibson.com/blogs/gibson-gazette/guitar-storage-and-seasonal-maintenance-considerations'),
    W('Instrument Climate Control — Guitar Center', 'https://www.guitarcenter.com/faq/instrument-climate-control'),
    W('Special Baggage (Musical Instruments) — Asiana Airlines', 'https://flyasiana.com/C/KR/EN/contents/special-baggage'),
    W('Carriage of Musical Instruments, Final Rule — US DOT (Federal Register)', 'https://www.govinfo.gov/content/pkg/FR-2015-01-05/html/2014-30836.htm'),
    W('5 Tips for Traveling with Your Taylor — Taylor', 'https://blog.taylorguitars.com/5-tips-traveling-taylor'),
    W('Flying with Guitars — Premier Guitar', 'https://www.premierguitar.com/flying-with-guitars'),
    W('Flying with Your Guitar: Dos, Don\'ts and Myths — Guitar World', 'https://www.guitarworld.com/gear/acoustic-guitars/flying-with-your-guitar-dos-donts-myths'),
  ],
};
