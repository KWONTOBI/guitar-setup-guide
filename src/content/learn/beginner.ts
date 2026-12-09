import type { Article } from '@/types/learn';

const W = (title: string, url: string) => ({ title, url });
const DA = 'https://www.daddario.com/products/';

export const strings: Article = {
  id: 'strings',
  icon: '🧵',
  title: '줄 고르기: 굵기·종류·교체 시기',
  summary: '줄 굵기는 손에 닿는 느낌과 소리는 물론, 넥 휨·줄 높이 같은 셋업 전체를 바꿔요. 포장에 적힌 숫자가 무엇을 뜻하는지, 어떤 줄을 고르고 언제 바꾸면 되는지 정리했어요.',
  sections: [
    {
      heading: '‘10-46’은 무슨 뜻일까',
      paragraphs: [
        '가장 가는 1번 줄과 가장 굵은 6번 줄의 지름을 1/1000인치 단위로 적은 거예요. 10-46이면 1번 줄이 0.010인치(0.25mm), 6번 줄이 0.046인치(1.17mm)예요.',
        '숫자가 클수록 굵고, 굵을수록 같은 음으로 맞췄을 때 줄이 더 팽팽해요. 이렇게 줄이 당겨진 힘을 장력이라고 해요. 장력이 크면 줄을 누르고 벤딩(줄을 밀어 올려 음을 높이는 연주법)하는 데 힘이 더 들고, 줄이 넥을 앞으로 당기는 힘도 커져요.',
      ],
    },
    {
      heading: '굵기별 장력 비교 (기타, 스탠다드 튜닝)',
      paragraphs: ['다다리오 XL 니켈 제품의 공식 장력표를 kg으로 바꾼 값이에요. 6줄 장력을 모두 더한 값이라, 세트끼리 비교하는 용도로 보세요.'],
      items: [
        { term: '8-38 · 약 31.8kg', desc: '아주 가볍게 눌려요. 벤딩이 쉽지만, 세게 치면 줄이 크게 흔들려 음이 불안해지기 쉬워요.' },
        { term: '9-42 · 약 38.3kg', desc: '손가락이 덜 아파서 처음 시작하기 편해요.' },
        { term: '9-46 · 약 42.2kg', desc: '위 세 줄은 9-42처럼 가볍고, 아래 세 줄은 10-46처럼 단단해요.' },
        { term: '10-46 · 약 46.5kg', desc: '많이 쓰는 표준 굵기예요. 소리와 연주감의 균형이 좋아요.' },
        { term: '10-52 · 약 54.2kg', desc: '아래 세 줄만 굵어서, 드롭 D처럼 6번 줄을 내려도 줄이 덜 흐물거려요.' },
        { term: '11-49 · 약 53.1kg', desc: '손힘이 좀 필요하지만 소리가 굵고 단단해요.' },
        { term: '12-54 · 약 66.4kg', desc: '꽤 뻑뻑해서 손힘이 많이 필요해요.' },
      ],
      tip: '굵기를 바꾸면 기타가 받는 힘이 달라져요. 9-42에서 10-46으로만 바꿔도 장력이 8kg쯤 늘어나요. 그래서 굵기를 바꾼 뒤에는 아래 ‘굵기를 바꾼 뒤 다시 볼 것’을 꼭 확인하세요.',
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
        '가장 흔한 기본 튜닝은 E 스탠다드(6번 줄부터 E·A·D·G·B·E)예요. 튜닝을 이보다 내리면 장력이 줄어 줄이 흐물거리고, 세게 치면 음이 흔들리거나 줄이 프렛에 닿아 떨려요(버징). 그래서 낮게 내릴수록 굵은 줄을 써서 장력을 되찾아요.',
        '예를 들어 12-60을 C 스탠다드로 맞추면 장력 합이 약 45.7kg으로, 10-46을 E 스탠다드로 맞춘 느낌(약 46.5kg)과 비슷해요.',
      ],
      bullets: [
        '드롭 D(6번 줄만 온음 하나 내려 D로): 10-52처럼 아래 줄이 굵은 세트',
        'D 스탠다드(모든 줄을 온음 하나 내림)·드롭 C(D 스탠다드에서 6번 줄만 온음 하나 더 내림): 11-56 정도',
        'C 스탠다드(모든 줄을 온음 두 개 내림): 12-60 정도',
      ],
    },
    {
      heading: '굵기를 바꾼 뒤 다시 볼 것',
      paragraphs: ['장력이 바뀌면 기타 여러 곳이 함께 움직여요. 아래 순서대로 보면 했던 조정을 다시 하는 일이 줄어요.'],
      bullets: [
        '트레몰로 스프링: 바디에서 띄워 둔 트레몰로는 굵은 줄을 끼우면 장력이 커져 브릿지가 넥 쪽으로 당겨져 앞으로 기울고, 가는 줄이면 뒤로 내려앉아요. 바디 뒤 스프링 장력을 먼저 다시 맞추세요(‘트레몰로 스프링 조정’ 가이드).',
        '넥 휨: 굵은 줄로 바꾸면 넥이 앞으로 더 휘어 줄이 높아지고, 가는 줄로 바꾸면 덜 휘어 버징이 생기기 쉬워요. 넥은 천천히 자리를 잡으니, 줄을 걸고 튜닝한 뒤 한 시간 이상 지나 다시 재세요.',
        '줄 높이: 넥 휨을 맞춘 다음 브릿지 새들로 다시 맞춰요.',
        '너트(헤드 쪽에서 줄을 받치는 작은 막대) 홈: 굵은 줄은 홈에 끼어 튜닝할 때 “핑” 하고 걸렸다 풀리고, 가는 줄은 넓은 홈 안에서 흔들려 개방현(아무 데도 누르지 않은 줄)이 떨릴 수 있어요. 이럴 땐 너트 홈을 손봐야 해요.',
        '인토네이션(높은 프렛에서도 음이 맞도록 새들 위치를 맞추는 것): 굵기가 바뀌면 줄마다 알맞은 새들 위치도 달라져요. 넥 휨과 줄 높이를 다 맞춘 뒤에 새들을 앞뒤로 옮겨 다시 맞춰요.',
      ],
      tip: '처음 줄을 직접 바꾼다면 원래 쓰던 굵기 그대로 바꾸는 게 가장 쉬워요. 굵기를 바꾸면 위 항목을 모두 다시 봐야 해서, 셋업을 한 번 더 하는 셈이에요.',
    },
    {
      heading: '베이스 줄',
      items: [
        { term: '40-95 · 약 63.7kg', desc: '가벼운 세트예요. 손가락이 덜 아파요.' },
        { term: '45-100 · 약 75.2kg', desc: '다다리오에서 가장 많이 팔리는 베이스 굵기예요.' },
        { term: '45-105 · 약 79.1kg', desc: '아래 두 줄이 조금 더 굵어 저음이 단단해요.' },
        { term: '45-130 (5현) · 약 89.7kg', desc: '낮은 B줄이 하나 더 있는 5현 베이스용이에요.' },
      ],
      paragraphs: [
        '베이스 줄은 굵기뿐 아니라, 내 베이스의 스케일에 맞는 “길이”를 골라야 해요. 롱 스케일 864mm (34인치), 미디엄 813mm (32인치), 숏 스케일 762mm (30인치)용이 따로 나와요. 같은 45-100이라도 숏 스케일용은 장력 합이 약 58.5kg으로, 롱 스케일용(약 75.2kg)보다 훨씬 낮아요.',
        '베이스 줄 끝에는 색실(실크)이 감겨 있어요. 이 색실 감긴 부분이 줄감개 기둥에 감겨야 해요. 너무 짧은 줄을 끼워 실제로 떨리는 부분(색실 없는 굵은 부분)이 기둥에 반 바퀴 넘게 감기면 끊어지기 쉬워요. 제조사마다 길이가 조금씩 다르니, 브릿지에서 줄감개 기둥까지 재서 맞는 길이를 고르세요.',
      ],
    },
    {
      heading: '줄 종류',
      paragraphs: ['기타 줄 6개 중 굵은 쪽 줄은 가운데 심선 둘레에 가는 선을 촘촘히 감은 “감은 줄(와운드)”이고, 가는 쪽 줄은 감은 선 없이 매끈한 “민 줄(플레인)”이에요. 아래 종류는 주로 감은 줄의 겉모양과 재료에 따른 차이예요.'],
      items: [
        { term: '라운드 와운드', desc: '가장 흔한 줄이에요. 감은 선의 단면이 둥글어 표면이 오돌토돌해요. 밝고 고음이 또렷해요. 엄지로 줄을 때리는 베이스 슬랩 주법에도 이 줄을 써요.' },
        { term: '플랫 와운드', desc: '감은 선이 납작해 표면이 매끈해요. 따뜻하고 부드러운 소리가 나고, 손가락이 미끄러질 때 나는 마찰음이 적으며 오래가요. 서스테인(소리가 이어지는 길이)은 조금 짧아요.' },
        { term: '하프 라운드', desc: '라운드 와운드 표면을 갈아 다듬은 줄이에요. 둘의 중간 느낌이에요.' },
        { term: '니켈 vs 스테인리스', desc: '니켈은 따뜻하고 매끄러워요. 스테인리스는 더 밝고 손에 거칠게 느껴지며, 대부분의 기타에 쓰는 니켈 실버 프렛을 조금 더 빨리 닳게 해요. 색으로도 구분돼요(스테인리스가 더 어두운 회색이에요).' },
        { term: '코팅 줄', desc: '줄 표면에 얇은 막을 입혀 녹과 때가 덜 껴요. 비싸지만 오래가요.' },
      ],
    },
    {
      heading: '언제 바꿔야 할까',
      bullets: [
        '소리가 먹먹하고 금방 사라져요 (고음의 반짝임이 빠짐)',
        '튜닝이 잘 안 맞거나 금방 틀어져요',
        '줄에 녹이 슬거나 색이 변했고, 만지면 거칠어요',
        '브릿지 근처에서 감은 선이 풀리거나, 프렛 자리에 꺾인 자국이 있어요',
        '높은 프렛에서 인토네이션(음이 맞는 정도)이 안 맞기 시작해요',
      ],
      paragraphs: [
        '기간은 사람마다 달라요. 줄 회사와 기타 회사들은 자주 치는 사람을 기준으로 기타 줄은 2~3달을 많이 말하고, 공연을 자주 하는 사람은 몇 주 만에도 바꿔요. 날짜보다 아래 신호를 보고 판단하는 게 가장 정확해요.',
        '‘내 기타 노트’에 줄 교체 주기를 정해 두면 다음 교체일을 알려 드려요. 줄 바꾸는 방법은 ‘줄 교체하기’ 가이드에 있어요.',
      ],
      tip: '치기 전에 손을 씻고, 친 뒤에 마른 천으로 줄을 닦기만 해도 줄 수명이 몇 주씩 늘어날 수 있어요. 땀과 손때가 감은 선 사이에 끼어 녹이 스는 걸 늦춰 주기 때문이에요.',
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
  summary: '중고 기타는 겉모습보다 넥과 프렛, 전기 부품 상태가 값을 좌우해요. 직거래 현장에서 10분 안에 확인할 수 있도록 순서대로 정리했어요. 걱정되는 부분이 있으면 서두르지 말고 사진을 찍어 두었다가 수리점에 물어보세요.',
  sections: [
    {
      heading: '가져갈 것',
      bullets: [
        '케이블과 작은 앰프(또는 헤드폰 앰프): 전기 부품은 소리를 내 봐야 확인할 수 있어요.',
        '튜너: 이 앱의 튜너를 쓰면 돼요. 튜닝이 맞아야 줄 높이와 버징(줄이 떨리다 프렛에 닿아 “지르르” 하는 소리)을 제대로 볼 수 있어요.',
        '카포와 피크: 카포는 넥 휨을 볼 때 1프렛에 끼워요.',
        '곧은 자: 프렛 위에 세워 대 보면 넥이 휘었거나 혼자 솟은 프렛이 있는지 보기 쉬워요.',
        '작은 거울과 손전등: 헤드 뒤, 넥 이음새, 부품이 든 공간 안쪽처럼 잘 안 보이는 곳을 비춰 봐요.',
        '이 앱의 ‘브랜드별 출고 세팅 스펙’ 화면: 그 브랜드의 기준 줄 높이·넥 휨과 비교해 봐요.',
      ],
    },
    {
      heading: '1. 넥',
      items: [
        { term: '헤드 쪽에서 넥을 따라 보기', desc: '헤드 끝을 눈높이에 대고, 한쪽 눈을 감은 채 바디 쪽으로 지판 옆선을 따라 봐요. 살짝 오목한 건 정상이에요. 크게 휘었거나, 한쪽만 비틀렸거나, 롤러코스터처럼 오르내리면 큰 수리가 필요해요.' },
        { term: '넥 휨 재 보기', desc: '튜닝한 뒤 1프렛에 카포를 끼우고, 6번 줄을 마지막 프렛에서 누른 채 7~9프렛 위에서 줄과 프렛 사이 틈을 봐요. 명함 한 장이 살짝 끼일 정도면 정상 범위에 가까워요. 틈이 전혀 없거나 아주 크면, 트러스로드로 맞출 수 있는지 아래처럼 확인해요.' },
        { term: '트러스로드가 도는지', desc: '트러스로드는 넥 속에 든 쇠막대로, 넥이 휜 정도를 조절해요. 판매자 허락을 받고, 렌치를 너트 끝까지 넣은 뒤 푸는 방향으로 아주 살짝(1/16바퀴 정도) 돌렸다가 원래 자리로 되돌려 봐요. 부드럽게 움직이면 일단 살아 있는 거예요. 1/4바퀴쯤 돌려 보면 확실히 알 수 있다는 자료도 있지만, 남의 기타이니 조금씩, 많아도 1/4바퀴 안에서만 확인하세요. 뻑뻑해서 안 돌면 무리하지 마세요. 되돌릴 때(조이는 방향) 아주 뻑뻑하다면 더 조일 여유가 거의 없다는 뜻이에요.' },
        { term: '프렛이 솟았는지', desc: '모든 줄을 프렛마다 눌러 쳐 보면서, 특정 자리에서만 소리가 끊기거나 “지르르” 떨리는지 들어요. 곧은 자를 프렛 위에 세워 대 보면 다른 프렛보다 높은 프렛이 보이기도 해요. 프렛이 군데군데 솟아 있으면 프렛 시팅(프렛을 다시 눌러 앉히기)과 레벨링이 필요할 수 있어요. 레벨링은 프렛 윗면을 고르게 갈아 높이를 맞추는 수리점 작업이에요.' },
        { term: '넥 이음새', desc: '넥과 바디가 만나는 부분에 금이나 틈, 도장 갈라짐이 없는지 봐요. 볼트온 넥이라면 넥을 살짝 비틀어 봤을 때 흔들리지 않아야 해요.' },
        { term: '헤드 뒤', desc: '헤드와 넥 사이(너트 바로 뒤쪽)에 주름이나 볼록한 줄이 있으면 부러졌다 붙인 자국일 수 있어요. 잘 고쳤어도 값이 크게 떨어지는 부분이에요. 깁슨 계열은 헤드가 약하기로 알려져 있으니 특히 꼼꼼히 보세요.' },
      ],
    },
    {
      heading: '2. 프렛과 줄 높이',
      items: [
        { term: '프렛 홈', desc: '1~7프렛 윗면을 손톱으로 쓸어, 줄 모양으로 파인 홈이 있는지 봐요. 군데군데 오목하게 파인 곳이 깊으면 연주감과 소리에 영향을 줄 수 있어서, 드레싱과 크라우닝이 필요할 수 있어요. 드레싱은 프렛을 고르게 갈고 다듬는 작업, 크라우닝은 갈아서 납작해진 프렛 윗면을 다시 둥글게 깎는 작업이에요. 홈이 아주 깊으면 프렛을 새로 박는 리프렛이 필요할 수도 있어요.' },
        { term: '프렛 끝', desc: '넥 옆면을 손으로 쓸어 프렛 끝이 튀어나와 긁히는지 봐요. 건조해서 지판 나무가 줄어들면 생기는 경우가 많아요. 적정 습도(45~55%)에서 며칠 지나면 줄어들기도 하고, 그래도 남으면 끝을 다듬으면 돼요(‘튀어나온 프렛 끝 정리’ 가이드).' },
        { term: '줄 높이와 버징', desc: '모든 줄을 1프렛부터 끝까지 하나씩 눌러 쳐 보며, 떨리는 곳이나 소리가 죽는 곳이 없는지 들어요. 줄 높이를 재서 ‘브랜드별 출고 세팅 스펙’과 비교해 봐요. 새들을 끝까지 내렸는데도 줄이 높으면 넥 각도에 문제가 있을 수 있어요. 볼트온은 넥 심(넥 아래에 끼우는 얇은 받침)으로 비교적 싸게 고칠 수 있지만, 접착 넥은 아주 비싼 수리가 돼요.' },
      ],
    },
    {
      heading: '3. 전기 부품',
      bullets: [
        '앰프에 꽂고 볼륨·톤 노브를 끝에서 끝까지 천천히 돌려 “지직” 소리가 나거나 소리가 툭 끊기는 곳이 없는지 들어요. 지직거림은 접점 청소로 나아지는 경우가 많지만, 끊기면 포트(노브 아래에 달린 부품) 교체가 필요할 수 있어요.',
        '픽업 셀렉터를 모든 위치로 바꿔 보며 위치마다 소리가 나는지 확인해요. 두 픽업을 같이 켰을 때 소리가 유난히 얇고 앵앵거리면 위상이 뒤집혀 있을 수 있어요. 한 픽업의 연결 방향이 반대로 되어 두 신호가 서로 일부를 지우는 상태예요.',
        '잭에 꽂힌 케이블을 살살 흔들어 봐요. 소리가 끊기거나 지직거리면 잭을 손봐야 해요.',
        '뒷판이 쉽게 열리면 안을 봐요. 전선이 뒤엉켜 있거나 납땜한 부분이 불량하면 잡음이 생기거나 소리가 나오지 않을 수 있어요. 좋은 납땜은 은색으로 반짝이고 매끈한데, 회색으로 탁하고 동그란 방울처럼 얹혀 있으면 불량일 가능성이 커요.',
      ],
    },
    {
      heading: '4. 하드웨어',
      bullets: [
        '줄감개가 헛돌지 않고 부드럽게 도는지',
        '나사 머리가 뭉개졌거나 빠진 나사, 녹슨 곳이 없는지',
        '튠오매틱 브릿지(레스폴 계열의 브릿지) 가운데가 내려앉아 3·4번 줄이 더 낮은지. 이렇게 휘었으면 브릿지를 바꿔야 해요',
        '더블락킹 트레몰로(플로이드 로즈 등)는 브릿지가 기대어 움직이는 칼날 모양 받침이 닳지 않았는지. 닳으면 레버를 쓴 뒤 튜닝이 잘 안 돌아와요',
      ],
    },
    {
      heading: '5. 진품과 이력',
      bullets: [
        '헤드 뒤 시리얼 번호를 제조사 사이트에서 조회해, 모델과 연도가 맞는지 봐요. 다른 모델로 나오거나 아예 안 나오면 의심해 보세요.',
        '로고 모양, 트러스로드 커버 나사 개수, 헤드 모양처럼 가품에서 자주 다른 부분을 정품 사진과 비교해요.',
        '다시 도장한 기타, 헤드를 수리한 기타는 상태가 좋아도 시세가 크게 낮아요. 판매자에게 수리·개조 이력을 물어보세요.',
      ],
      tip: '마음에 드는 기타라도 기본 셋업 비용 정도는 예산에 넣어 두세요. 대부분의 중고 기타는 줄 높이, 넥 휨, 인토네이션(높은 프렛에서도 음이 맞는 정도)을 한 번 맞춰야 제소리가 나요.',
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
  summary: '처음 직접 손볼 때 많이들 하는 실수와 피하는 방법이에요. 대부분은 “조금씩, 천천히, 하나 바꾸고 확인하기”만 지켜도 막을 수 있어요.',
  sections: [
    {
      heading: '넥과 트러스로드',
      items: [
        { term: '트러스로드를 한 번에 많이 돌리기', desc: '트러스로드(넥 속에 든 쇠막대)는 ‘넥 휨 재기와 트러스로드 조정’ 가이드처럼 한 번에 1/16바퀴(22.5°)씩만 돌리세요. 아무리 많아도 한 번에 1/4바퀴를 넘기면 안 돼요. 넥은 조금만 돌려도 꽤 움직여요. 크게 돌리면 넥이 지나치게 휘거나, 트러스로드 너트나 로드가 부러질 수 있어요.' },
        { term: '돌리자마자 다시 재기', desc: '넥은 빠르면 몇 초 안에 자리를 잡지만, 천천히 더 움직이기도 해요. 한 시간 이상 지난 뒤에 다시 재 보는 것을 권해요. 줄을 새로 걸었을 때도 마찬가지예요. 여유가 있으면 하루 뒤에 한 번 더 재 보면 더 확실해요.' },
        { term: '조이는 방향 헷갈리기', desc: '대부분 렌치를 넣는 쪽에서 볼 때 시계 방향이 조이기(앞으로 휜 넥을 펴기), 반시계 방향이 풀기예요. 제조사마다 예외가 있으니 매뉴얼을 확인하고, 돌린 방향과 양을 메모해 두세요.' },
        { term: '뻑뻑한데 힘으로 돌리기', desc: '돌리다 갑자기 뻑뻑해지면 바로 멈추세요. 렌치가 너트 끝까지 들어갔는지, 크기(mm·인치)가 맞는지 확인하고, 그래도 안 되면 수리점에 맡기세요. 억지로 돌려 로드가 부러지면 지판을 떼어 내는 큰 수리가 될 수 있어요.' },
        { term: '줄 높이를 트러스로드로 맞추기', desc: '트러스로드는 넥 휨을 맞추는 장치예요. 줄 높이는 넥 휨을 맞춘 다음 브릿지 새들로 맞춰요(‘줄 높이(액션) 맞추기’ 가이드).' },
      ],
    },
    {
      heading: '줄 교체',
      items: [
        { term: '줄감개에 너무 적게 또는 너무 많이 감기', desc: '너무 적게 감으면 줄이 미끄러지고, 많이 감아 줄이 겹치면 튜닝이 불안해요. 감은 줄(굵은 줄)은 2~3바퀴, 민 줄(가는 줄)은 3~5바퀴를 겹치지 않게 기둥 아래쪽으로 차곡차곡 감는 게 좋아요. 아래로 감으면 줄이 너트 홈에 단단히 눌려 앉아요.' },
        { term: '브릿지를 생각하지 않고 줄을 한꺼번에 다 빼기', desc: '나무 브릿지가 앞판에 올려져만 있는 할로우 바디 기타는 줄의 힘으로 브릿지가 제자리에 눌려 있어요. 다 빼면 브릿지 위치가 움직여 인토네이션(높은 프렛에서도 음이 맞는 정도)이 틀어지니 한 줄씩 바꾸세요. 튠오매틱 브릿지도 줄 힘으로만 붙어 있어 다 빼면 빠질 수 있고, 트레몰로는 줄과 스프링의 균형이 무너져 다시 맞추는 데 시간이 걸려요. 꼭 다 빼야 한다면 브릿지 위치와 방향을 사진으로 찍어 두세요.' },
        { term: '새 줄을 늘려 주지 않기', desc: '새 줄은 처음에 늘어나면서 튜닝이 자꾸 내려가요. 튜닝한 뒤 줄 가운데를 손가락으로 살짝 들어 올려 늘려 주고 다시 튜닝하기를, 음이 더 내려가지 않을 때까지 반복하세요.' },
        { term: '베이스 줄을 짧게 자르기', desc: '줄 끝의 색실 감긴 부분이 줄감개 기둥에 감겨야 해요. 실제로 떨리는 굵은 부분이 기둥에 반 바퀴 넘게 감기면 끊어지기 쉬워요. 자르기 전에 기둥 위치를 확인하세요.' },
      ],
    },
    {
      heading: '나사와 부품',
      items: [
        { term: '나사를 너무 자주 풀고 조이기', desc: '나무에 박힌 나사는 풀었다 조일 때마다 구멍이 조금씩 넓어져요. 스트랩 버튼처럼 힘이 적게 걸리는 곳은 이쑤시개와 목공풀로 구멍을 메우면 되지만, 이건 임시방편이에요. 넥 조인트 볼트처럼 큰 힘을 받는 곳은 구멍에 둥근 나무 막대(다월)를 박고 다시 뚫어야 오래가요. 이 작업은 수리점에 맡기는 게 좋아요(‘넥 조인트 볼트 구멍 · 큰 구멍 보수’ 가이드).' },
        { term: '맞지 않는 드라이버 쓰기', desc: '크기가 안 맞는 드라이버는 나사 머리를 뭉개요. 십자(+) 나사도 1번·2번처럼 크기가 여러 가지라 꼭 맞는 걸 쓰고, 꾹 누르면서 돌리세요. 미끄러지면 도장면에 흠이 생겨요.' },
        { term: '너트 홈을 너무 깊게 파기', desc: '너트(헤드 쪽에서 줄을 받치는 작은 막대)의 홈은 깎기는 쉬워도 다시 높이기는 어려워요. 너무 깊으면 개방현을 칠 때 줄이 1프렛에 닿아 “지잉” 하고 떨리고, 홈을 메워 다시 파거나 너트를 새로 만들어야 해요. 조금 깎고 재기를 반복하고, 자신 없으면 수리점에 맡기세요.' },
        { term: '픽업을 줄에 너무 가깝게 올리기', desc: '소리가 커질 것 같지만, 자석이 줄을 끌어당겨 음이 틀리게 들리고 서스테인(소리가 이어지는 길이)이 줄어요. 높은 프렛에서 음이 흔들리기도 해요. 맨 끝 프렛을 누른 채 폴피스(픽업 위 동그란 금속) 윗면에서 줄 아랫면까지 재서, 약 2.4mm에서 시작해 귀로 맞추세요. 브랜드별 출고 높이는 ‘픽업 높이 맞추기’ 가이드에 있어요.' },
      ],
    },
    {
      heading: '청소와 관리',
      items: [
        { term: '메이플 지판에 레몬 오일 바르기', desc: '레몬 오일은 로즈우드·에보니처럼 도장하지 않은 어두운 색 지판용이에요. 도장된 밝은 메이플 지판에는 오일이 필요 없고, 마른 천이나 살짝 적신 천, 기타 전용 폴리시로 닦으면 돼요. 밝은 노란색에 광택이 있으면 대개 도장된 메이플 지판이에요.' },
        { term: '오일을 너무 자주, 많이 바르기', desc: '도장 안 된 지판도 1년에 한두 번이면 충분해요. 천에 조금 묻혀 얇게 바르고, 몇 분 뒤 남은 오일은 마른 천으로 깨끗이 닦아 내세요. 많이 바르면 끈적하게 남아 먼지가 붙어요.' },
        { term: 'WD-40 같은 일반 윤활제 쓰기', desc: '끈적한 막이 남아 먼지를 모아요. 포트·스위치는 접점 부활제(전자 부품 접점을 닦는 스프레이), 지판은 지판 전용 제품을 쓰세요.' },
      ],
    },
    {
      heading: '납땜',
      items: [
        { term: '사진 없이 선부터 떼기', desc: '어느 선이 어디에 붙어 있었는지 모르면 되돌리기 어려워요. 손대기 전에 배선을 여러 각도에서 사진으로 찍어 두세요.' },
        { term: '바디를 가리지 않고 납땜하기', desc: '뜨거운 납 한 방울만 떨어져도 도장에 바로 구멍이 날 수 있어요. 두꺼운 종이나 천, 마스킹 테이프로 주변을 덮고 작업하세요.' },
        { term: '포트를 너무 오래 달구기', desc: '열을 오래 대면 포트 안의 저항 트랙이 상할 수 있어요. 한 번에 3~4초를 넘기지 말고 빠르게 붙이고 떼세요. 인두는 25~60W를 많이 쓰고 30W 정도면 충분하다는 의견도 있지만, ‘납땜 기초 · 초보가 할 수 있는 범위’ 가이드는 온도 조절형 40~60W를 권해요. 출력이 넉넉해야 포트 뒤판처럼 넓은 금속도 빨리 데워 열을 짧게 줄 수 있기 때문이에요.' },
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
        '바깥이 27°C 정도인 날에도 닫힌 차 안은 30분 만에 43~46°C까지 올라가요. 햇빛 아래 닫힌 차는 70°C를 넘기도 하고, 창문을 조금 열어 두어도 온도는 거의 내려가지 않아요.',
        '이런 열에서는 접착제가 물러져 줄 힘에 브릿지가 들리거나, 도장이 상하고, 나무가 마르면서 프렛 끝이 튀어나올 수 있어요.',
      ],
      bullets: [
        '기타는 차에 두고 내리지 마세요. 잠깐이라도 들고 내리는 게 안전해요.',
        '어쩔 수 없다면 그늘에 세우고, 케이스를 덮어 햇빛을 가리세요.',
        '트렁크도 뜨거워져요. 실내보다 안전하지 않아요.',
      ],
    },
    {
      heading: '겨울: 케이스는 바로 열지 마세요',
      paragraphs: [
        '차갑게 식은 기타가 갑자기 따뜻한 공기를 만나면 도장에 실금(거미줄처럼 가는 금)이 갈 수 있어요. 니트로 도장(니트로셀룰로스 래커로 얇게 칠한 도장)이 특히 약해요. 실내에 들어오면 케이스를 닫은 채로 몇 시간 두세요.',
        '얼마나 기다릴지는 의견이 갈려요. 깁슨은 4~5시간 뒤 케이스를 만져 보고 아직 차가우면 더 기다리라고 해요. 반면 케이스는 안에 든 기타보다 훨씬 빨리 데워지니 만져 보는 걸로는 알 수 없다며 6~24시간을 권하는 곳도 있어요. 여유가 있다면 오래 기다릴수록 안전해요.',
        '깁슨은 반대로 따뜻한 기타를 차가운 에어컨 바람 속으로 옮길 때도 같은 일이 생길 수 있다고 해요.',
      ],
    },
    {
      heading: '비행기',
      items: [
        { term: '기내 반입', desc: '아시아나는 가로·세로·높이를 더한 값이 115cm 이하인 악기를 기내에 들고 탈 수 있어요. 기타처럼 그보다 크면 좌석을 따로 사야 하고(높이 155cm까지), 짐으로 부치려면(위탁) 여행용 하드 케이스가 필요해요. 항공사마다 규정이 다르고 바뀌기도 하니 예약 전에 꼭 확인하세요.' },
        { term: '미국 노선', desc: '미국 교통부 규정상 기타는 탑승할 때 머리 위 짐칸이나 좌석 아래에 자리가 있으면 기내에 둘 수 있어요. 자리는 먼저 탄 순서대로라, 일찍 탑승하는 게 유리해요.' },
        { term: '줄을 풀어야 할까', desc: '의견이 갈려요. 테일러는 기내와 화물칸 모두 기압이 유지되니 풀 필요가 없고, 오래 느슨하게 두면 오히려 넥이 뒤로 휠 수 있다고 해요. 반대로 기압 변화로 헤드가 부러지는 일이 있으니 풀라는 의견도 있어요. 어느 쪽이든 하드 케이스를 쓰는 것이 훨씬 중요해요.' },
        { term: '공구', desc: '트러스로드 렌치나 줄 커터는 보안 검색에서 걸릴 수 있어요. 부치는 짐(위탁 수하물)에 넣으세요.' },
      ],
      caution: '위탁할 때는 반드시 여행용 하드 케이스를 쓰세요. 비행기에서 생기는 손상은 대부분 짐을 옮기는 과정에서 생겨요. 소프트 케이스는 기내에 들고 탈 때만 쓰세요.',
    },
    {
      heading: '평소 보관',
      bullets: [
        '방 습도는 45~55%가 가장 좋고, 40~60% 안이면 안전한 편이에요. ‘습도 관리’ 화면에서 알림을 켜 둘 수 있어요.',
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
