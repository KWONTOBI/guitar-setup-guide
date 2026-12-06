// 기초 지식 글 목록
import type { Article } from '@/types/learn';

const W = (title: string, url: string) => ({ title, url });

const shapes: Article = {
  id: 'body-shapes',
  icon: '🎸',
  title: '기타 형태와 특징',
  summary: '바디 모양은 멋만이 아니라 넥을 붙이는 방식, 픽업 구성, 스케일까지 함께 정해 줍니다. 내 악기가 어느 계열인지 알면 셋업 기준과 부품 고르기가 쉬워져요.',
  sections: [
    {
      heading: '넥을 붙이는 세 가지 방식',
      items: [
        { term: '볼트온 (나사 고정)', desc: '넥을 바디에 나사로 고정. 펜더 계열이 대표적이에요. 넥 교체와 넥 심(shim) 작업이 쉽습니다.' },
        { term: '셋 넥 (접착)', desc: '넥을 바디에 접착제로 붙임. 깁슨 계열이 대표적이에요. 넥 각도를 바꾸려면 수리점 작업이 필요합니다.' },
        { term: '넥 스루 (관통)', desc: '넥 나무가 바디 끝까지 이어지고 양쪽에 날개 나무를 붙임. 하이 프렛 쪽 힐이 매끈합니다. 서스테인이 더 길다는 말이 있지만 과학적으로 확인된 건 아니에요.' },
      ],
    },
    {
      heading: '일렉기타 대표 형태',
      items: [
        { term: '스트랫 타입', desc: '양쪽이 파인 더블컷 바디에 몸에 닿는 부분을 깎아 낸 형태. 볼트온 넥, 싱글코일 3개, 트레몰로 브릿지, 5단 셀렉터가 기본이에요. 스케일 648mm.' },
        { term: '텔레 타입', desc: '한쪽만 파인 납작한 바디. 볼트온 넥, 싱글코일 2개, 3단 셀렉터. 고정 브릿지에 새들 하나가 줄 두 개를 받치는 3새들 구조가 전통이에요. 스케일 648mm.' },
        { term: '싱글컷 (레스폴 타입)', desc: '두꺼운 마호가니 바디에 볼록한 메이플 탑, 접착 넥. 험버커 2개(초기에는 P-90)에 픽업마다 볼륨·톤이 따로 있고 3단 토글을 써요. 스케일 628mm. 무거운 편입니다.' },
        { term: 'SG 타입', desc: '얇은 마호가니 바디에 뿔처럼 뾰족한 더블컷. 접착 넥이고 하이 프렛까지 손이 잘 닿아요. 가벼운 대신 헤드가 아래로 처지기 쉬워요. 스케일 628mm.' },
        { term: '세미 할로우 (335 타입)', desc: '가운데는 단단한 나무 블록, 양옆은 비어 있고 f홀이 있어요. 솔리드보다 따뜻한 소리를 내면서도 하울링이 적게 만든 구조입니다.' },
        { term: '할로우 바디 (아치탑)', desc: '속이 빈 통에 볼록한 앞판·뒷판, 움직이는 브릿지와 따로 달린 테일피스. 재즈에서 많이 쓰고, 큰 볼륨에서는 하울링이 생기기 쉬워요. 브릿지가 고정되어 있지 않아 줄을 한 번에 다 빼면 위치가 틀어집니다.' },
        { term: '오프셋 (재즈마스터·재규어 타입)', desc: '허리 라인이 비대칭으로 틀어진 바디. 넓적한 싱글코일과 떠 있는 트레몰로가 특징이에요. 재즈마스터는 648mm, 재규어는 610mm 짧은 스케일.' },
        { term: '슈퍼스트랫', desc: '스트랫 모양을 바탕으로 컷어웨이를 더 깊게 파고 24프렛, 험버커, 플로이드로즈 같은 락킹 트레몰로를 단 형태. 1980년대 메탈 기타에서 시작됐어요. 보통 648mm.' },
      ],
    },
    {
      heading: '베이스 대표 형태',
      items: [
        { term: 'P 베이스 타입', desc: '두 조각으로 나뉜 픽업(스플릿 코일) 하나. 굵고 단단한 소리. 넥이 비교적 두툼해요. 스케일 864mm.' },
        { term: 'J 베이스 타입', desc: '싱글코일 2개, 허리가 틀어진 바디, 너트 쪽 넥 폭이 P 베이스보다 좁아요. 두 픽업을 모두 끝까지 올리면 잡음이 줄어듭니다. 스케일 864mm.' },
        { term: 'MM 타입', desc: '큰 험버커 하나에 9V 배터리로 움직이는 액티브 회로. 단단하고 펀치 있는 소리. 배터리가 다 되면 소리가 나지 않아요.' },
      ],
      tip: '셋업할 때는 "내 악기가 볼트온인지 접착 넥인지"를 먼저 확인하세요. 넥 심, 넥 나사 조이기처럼 볼트온에서만 할 수 있는 작업이 있어요.',
    },
  ],
  sources: [
    W('Neck-through — Wikipedia', 'https://en.wikipedia.org/wiki/Neck-through'),
    W('Superstrat — Wikipedia', 'https://en.wikipedia.org/wiki/Superstrat'),
    W('Archtop guitar — Wikipedia', 'https://en.wikipedia.org/wiki/Archtop_guitar'),
    W('Gibson ES-335 — Wikipedia', 'https://en.wikipedia.org/wiki/Gibson_ES-335'),
    W('Fender Jazz Bass — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Jazz_Bass'),
    W('Music Man StingRay — Wikipedia', 'https://en.wikipedia.org/wiki/Music_Man_StingRay'),
  ],
};

const scale: Article = {
  id: 'scale-length',
  icon: '📏',
  title: '스케일 이야기',
  summary: '스케일은 줄이 실제로 진동하는 길이예요. 같은 줄을 같은 음으로 맞춰도 스케일이 길면 더 팽팽하고, 짧으면 더 부드럽게 느껴집니다.',
  sections: [
    {
      heading: '스케일이란',
      image: 'scale-length',
      paragraphs: [
        '너트에서 새들까지의 길이가 스케일이에요. 12프렛은 정확히 그 절반 지점이라, 너트에서 12프렛까지 재서 2를 곱하면 내 악기의 스케일을 알 수 있어요.',
        '새들까지 직접 재면 안 됩니다. 인토네이션 때문에 새들이 줄마다 조금씩 뒤로 물러나 있어서 실제 거리가 스케일보다 약간 길어요.',
      ],
    },
    {
      heading: '자주 보는 길이',
      items: [
        { term: '648mm', desc: '스트랫·텔레·재즈마스터, 대부분의 슈퍼스트랫. 제품 설명에는 흔히 25.5인치로 적혀 있어요.' },
        { term: '635mm', desc: 'PRS 등 일부 브랜드. 25인치 표기.' },
        { term: '628mm', desc: '레스폴·SG·335 같은 깁슨 계열. 24.75인치 표기. 실제로는 이보다 살짝 짧게 재지는 경우도 있어요.' },
        { term: '610mm', desc: '재규어·머스탱 같은 숏 스케일 기타. 24인치 표기.' },
        { term: '864mm', desc: '대부분의 4현 베이스(롱 스케일). 34인치 표기.' },
        { term: '889mm', desc: '5현·6현 베이스에 많은 길이. 35인치 표기. 낮은 B줄을 덜 흐물거리게 하려고 길게 만들어요.' },
        { term: '813mm / 762mm', desc: '미디엄(32인치) / 숏 스케일(30인치) 베이스. 손이 작거나 가벼운 악기를 원할 때.' },
      ],
    },
    {
      heading: '길이에 따라 달라지는 것',
      bullets: [
        '줄 장력: 같은 굵기, 같은 음이라도 스케일이 길수록 팽팽해요. 같은 10-46 줄이 648mm 기타에서 628mm 기타보다 뻣뻣하게 느껴집니다.',
        '연주감: 짧으면 벤딩이 쉽고 프렛 간격이 좁아 손이 편해요. 길면 벤딩에 힘이 더 들지만 줄이 단단하게 버팁니다.',
        '낮은 튜닝: 긴 스케일은 튜닝을 내려도 줄이 덜 흐물거려요. 그래서 7현·8현이나 바리톤 기타는 660~710mm 정도로 길게 만들어요.',
        '소리: 짧은 스케일이 더 둥글고 어둡다고들 하지만, 제조사들의 표현에 가까워요. 픽업과 줄의 영향이 더 큽니다.',
      ],
    },
    {
      heading: '멀티 스케일 (팬드 프렛)',
      paragraphs: ['프렛이 부채꼴로 비스듬히 박혀서 굵은 줄은 길게, 가는 줄은 짧게 만든 지판이에요. 낮은 줄은 팽팽하게, 높은 줄은 부드럽게 둘 다 챙기려는 방식으로, 확장음역 기타에서 많이 써요.'],
      tip: '스케일이 다른 기타로 바꾸면 같은 줄도 느낌이 달라져요. 628mm 기타에서 쓰던 굵기가 648mm 기타에서 뻣뻣하면 한 단계 가는 줄을 써 보세요.',
    },
  ],
  sources: [
    W('Scale length (string instruments) — Wikipedia', 'https://en.wikipedia.org/wiki/Scale_length_(string_instruments)'),
    W('Electric Guitar Scale Lengths Explained — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/electric-guitar-scale-lengths-explained'),
    W('All About Guitar String Tension — D’Addario', 'https://www.daddario.com/blogs/guitar/all-about-string-tension'),
    W('Measuring Scale Length — R.M. Mottola', 'https://liutaiomottola.com/formulae/scale.htm'),
    W('Multi-scale fingerboard — Wikipedia', 'https://en.wikipedia.org/wiki/Multi-scale_fingerboard'),
  ],
};

const pots: Article = {
  id: 'potentiometers',
  icon: '🎛️',
  title: '포텐쇼미터 (볼륨·톤 노브)',
  summary: '볼륨과 톤 노브 아래에 달린 부품이 포텐쇼미터(줄여서 포트)예요. 안에서 무슨 일이 일어나는지 알면 노브가 지직거리거나 소리가 답답할 때 원인을 짐작할 수 있어요.',
  sections: [
    {
      heading: '구조',
      image: 'pot-structure',
      paragraphs: [
        '안에는 말굽 모양의 저항 트랙과 그 위를 미끄러지는 와이퍼가 있어요. 단자는 세 개인데, 양쪽 끝 단자는 트랙의 양 끝에, 가운데 단자는 와이퍼에 연결돼요.',
        '볼륨으로 쓸 때는 보통 끝 단자 하나에 픽업 신호, 가운데 단자는 잭(출력)으로, 나머지 끝 단자는 접지에 연결해요. 노브를 돌리면 와이퍼가 움직이면서 신호 중 얼마를 접지로 흘려 보낼지가 바뀝니다.',
        '노브를 돌릴 때 "지직" 소리가 나는 건 대부분 트랙과 와이퍼 사이의 먼지나 산화 때문이에요. 접점 부활제로 해결되는 경우가 많아요.',
      ],
    },
    {
      heading: '커브 (A형과 B형)',
      items: [
        { term: '오디오(로그) 커브', desc: '귀에 자연스럽게 소리가 서서히 줄어들어요. 볼륨 노브에 주로 씁니다.' },
        { term: '리니어 커브', desc: '저항이 일정하게 변하지만, 귀로는 처음 조금만 돌려도 소리가 확 줄고 나머지 구간은 변화가 적게 느껴져요. 스위치처럼 느껴질 수 있어요.' },
      ],
      caution: '포트에 찍힌 A·B 표기는 나라마다 뜻이 달라요. 미국·아시아 부품은 보통 A = 오디오, B = 리니어지만, 유럽 부품은 반대인 경우가 있어요. 살 때 "audio/log", "linear" 표기를 확인하세요.',
    },
    {
      heading: '저항값 (250k, 500k, 1M)',
      paragraphs: [
        '저항값이 클수록 고음이 접지로 덜 새어 나가 소리가 밝아요. 그래서 원래 밝은 싱글코일에는 250k, 어두운 편인 험버커에는 500k를 많이 씁니다. 재즈마스터처럼 1M을 쓰는 기타도 있고, 액티브 픽업은 25k를 써요.',
        '이 조합은 초창기 펜더(250k)와 깁슨(500k)의 관행에서 굳어진 것이에요. 섞어 써도 고장 나지 않으니 취향대로 고르면 됩니다.',
      ],
    },
    {
      heading: '톤 노브와 콘덴서',
      paragraphs: [
        '톤 노브는 포트에 콘덴서(캐패시터)를 함께 달아서 고음만 골라 접지로 흘려 보내는 장치예요. 콘덴서 용량이 클수록 톤을 내렸을 때 더 어둡고 먹먹해집니다.',
        '0.022µF와 0.047µF를 가장 흔히 써요. 콘덴서의 종류(오일 페이퍼, 필름 등)보다 용량이 소리에 훨씬 큰 영향을 줍니다.',
      ],
    },
    {
      heading: '알아두면 좋은 종류',
      items: [
        { term: '스플릿 샤프트 / 솔리드 샤프트', desc: '축에 홈이 파여 노브를 끼우기만 하는 것과, 매끈한 축에 노브 옆 나사로 고정하는 것. 소리 차이는 없고 노브와 맞는지만 보면 돼요. 축 굵기도 인치 규격과 6mm 규격이 있어요.' },
        { term: '풀사이즈 / 미니', desc: '풀사이즈는 지름 24mm 정도. 미니는 더 작아 좁은 공간에 들어가요. 전기적으로는 같아요.' },
        { term: '긴 축 / 짧은 축', desc: '두꺼운 탑에 박는 레스폴 계열은 긴 축, 픽가드에 다는 스트랫·텔레는 짧은 축을 써요.' },
        { term: '푸시풀 포트', desc: '노브를 당기면 안쪽 스위치가 바뀌는 포트. 구멍을 새로 뚫지 않고 코일 스플릿 같은 기능을 추가할 때 써요.' },
        { term: '노로드 포트', desc: '10에서 딸깍 걸리면 회로에서 완전히 빠지는 톤 포트. 10에서 조금 더 밝고 커져요.' },
        { term: '트레블 블리드', desc: '볼륨 포트의 입력과 출력 단자 사이에 다는 작은 콘덴서(필요하면 저항도 함께). 볼륨을 줄여도 고음이 덜 죽어요.' },
      ],
      tip: '포트를 교체할 때는 저항값, 커브, 축 종류, 축 길이 네 가지를 원래 부품과 맞추면 실패가 없어요.',
    },
  ],
  sources: [
    W('How to Find the Right Pots for Your Guitars — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/how-to-find-the-right-pots-for-your-guitars'),
    W('250k vs 500k Pots: Going Deeper — Seymour Duncan', 'https://www.seymourduncan.com/blog/the-tone-garage/250k-pots-versus-500k-pots-going-deeper-into-the-subject'),
    W('Should I use 250K or 500K controls? — DiMarzio', 'https://www.dimarzio.com/node/1752'),
    W('Potentiometer — Wikipedia', 'https://en.wikipedia.org/wiki/Potentiometer'),
    W('Auditioning Tone Capacitors — Premier Guitar', 'https://www.premierguitar.com/diy/mod-garage/guitar-capacitor-values'),
    W('3 Popular Treble Bleed Mods — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/3-popular-treble-bleed-mods-what-you-need-to-know'),
    W('The Fender Delta Tone System, Part 1 — Premier Guitar', 'https://www.premierguitar.com/gear/the-fender-delta-tone-system-part-1'),
  ],
};

const selectors: Article = {
  id: 'selectors',
  icon: '🔀',
  title: '픽업 셀렉터',
  summary: '셀렉터는 어느 픽업의 신호를 잭으로 보낼지 고르는 스위치예요. 모양은 달라도 하는 일은 같습니다. 위치마다 어떤 픽업이 켜지는지 알면 원하는 소리를 빨리 찾을 수 있어요.',
  sections: [
    {
      heading: '3단 토글 (레스폴 타입)',
      paragraphs: [
        '위로 올리면 넥 픽업, 가운데면 두 픽업 함께, 아래로 내리면 브릿지 픽업이에요. 픽업이 두 개인 기타에 많이 씁니다.',
        '스위치가 접촉 불량이면 특정 위치에서 소리가 끊기거나 지직거려요. 접점 부활제로 좋아지는 경우가 많아요.',
      ],
    },
    {
      heading: '블레이드 스위치 (스트랫·텔레 타입)',
      image: 'switch-5way',
      paragraphs: [
        '레버를 앞뒤로 움직이는 납작한 스위치예요. 텔레는 3단, 스트랫은 5단을 써요. 5단 스위치는 1977년에 표준이 되었고, 그 전에는 3단 스위치를 중간에 걸쳐 두 픽업 소리를 내곤 했어요.',
        '스트랫 5단: 1번 브릿지, 2번 브릿지+미들, 3번 미들, 4번 미들+넥, 5번 넥. 기본 배선에서는 첫째 톤 노브가 넥, 둘째가 미들을 맡고 브릿지 픽업에는 톤이 걸리지 않아요.',
      ],
    },
    {
      heading: '2·4번이 조용한 이유',
      paragraphs: [
        '많은 스트랫은 미들 픽업만 코일을 반대로 감고 자석 방향도 뒤집어 둡니다(RWRP). 이 픽업이 다른 픽업과 함께 켜지면 줄 소리는 그대로 더해지고 잡음은 서로 지워져요.',
        '싱글코일 하나만 켜진 1·3·5번에서는 잡음이 그대로 남아요. 형광등이나 모니터 앞에서 "지~" 소리가 커지는 건 고장이 아니라 싱글코일의 성질이에요.',
      ],
    },
    {
      heading: '그 밖의 스위치',
      items: [
        { term: '슈퍼 스위치', desc: '겉은 5단 블레이드와 같지만 위치마다 접점이 따로 있어 넥+브릿지처럼 원하는 조합을 만들 수 있어요. 보통 4극짜리를 말해요.' },
        { term: '로터리 스위치', desc: '노브를 돌려 딸깍딸깍 위치를 고르는 방식.' },
        { term: '미니 토글', desc: '작은 똑딱이 스위치. 픽업 선택보다는 코일 스플릿이나 위상 전환 같은 보조 기능에 주로 써요.' },
        { term: '슬라이드 스위치', desc: '머스탱처럼 픽업마다 켜고 끄는 미끄럼 스위치.' },
      ],
    },
    {
      heading: '코일 스플릿과 코일 탭은 달라요',
      items: [
        { term: '코일 스플릿', desc: '험버커의 코일 두 개 중 하나를 꺼서 싱글코일처럼 쓰는 것. 소리가 가벼워지고, 잡음을 지우는 효과도 사라져요.' },
        { term: '코일 탭', desc: '코일 하나를 감다가 중간에서 선을 하나 더 빼 두고, 그 지점까지만 쓰는 것. 출력이 낮고 밝아져요.' },
      ],
      tip: '스위치를 바꾸기 전에 어느 위치에서 문제가 생기는지 먼저 적어 두세요. 한 위치에서만 소리가 안 나면 스위치, 모든 위치에서 안 나면 잭이나 볼륨 쪽일 가능성이 커요.',
    },
  ],
  sources: [
    W('Introduction to 3-Way Toggle Switches — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/introduction-to-3-way-toggle-switches'),
    W('5 Way Strat Switch Explained, Part 1 — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/5-way-strat-switch-explained-part-1'),
    W('5 Way Strat Switch Explained, Part 2 — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/5-way-strat-switch-explained-part-2-standard-strat-wiring'),
    W('RWRP — Premier Guitar', 'https://www.premierguitar.com/rwrp'),
    W('Introducing the Super Switch — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/guitar-wiring-explored-introducing-the-super-switch-part-1'),
    W('What Is Coil Tapping? — Seymour Duncan', 'https://www.seymourduncan.com/blog/tips-and-tricks/what-is-coil-tapping'),
  ],
};

const pickups: Article = {
  id: 'pickups',
  icon: '🧲',
  title: '픽업',
  summary: '픽업은 자석과 코일로 줄의 떨림을 전기 신호로 바꾸는 부품이에요. 마이크와 달리 공기 소리가 아니라 쇠줄의 움직임을 읽습니다.',
  sections: [
    {
      heading: '원리와 구조',
      image: 'pickup-structure',
      paragraphs: [
        '자석 위에서 쇠줄이 떨리면 자기장이 흔들리고, 그 주변을 감은 가는 구리선(코일)에 전기가 흘러요. 코일은 보통 수천 바퀴 감겨 있어요.',
        '많이 감을수록 출력은 커지지만 고음이 줄어 소리가 두툼해져요.',
      ],
    },
    {
      heading: '패시브 픽업 종류',
      items: [
        { term: '싱글코일', desc: '자석 폴피스 위에 코일 하나. 밝고 또렷한 소리. 대신 전기 기기에서 나오는 "지~" 하는 잡음을 함께 잡아요.' },
        { term: 'P-90', desc: '넓적한 코일 하나 아래에 막대 자석 두 개. 싱글코일이라 잡음은 있지만 소리는 싱글코일과 험버커 사이 정도로 굵어요.' },
        { term: '험버커', desc: '코일 두 개를 서로 반대로 감고 자석 극도 반대로 놓아요. 줄 소리는 더해지고 잡음은 지워져서 이름도 "험(잡음)을 막는다"는 뜻이에요. 소리는 두툼하고 출력이 큰 편.' },
        { term: '미니 험버커', desc: '험버커를 작게 만든 것. 일반 험버커보다 밝아요.' },
      ],
    },
    {
      heading: '액티브 픽업과 피에조',
      items: [
        { term: '액티브 픽업', desc: '출력이 낮은 코일에 작은 앰프(프리앰프)를 붙이고 9V 배터리로 움직여요. 잡음이 적고 긴 케이블에서도 고음이 덜 죽어요. 배터리가 다 되면 소리가 나지 않으니 잭에 케이블을 꽂아 둔 채로 보관하지 마세요(꽂혀 있는 동안 배터리가 닳아요).' },
        { term: '피에조', desc: '자석 대신 압전 소자가 새들의 진동을 직접 읽어요. 어쿠스틱 같은 소리를 낼 때 쓰고, 보통 프리앰프가 함께 들어가요.' },
      ],
    },
    {
      heading: '자석 종류',
      items: [
        { term: '알니코 2·3', desc: '부드럽고 따뜻한 빈티지 소리로 알려져 있어요.' },
        { term: '알니코 5', desc: '밝고 단단하며 펀치감 있는 소리. 가장 흔해요.' },
        { term: '세라믹', desc: '출력이 크고 날카로운 편. 하이게인 픽업에 많이 써요.' },
      ],
      tip: '자석별 소리 차이는 제조사들의 설명이고, 같은 자석이라도 코일과 설계에 따라 결과가 크게 달라져요.',
    },
    {
      heading: '저항값(DCR) = 출력이 아니에요',
      paragraphs: [
        '픽업 설명에 적힌 "kΩ" 숫자는 코일의 직류 저항이에요. 같은 바퀴 수라도 더 가는 선을 쓰면 저항만 올라가고, 자석이 세면 저항이 같아도 출력이 커져요. 출력을 비교하려면 제조사가 밝힌 출력(mV) 값이나 설명을 보는 게 더 정확해요.',
      ],
    },
    {
      heading: '험버커 교체 전에: 폴피스 간격',
      paragraphs: [
        '험버커는 폴피스 간격이 두 종류예요. 일반형은 양 끝 폴피스 사이가 약 49mm, 트레몰로 기타처럼 줄 간격이 넓은 브릿지용은 약 53mm예요. 브릿지 쪽에서 1번 줄과 6번 줄 중심 사이를 재서 50mm 정도면 일반형, 그보다 넓으면 넓은 간격용을 고르세요.',
      ],
    },
    {
      heading: '베이스 픽업',
      items: [
        { term: 'P 베이스 픽업', desc: '두 조각으로 나뉜 코일이 각각 줄 두 개씩 맡아요. 잡음을 지우는 험버커 방식이에요.' },
        { term: 'J 베이스 픽업', desc: '싱글코일 두 개. 둘을 함께 켜면 잡음이 지워지도록 하나를 반대로 감아 둡니다.' },
        { term: 'MM 타입 험버커', desc: '큰 험버커 하나에 액티브 회로. 9V 배터리를 씁니다.' },
      ],
    },
  ],
  sources: [
    W('Pickup (music technology) — Wikipedia', 'https://en.wikipedia.org/wiki/Pickup_(music_technology)'),
    W('Humbucker — Wikipedia', 'https://en.wikipedia.org/wiki/Humbucker'),
    W('P-90 Primer — Premier Guitar', 'https://www.premierguitar.com/gear/p-90-primer'),
    W('Understanding DCR: Pickup Resistance vs. Output — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/pickup-resistance-vs-output'),
    W('Tonal Properties of Guitar Pickup Magnets — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/tonal-properties-of-guitar-pickup-magnets'),
    W('String Spacing Explained: Humbuckers vs Trembuckers — Seymour Duncan', 'https://www.seymourduncan.com/blog/tips-and-tricks/string-spacing-explained-humbuckers-vs-trembuckers'),
    W('Active vs passive pickups — Guitar World', 'https://www.guitarworld.com/features/active-vs-passive-pickups'),
  ],
};

const myths: Article = {
  id: 'myths',
  icon: '🧐',
  title: '널리 퍼진 속설',
  summary: '기타 커뮤니티에서 자주 듣는 말들을 사실, 반만 사실, 아직 논쟁 중으로 나눠 봤어요. 셋업과 관련된 것부터 장비 이야기까지.',
  sections: [
    {
      heading: '셋업 관련',
      items: [
        { term: '"트러스로드로 줄 높이를 맞춘다" → 사실이 아님', desc: '트러스로드는 넥의 휨을 맞추는 장치예요. 휨이 바뀌면 줄 높이도 조금 따라 변하지만, 줄 높이는 브릿지 새들(과 너트)에서 맞추는 게 원칙이에요.' },
        { term: '"넥은 완전히 일자일수록 좋다" → 대부분 아님', desc: '줄은 가운데가 가장 크게 떨리기 때문에 넥이 아주 살짝 앞으로 휘어 있어야 버징이 덜해요. 보통 0.1~0.4mm 범위에서 취향과 연주 스타일에 맞춥니다.' },
        { term: '"줄을 많이 감을수록 튜닝이 안정적이다" → 반대', desc: '감은 줄이 많으면 늘어나고 자리를 잡는 데 시간이 걸려 튜닝이 더 흔들려요. 2~3바퀴면 충분하고, 락킹 줄감개는 1바퀴도 안 감는 게 정상이에요.' },
        { term: '"줄을 한 번에 다 빼면 넥이 상한다" → 대체로 아님', desc: '청소하느라 잠깐 다 빼는 정도는 일반적인 넥에 문제가 없어요. 다만 줄을 뺀 채로 오래 두면 넥이 뒤로 휠 수 있으니, 장기 보관할 땐 줄과 트러스로드를 함께 풀어 두는 쪽이 안전하다는 의견이 많아요. 짧은 기간이라면 줄을 풀 필요는 없어요.' },
      ],
    },
    {
      heading: '관리 관련',
      items: [
        { term: '"줄을 끓이면 새 줄이 된다" → 반만 사실', desc: '때가 빠져 몇 시간 정도 밝아질 수는 있지만, 녹이나 꺾임, 금속 피로는 그대로예요. 급할 때의 임시방편일 뿐 새 줄을 대신하지 못해요.' },
        { term: '"레몬 오일은 레몬에서 짠 기름이다" → 대부분 아님', desc: '기타용 "레몬 오일"은 대부분 미네랄 오일에 향을 더한 제품이에요. 로즈우드·에보니처럼 마감이 없는 지판에 쓰고, 도장된 메이플 지판에는 오일이 필요 없어요. 성분은 라벨을 확인하세요.' },
      ],
    },
    {
      heading: '장비 관련',
      items: [
        { term: '"비싼 콘덴서가 톤을 바꾼다" → 용량은 사실, 종류는 논쟁 중', desc: '톤 노브 소리를 크게 바꾸는 건 콘덴서의 용량(µF)이에요. 오일 페이퍼냐 필름이냐 같은 종류에 따른 차이는 있다 해도 작다는 의견이 많아요. 패시브 기타 회로에서는 내압 표기도 상관없어요.' },
        { term: '"비싼 케이블이 소리가 좋다" → 가격이 아니라 길이와 용량', desc: '패시브 픽업에서 케이블이 길수록 고음이 깎여요. 케이블 자체의 전기 용량이 길이만큼 쌓이기 때문이에요. 짧고 용량이 낮은 케이블이 유리하고, 액티브 픽업은 영향이 거의 없어요.' },
        { term: '"픽업 저항(kΩ)이 높을수록 출력이 세다" → 사실이 아님', desc: '선 굵기와 자석에 따라 저항과 출력은 따로 움직여요. 출력을 비교하려면 제조사의 출력 값을 보세요.' },
        { term: '"트레몰로 스프링 개수가 톤을 바꾼다" → 확인되지 않음', desc: '스프링 개수는 줄 장력과 균형을 맞추는 역할이에요. 소리 차이를 느낀다는 연주자도 있지만, 제대로 비교한 실험은 찾기 어려워요.' },
      ],
    },
    {
      heading: '나무와 도장',
      items: [
        { term: '"솔리드 일렉기타도 나무가 소리를 정한다" → 논쟁 중', desc: '픽업은 줄의 움직임을 읽기 때문에 바디 영향이 작다는 쪽과, 줄과 바디가 서로 영향을 주니 차이가 있다는 쪽이 맞서요. 단순화한 실험 기타에서 나무 종류에 따라 소리가 달라졌다는 연구도 있지만, 픽업·셋업·앰프보다 얼마나 큰지는 아직 정리되지 않았어요. 나무는 무게와 외관을 고르는 기준이기도 해요.' },
        { term: '"니트로 도장이 폴리보다 소리가 좋다" → 솔리드 바디에서는 근거 약함', desc: '얇게 칠한 폴리라면 솔리드 바디에서 차이를 듣기 어렵다는 의견이 많아요. 니트로의 진짜 차이는 세월에 따라 변하는 색과 질감, 손에 닿는 느낌이에요. 어쿠스틱 기타 앞판처럼 도장 두께가 울림에 직접 영향을 주는 경우는 이야기가 달라요.' },
        { term: '"오래 칠수록 소리가 트인다" → 근거 부족', desc: '주로 어쿠스틱 기타에서 나오는 이야기이고, 과학적으로 확인된 자료는 거의 없어요. 솔리드 일렉기타라면 더욱 추측에 가까워요.' },
        { term: '"넥 스루가 서스테인이 길다" → 확인되지 않음', desc: '그럴듯해 보이지만 이를 보여 준 연구는 부족하고, 반대 결과가 나온 실험도 있어요.' },
      ],
      tip: '속설이 맞든 틀리든, 내 악기의 소리를 가장 크게 바꾸는 건 줄 상태와 셋업, 픽업 높이예요. 장비를 바꾸기 전에 셋업부터 점검해 보세요.',
    },
  ],
  sources: [
    W('Truss rod — Wikipedia', 'https://en.wikipedia.org/wiki/Truss_rod'),
    W('About Setups, Pt. 2 — Premier Guitar', 'https://www.premierguitar.com/about-setups-pt-2'),
    W('How to Restring an Electric Guitar — D’Addario', 'https://www.daddario.com/en-au/blogs/guitar/how-to-restring-an-electric-guitar'),
    W('A Column About Guitar Strings? Yep! — Premier Guitar', 'https://www.premierguitar.com/diy/mod-garage/a-column-about-guitar-strings'),
    W('4 Signs Your Guitar Strings Need Replacing — Guitar World', 'https://www.guitarworld.com/features/4-signs-your-guitar-strings-need-replacing'),
    W('Cleaning and Conditioning Your Guitar Fretboard — D’Addario', 'https://www.daddario.com/blogs/guitar/cleaning-and-conditioning-your-guitar-fretboard'),
    W('Choosing Guitar Cables — Sound On Sound', 'https://www.soundonsound.com/sound-advice/choosing-guitar-cables'),
    W('Setting Up Stratocaster & Similar Floating Tremolos — Sound On Sound', 'https://www.soundonsound.com/reviews/guitar-technology-10'),
    W('On the Audibility of Electric Guitar Tonewood — Archives of Acoustics (2021)', 'https://journals.pan.pl/Content/121810/PDF-MASTER/aoa.2021.138150.pdf'),
    W('Does Your Nitro Finish Matter? Maybe Not — Guitar World', 'https://www.guitarworld.com/blogs/gas-man-does-your-nitro-finish-matter-maybe-not'),
    W('Can You Hear a Nitro Finish? — Premier Guitar', 'https://www.premierguitar.com/pro-advice/esoterica-electrica/can-you-hear-a-nitro-finish'),
    W('The Sonic Effect of Time and Vibration — Premier Guitar', 'https://www.premierguitar.com/acoustic-soundboard-the-sonic-effect-of-time-and-vibration'),
    W('Neck-through — Wikipedia', 'https://en.wikipedia.org/wiki/Neck-through'),
  ],
};

export const articles: Article[] = [shapes, scale, pots, selectors, pickups, myths];

export function getArticle(id: string): Article | undefined {
  return articles.find((a) => a.id === id);
}
