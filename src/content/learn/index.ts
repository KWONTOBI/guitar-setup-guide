import { mistakes, strings, travel, used } from './beginner';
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
      heading: '기타 대표 형태',
      items: [
        { term: '스트랫 타입', desc: '양쪽이 파인 더블컷 바디에 몸에 닿는 부분을 깎아 낸 형태. 볼트온 넥, 싱글코일 3개, 트레몰로 브릿지, 5단 셀렉터가 기본이에요. 스케일 648mm (25.5인치).' },
        { term: '텔레 타입', desc: '한쪽만 파인 납작한 바디. 볼트온 넥, 싱글코일 2개, 3단 셀렉터. 고정 브릿지에 새들 하나가 줄 두 개를 받치는 3새들 구조가 전통이에요. 스케일 648mm (25.5인치).' },
        { term: '싱글컷 (레스폴 타입)', desc: '두꺼운 마호가니 바디에 볼록한 메이플 탑, 접착 넥. 험버커 2개(초기에는 P-90)에 픽업마다 볼륨·톤이 따로 있고 3단 토글을 써요. 스케일 628mm (24.75인치). 무거운 편입니다.' },
        { term: 'SG 타입', desc: '얇은 마호가니 바디에 뿔처럼 뾰족한 더블컷. 접착 넥이고 하이 프렛까지 손이 잘 닿아요. 가벼운 대신 헤드가 아래로 처지기 쉬워요. 스케일 628mm (24.75인치).' },
        { term: '세미 할로우 (335 타입)', desc: '가운데는 단단한 나무 블록, 양옆은 비어 있고 f홀이 있어요. 솔리드보다 따뜻한 소리를 내면서도 하울링이 적게 만든 구조입니다.' },
        { term: '할로우 바디 (아치탑)', desc: '속이 빈 통에 볼록한 앞판·뒷판, 움직이는 브릿지와 따로 달린 테일피스. 재즈에서 많이 쓰고, 큰 볼륨에서는 하울링이 생기기 쉬워요. 브릿지가 고정되어 있지 않아 줄을 한 번에 다 빼면 위치가 틀어집니다.' },
        { term: '오프셋 (재즈마스터·재규어 타입)', desc: '허리 라인이 비대칭으로 틀어진 바디. 넓적한 싱글코일과 떠 있는 트레몰로가 특징이에요. 재즈마스터는 648mm (25.5인치), 재규어는 610mm (24인치) 짧은 스케일.' },
        { term: '슈퍼스트랫', desc: '스트랫 모양을 바탕으로 컷어웨이를 더 깊게 파고 24프렛, 험버커, 더블락킹 트레몰로(플로이드 로즈 등)를 단 형태. 1980년대 메탈 기타에서 시작됐어요. 보통 648mm (25.5인치).' },
      ],
    },
    {
      heading: '베이스 대표 형태',
      items: [
        { term: 'P 베이스 타입', desc: '두 조각으로 나뉜 픽업(스플릿 코일) 하나. 굵고 단단한 소리. 넥이 비교적 두툼해요. 스케일 864mm (34인치).' },
        { term: 'J 베이스 타입', desc: '싱글코일 2개, 허리가 틀어진 바디, 너트 쪽 넥 폭이 P 베이스보다 좁아요. 두 픽업을 모두 끝까지 올리면 잡음이 줄어듭니다. 스케일 864mm (34인치).' },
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

const models: Article = {
  id: 'models',
  icon: '🗂️',
  title: '대표 모델과 사라진 모델',
  summary: '지금 흔히 보는 기타 모양은 대부분 1950~60년대에 나왔어요. 오래 살아남은 모델, 실패했다가 다시 돌아온 모델, 조용히 사라진 모델을 한눈에 정리했어요.',
  sections: [
    {
      heading: '먼저 알아 두면 좋은 것',
      paragraphs: [
        '같은 이름이라도 만든 해와 나라, 가격대에 따라 픽업, 넥 모양, 스케일이 다를 수 있어요. 셋업 수치를 잡을 때는 모델 이름보다 내 기타의 실제 사양을 먼저 확인하세요.',
        '아래 스케일은 원래 모델 기준이고, 인치 값을 mm로 바꾼 거예요(25.5인치 = 648mm, 24.75인치 = 628.6mm, 24인치 = 610mm).',
      ],
    },
    {
      heading: '펜더: 지금도 만드는 대표 모델',
      items: [
        { term: '에스콰이어 (1950)', desc: '펜더가 처음 판매한 솔리드 바디 기타. 브릿지 픽업 하나에 통 메이플 넥을 볼트로 붙였어요. 1969년에 단종됐다가 나중에 다시 나왔어요.' },
        { term: '텔레캐스터 (1950~)', desc: '처음 이름은 브로드캐스터였는데, 그레치가 "브로드캐스터"라는 드럼을 팔고 있어서 1951년에 이름을 바꿨어요. 그 사이 이름을 잘라 낸 스티커로 나온 기타를 "노캐스터"라고 불러요. 대량 생산에 성공한 첫 솔리드 바디 기타로 꼽히고, 한 번도 생산이 멈춘 적이 없어요. 스케일 648mm (25.5인치).' },
        { term: '스트라토캐스터 (1954~)', desc: '몸에 닿는 부분을 깎아 낸 바디, 싱글코일 세 개, 트레몰로가 기본이에요. 1955년에 트레몰로 없는 하드테일 버전도 나왔어요. 지미 헨드릭스, 에릭 클랩튼, 데이비드 길모어가 대표 연주자예요. 스케일 648mm (25.5인치).' },
        { term: '재즈마스터 (1958)', desc: '스트랫보다 고급 모델로 나왔어요. 허리가 비대칭인 오프셋 바디, 넓적한 싱글코일, 리드·리듬 회로가 따로 있는 구조예요. 재즈 연주자를 노렸지만 서프 음악에서 더 사랑받았어요.' },
        { term: '재규어 (1962)', desc: '당시 펜더의 최고급 모델. 610mm 짧은 스케일에 금속 테두리가 둘러진 작은 싱글코일을 달았어요.' },
        { term: '머스탱 (1964)', desc: '학생용으로 만든 기타. 픽업마다 켜기·끄기·위상 반전 스위치가 달려 있어요. 610mm 스케일이 가장 많이 팔렸어요.' },
      ],
    },
    {
      heading: '깁슨: 지금도 만드는 대표 모델',
      items: [
        { term: '레스폴 (1952~)', desc: '메이플 윗판을 얹은 마호가니 바디에 넥을 접착했어요. 처음엔 P-90 픽업 두 개였고, 1957년에 험버커(PAF)로 바뀌었어요. 스케일 628.6mm (24.75인치).' },
        { term: '레스폴 커스텀 (1954)', desc: '검은 도장에 금색 부품이라 "블랙 뷰티"라고 불려요. 프렛이 낮아서 "프렛리스 원더"라는 별명도 있어요.' },
        { term: '레스폴 주니어·스페셜 (1954·1955)', desc: '납작한 마호가니 바디에 P-90을 단 저가형. 주니어는 하나, 스페셜은 두 개예요. 1958년에 양쪽이 파인 더블컷으로 바뀌자 판매가 거의 두 배로 늘었어요.' },
        { term: 'SG (1961~)', desc: '얇고 가장자리를 깎은 더블컷 바디예요. 원래 새 레스폴로 나왔는데 레스폴 본인이 마음에 들어 하지 않아서, 1963~64년쯤 이름에서 레스폴이 빠지고 SG가 됐어요.' },
        { term: 'ES-335 (1958~)', desc: '속은 비어 있는데 가운데에만 통 메이플 블록을 넣은 세미 할로우 바디. 할로우 바디의 울림은 살리고 큰 소리에서 하울링은 줄였어요. 험버커 두 개.' },
        { term: '플라잉 V·익스플로러 (1958)', desc: '스트랫에 맞서려고 만든 미래적인 디자인이에요. 당시엔 너무 앞서가서 거의 팔리지 않았어요. 아래 "사라졌다 돌아온 모델"에 자세히 있어요.' },
      ],
    },
    {
      heading: '그 밖의 브랜드',
      items: [
        { term: '그레치 6120 (1955)', desc: '쳇 앳킨스와 함께 만든 할로우 바디. 1958년부터 그레치 험버커인 필터트론을 달았어요. 에디 코크런, 브라이언 세처가 유명해요.' },
        { term: '그레치 듀오 젯 (1953)', desc: '레스폴에 맞선 모델. 겉보기엔 통나무 같지만 속에 빈 공간을 판 마호가니 바디예요. 조지 해리슨이 비틀스 초기에 썼어요.' },
        { term: '리켄배커 325 (1958)', desc: '스케일이 약 530mm로 아주 짧은 작은 세미 할로우. 존 레논의 초기 메인 기타예요.' },
        { term: '리켄배커 360/12 (1964)', desc: '12현 기타. 조지 해리슨과 버즈의 로저 맥귄이 쓰면서 "쟁글쟁글한" 12현 소리의 상징이 됐어요.' },
        { term: '에피폰 카지노 (1961)', desc: '센터 블록이 없는 얇은 할로우 바디에 P-90을 달았어요. 깁슨이 에피폰을 사들인 뒤 같은 공장에서 만들었어요. 비틀스 세 멤버가 모두 썼어요.' },
        { term: '댄일렉트로 (1954~)', desc: '비용을 줄이려고 메이소나이트(압축 섬유판)와 포플러로 속이 빈 바디를 만들었어요. 립스틱 케이스 같은 금속 통에 넣은 "립스틱 픽업"이 특징이에요.' },
        { term: '아이바니즈 RG·JEM (1987)', desc: '얇은 넥, 평평한 지판, 24프렛, 락킹 트레몰로를 갖춘 빠른 연주용 기타. JEM은 스티브 바이와 함께 만들었고 손잡이 구멍이 있어요.' },
        { term: '아이바니즈 아이스맨 (1975)', desc: '다른 회사 디자인을 따라 하던 일본 제조사가 처음으로 내놓은 독자 디자인이에요. 1978년에 아이스맨이라는 이름이 붙었어요.' },
        { term: 'PRS 커스텀 24 (1985)', desc: '스트랫과 레스폴의 중간 같은 바디, 635mm (25인치) 스케일, 24프렛, 새 모양 인레이. PRS의 첫 양산 모델이에요.' },
        { term: '잭슨 로즈·솔로이스트 (1980년대)', desc: '로즈는 랜디 로즈와 함께 만든 뾰족한 바디예요. 솔로이스트는 넥 스루, 24프렛, 깊은 컷어웨이, 플로이드 로즈 더블락킹 트레몰로를 갖춘 대표적인 "슈퍼스트랫"이에요.' },
        { term: '프랑켄스트랫 (1977)', desc: '에디 밴 헤일런이 싼 스트랫 모양 바디와 넥에 험버커를 달아 직접 만든 기타. 스트랫의 트레몰로와 험버커의 굵은 소리를 합친 "슈퍼스트랫" 유행의 출발점으로 꼽혀요.' },
      ],
    },
    {
      heading: '베이스',
      items: [
        { term: '펜더 프레시전 베이스 (1951)', desc: '상업적으로 성공한 첫 일렉 베이스로 꼽혀요. 프렛이 있어서 "정확한(precision)" 음을 낸다는 뜻이에요. 1957년에 두 조각으로 나뉜 험버커 방식 픽업으로 바뀌었어요. 스케일 864mm (34인치).' },
        { term: '펜더 재즈 베이스 (1960)', desc: '재즈마스터를 닮은 오프셋 바디, 너트 쪽이 더 좁은 넥, 싱글코일 두 개. 처음엔 겹노브였다가 1961년 말에 노브 세 개로 바뀌었어요.' },
        { term: '깁슨 썬더버드 (1963)', desc: '파이어버드와 같은 디자이너가 만든 넥 스루 베이스. 깁슨 베이스 중 처음으로 864mm (34인치) 스케일을 썼어요(그 전엔 775mm).' },
        { term: '깁슨 EB-0·EB-3', desc: 'SG 모양 바디에 775mm 짧은 스케일. 손이 작거나 처음 베이스를 잡는 사람에게 편한 길이예요.' },
        { term: '리켄배커 4001 (1961)', desc: '넥 스루 구조, 845mm 스케일. 폴 매카트니, 게디 리, 레미가 썼어요.' },
        { term: '회프너 500/1 (1956)', desc: '바이올린 모양의 가벼운 할로우 베이스. 폴 매카트니의 "비틀 베이스"로 유명해요.' },
        { term: '뮤직맨 스팅레이 (1976)', desc: '레오 펜더가 함께 설계한 베이스. 큰 험버커 하나와 9V 배터리로 움직이는 액티브 회로를 양산 제품에 처음 넣은 회사로 꼽혀요.' },
      ],
    },
    {
      heading: '사라졌다 돌아온 모델',
      items: [
        { term: '플라잉 V·익스플로러', desc: '1958~59년에 플라잉 V는 100대도 안 팔렸고, 익스플로러는 22대만 출고됐어요. 플라잉 V는 1967년에, 익스플로러는 다른 회사가 만든 복제품이 잘 팔리자 1976년에 다시 나왔어요. 지금은 하드록·메탈의 대표 모양이에요.' },
        { term: '레스폴 스탠더드 선버스트 (1958~60)', desc: '가벼운 스트랫에 밀려 판매가 저조했고, 1961년에 SG 모양으로 바뀌었어요. 1968년에 커스텀과 골드탑이, 1976년에 스탠더드가 정식으로 돌아왔어요. 그때 적게 팔린 선버스트는 지금 가장 비싼 기타 중 하나예요.' },
        { term: '파이어버드 리버스 → 논리버스', desc: '1963년 리버스 모델은 판매가 적은 데다 펜더가 재즈마스터와 닮았다고 문제를 제기했고, 넥 스루라 만들기도 비쌌어요. 1965년에 평범한 구조로 바꿨지만 1970년쯤 둘 다 사라졌다가 나중에 다시 나왔어요.' },
        { term: '재즈마스터·재규어·머스탱', desc: '각각 1980년, 1975년, 1982년에 단종됐어요. 중고 시장에서 싸게 구할 수 있어 펑크, 그런지, 인디 밴드가 많이 썼고(커트 코베인이 대표적), 그 인기 덕에 1980~90년대에 다시 생산됐어요.' },
        { term: '텔레캐스터 커스텀·디럭스 (1972~81)', desc: '깁슨 험버커에 맞서 세스 러버(PAF를 만든 사람)가 설계한 와이드 레인지 험버커를 달았지만 잘 팔리지 않았어요. 1990년대 브릿팝 밴드들이 쓰면서 다시 주목받았고 2004년에 재발매됐어요.' },
        { term: '깁슨 모던 (1957 특허)', desc: '플라잉 V·익스플로러와 함께 디자인을 등록했지만 반응이 나빠 생산되지 않았어요. 1950년대 실물은 확인된 적이 없어서 수집가들 사이에선 전설이에요. 1982년에야 처음 제품으로 나왔어요.' },
        { term: '펜더 일렉트릭 XII·베이스 VI', desc: '포크록용 12현 기타와 기타보다 한 옥타브 낮은 6현 베이스. 베이스 VI는 762mm (30인치) 스케일이에요. 찾는 사람이 적어 각각 1970년쯤, 1975년에 단종됐다가 재발매됐어요.' },
      ],
    },
    {
      heading: '조용히 사라진 모델',
      items: [
        { term: '펜더 마로더 (1965)', desc: '픽업 네 개를 픽가드 아래에 숨긴 기타로 카탈로그에까지 실렸지만, 숨긴 픽업 기술이 너무 비싸서 생산되지 못했어요.' },
        { term: '펜더 스타캐스터 (1976~82)', desc: '펜더식 볼트 온 넥을 단 세미 할로우로 ES-335 시장을 노렸지만 성공하지 못했어요. 2013년에 다시 나왔어요.' },
        { term: '펜더 스윙어 (1969)', desc: '남은 부품을 처리하려고 만든 기타라 광고 책자에도 실리지 않았어요. 수백 대만 만들어졌어요.' },
        { term: '레스폴 레코딩·퍼스널·프로페셔널 (1969~79)', desc: '녹음용으로 저임피던스 픽업을 달았는데, 연주자들은 앰프를 세게 걸어 찌그러뜨리는 소리를 원했어요. 레스폴 본인도 "아이들은 입력을 과하게 거는 걸 좋아했다"고 했어요.' },
        { term: '깁슨 마로더 (1975~79)·소넥스 (1980~)', desc: '깁슨이 펜더 시장을 노리고 볼트 온 넥과 저렴한 소재를 썼어요. 마로더는 7,111대만 만들어졌고, 소넥스는 나무 위에 합성 소재를 씌운 바디였어요.' },
        { term: '깁슨 RD (1977~82)', desc: '신시사이저로 유명한 밥 모그가 설계한 액티브 회로를 넣은 실험작. 깁슨으로선 드물게 648mm (25.5인치) 스케일이었지만 오래가지 못했어요.' },
        { term: '깁슨 L6-S (1973~79)', desc: '깁슨 첫 24프렛 기타. 6단 로터리 스위치로 여러 소리를 냈지만 1974년 이후 인기가 떨어졌어요.' },
        { term: '크레이머 알루미늄 넥 (1976~1982년쯤)', desc: '소리굽쇠 모양 헤드에 알루미늄 넥과 나무 덧댐을 썼어요. 무겁고 손에 차갑게 느껴진다는 불만에 1981년부터 나무 넥으로 바꿨어요.' },
        { term: '스타인버거 (1979~)', desc: '그래파이트·탄소섬유 한 덩어리로 만든 헤드 없는 기타와 베이스. 1980년대의 상징이었지만 비싸고 만들기 어려워 1990년대 중반에 원래 방식의 생산이 끝났어요.' },
        { term: '뮤직맨 스팅레이 기타 (1976)', desc: '같은 해 나온 스팅레이 베이스는 크게 성공했지만 기타는 거의 팔리지 않아 조용히 사라졌어요.' },
      ],
      tip: '단종된 모델의 재발매판은 옛 모양을 따라도 부품은 요즘 규격인 경우가 많아요. 부품을 사기 전에 재발매판의 사양표를 따로 확인하세요.',
    },
  ],
  sources: [
    W('Fender Esquire — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Esquire'),
    W('Fender Telecaster — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Telecaster'),
    W('Fender Telecaster Deluxe — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Telecaster_Deluxe'),
    W('Fender Wide Range — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Wide_Range'),
    W('Fender Stratocaster — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Stratocaster'),
    W('Fender Jazzmaster — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Jazzmaster'),
    W('Fender Jaguar — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Jaguar'),
    W('Fender Mustang — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Mustang'),
    W('Fender Marauder — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Marauder'),
    W('Fender Starcaster — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Starcaster'),
    W('Fender Swinger — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Swinger'),
    W('Fender Electric XII — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Electric_XII'),
    W('Fender Bass VI — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Bass_VI'),
    W('Fender Precision Bass — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Precision_Bass'),
    W('Fender Jazz Bass — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Jazz_Bass'),
    W('Gibson Les Paul — Wikipedia', 'https://en.wikipedia.org/wiki/Gibson_Les_Paul'),
    W('Les Paul Standard 50s Goldtop — Gibson', 'https://www.gibson.com/products/gibson-les-paul-standard-50s-goldtop'),
    W('Gibson Les Paul Recording — Guitar Player', 'https://www.guitarplayer.com/gear/gibson-les-paul-recording'),
    W('Gibson SG — Wikipedia', 'https://en.wikipedia.org/wiki/Gibson_SG'),
    W('Gibson ES-335 — Wikipedia', 'https://en.wikipedia.org/wiki/Gibson_ES-335'),
    W('Gibson Flying V — Wikipedia', 'https://en.wikipedia.org/wiki/Gibson_Flying_V'),
    W('Gibson Explorer — Wikipedia', 'https://en.wikipedia.org/wiki/Gibson_Explorer'),
    W('Gibson Moderne — Wikipedia', 'https://en.wikipedia.org/wiki/Gibson_Moderne'),
    W('Gibson Non-Reverse Firebirds — Guitar World', 'https://www.guitarworld.com/features/everything-you-need-to-know-about-gibson-non-reverse-firebirds'),
    W('Gibson RD — Wikipedia', 'https://en.wikipedia.org/wiki/Gibson_RD'),
    W('Gibson L6-S — Wikipedia', 'https://en.wikipedia.org/wiki/Gibson_L6-S'),
    W('Gibson Marauder — Wikipedia', 'https://en.wikipedia.org/wiki/Gibson_Marauder'),
    W('Gibson Sonex — Wikipedia', 'https://en.wikipedia.org/wiki/Gibson_Sonex'),
    W('Gibson Thunderbird — Wikipedia', 'https://en.wikipedia.org/wiki/Gibson_Thunderbird'),
    W('Gibson EB-3 — Wikipedia', 'https://en.wikipedia.org/wiki/Gibson_EB-3'),
    W('A History of the Epiphone Casino — Gibson', 'https://www.gibson.com/blogs/gibson-gazette/a-history-of-the-epiphone-casino'),
    W('Gretsch 6120 — Wikipedia', 'https://en.wikipedia.org/wiki/Gretsch_6120'),
    W('Gretsch Duo Jet — Wikipedia', 'https://en.wikipedia.org/wiki/Gretsch_Duo_Jet'),
    W('Rickenbacker 325 — Wikipedia', 'https://en.wikipedia.org/wiki/Rickenbacker_325'),
    W('Rickenbacker 360/12 — Wikipedia', 'https://en.wikipedia.org/wiki/Rickenbacker_360/12'),
    W('Model 4003 — Rickenbacker', 'https://www.rickenbacker.com/guitars/model-4003/'),
    W('Danelectro — Wikipedia', 'https://en.wikipedia.org/wiki/Danelectro'),
    W('Ibanez RG — Wikipedia', 'https://en.wikipedia.org/wiki/Ibanez_RG'),
    W('Ibanez JEM — Wikipedia', 'https://en.wikipedia.org/wiki/Ibanez_JEM'),
    W('Ibanez Iceman — Wikipedia', 'https://en.wikipedia.org/wiki/Ibanez_Iceman'),
    W('PRS Guitars — Wikipedia', 'https://en.wikipedia.org/wiki/PRS_Guitars'),
    W('Jackson Rhoads — Wikipedia', 'https://en.wikipedia.org/wiki/Jackson_Rhoads'),
    W('Jackson Soloist — Wikipedia', 'https://en.wikipedia.org/wiki/Jackson_Soloist'),
    W('Frankenstein (guitar) — Wikipedia', 'https://en.wikipedia.org/wiki/Frankenstein_(guitar)'),
    W('Kramer Tuning Fork Headstocks — Premier Guitar', 'https://www.premierguitar.com/pro-advice/vintage-vault/kramer-tuning-fork-headstocks'),
    W('Steinberger History — Steinberger', 'https://www.steinberger.com/Steinberger-History.html'),
    W('Music Man StingRay — Wikipedia', 'https://en.wikipedia.org/wiki/Music_Man_StingRay'),
    W('Höfner 500/1 — Wikipedia', 'https://en.wikipedia.org/wiki/H%C3%B6fner_500/1'),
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
        { term: '648mm (25.5인치)', desc: '스트랫·텔레·재즈마스터, 대부분의 슈퍼스트랫. 제품 설명에는 흔히 25.5인치로 적혀 있어요.' },
        { term: '635mm (25인치)', desc: 'PRS 등 일부 브랜드. 25인치 표기.' },
        { term: '628mm (24.75인치)', desc: '레스폴·SG·335 같은 깁슨 계열. 24.75인치 표기. 실제로는 이보다 살짝 짧게 재지는 경우도 있어요.' },
        { term: '610mm (24인치)', desc: '재규어·머스탱 같은 숏 스케일 기타. 24인치 표기.' },
        { term: '864mm (34인치)', desc: '대부분의 4현 베이스(롱 스케일). 34인치 표기.' },
        { term: '889mm (35인치)', desc: '5현·6현 베이스에 많은 길이. 35인치 표기. 낮은 B줄을 덜 흐물거리게 하려고 길게 만들어요.' },
        { term: '813mm (32인치) / 762mm (30인치)', desc: '미디엄(32인치) / 숏 스케일(30인치) 베이스. 손이 작거나 가벼운 악기를 원할 때.' },
      ],
    },
    {
      heading: '길이에 따라 달라지는 것',
      bullets: [
        '줄 장력: 같은 굵기, 같은 음이라도 스케일이 길수록 팽팽해요. 같은 10-46 줄이 648mm (25.5인치) 기타에서 628mm (24.75인치) 기타보다 뻣뻣하게 느껴집니다.',
        '연주감: 짧으면 벤딩이 쉽고 프렛 간격이 좁아 손이 편해요. 길면 벤딩에 힘이 더 들지만 줄이 단단하게 버팁니다.',
        '낮은 튜닝: 긴 스케일은 튜닝을 내려도 줄이 덜 흐물거려요. 그래서 7현·8현이나 바리톤 기타는 660~710mm 정도로 길게 만들어요.',
        '소리: 짧은 스케일이 더 둥글고 어둡다고들 하지만, 제조사들의 표현에 가까워요. 픽업과 줄의 영향이 더 큽니다.',
      ],
    },
    {
      heading: '멀티 스케일 (팬드 프렛)',
      paragraphs: ['프렛이 부채꼴로 비스듬히 박혀서 굵은 줄은 길게, 가는 줄은 짧게 만든 지판이에요. 낮은 줄은 팽팽하게, 높은 줄은 부드럽게 둘 다 챙기려는 방식으로, 확장음역 기타에서 많이 써요.'],
      tip: '스케일이 다른 기타로 바꾸면 같은 줄도 느낌이 달라져요. 628mm (24.75인치) 기타에서 쓰던 굵기가 648mm (25.5인치) 기타에서 뻣뻣하면 한 단계 가는 줄을 써 보세요.',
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

const radius: Article = {
  id: 'radius',
  icon: '🌈',
  title: '지판 곡률과 브릿지 곡률',
  summary: '기타 지판은 평평하지 않고 옆으로 살짝 둥글어요. 이 둥근 정도를 곡률(레디어스)이라고 하고, 브릿지의 새들도 같은 곡선을 따라가야 모든 줄 높이가 고르게 돼요.',
  sections: [
    {
      heading: '지판이 둥근 이유',
      image: 'radius',
      paragraphs: [
        '지판을 넥 끝에서 보면 가운데가 살짝 솟은 둥근 모양이에요. 이 곡선을 큰 원의 일부로 보고, 그 원의 반지름을 곡률(레디어스)이라고 불러요. 숫자가 작을수록 더 둥글고, 클수록 평평해요.',
        '둥근 지판은 코드를 잡을 때 손이 편하다고 하고, 평평한 지판은 솔로와 벤딩에 유리하다고 해요. 아주 둥근 184mm (7.25인치) 지판에서는 높은 프렛에서 크게 벤딩하면 음이 끊기기(초크) 쉬워요.',
        '컴파운드 레디어스는 너트 쪽은 둥글고 바디 쪽으로 갈수록 평평해지는 지판이에요.',
      ],
    },
    {
      heading: '브랜드별 흔한 지판 곡률',
      items: [
        { term: '184mm (7.25인치)', desc: '펜더 빈티지. 1950년대 초부터 1980년대까지 펜더 기타 대부분이 이 곡률이었고, 처음 스트라토캐스터도 그랬어요.' },
        { term: '241mm (9.5인치)', desc: '펜더 모던. 1980년대에 바뀌었고, 지금 펜더 기타의 약 3분의 2가 이 곡률이에요.' },
        { term: '305mm (12인치)', desc: '깁슨 대부분. 지금 레스폴 스탠더드도 305mm (12인치)예요.' },
        { term: '279mm (11인치)', desc: '뮤직맨 스팅레이 베이스. 클래식 모델은 190.5mm (7.5인치)예요.' },
        { term: '430mm (약 16.9인치)', desc: '아이바니즈 RG550. 아주 평평한 편이에요.' },
        { term: '305~406mm (12~16인치)', desc: '잭슨 솔로이스트. 컴파운드 레디어스예요.' },
      ],
    },
    {
      heading: '브릿지도 곡률이 있어요',
      paragraphs: [
        '줄이 지판과 같은 곡선으로 놓여야 모든 줄이 프렛에서 같은 높이에 떠요. 브릿지가 지판보다 평평하면 가운데 줄이 낮아 버징이 나고, 더 둥글면 가운데 줄만 높아 누르기 힘들어요.',
        '새들마다 높이를 따로 맞출 수 있는 브릿지는 내가 곡률을 맞춰요. 새들 높이를 따로 못 바꾸는 브릿지는 곡률이 정해져 있어서, 지판과 맞는 제품을 골라야 해요.',
      ],
    },
    {
      heading: '곡률이 정해진 브릿지',
      items: [
        { term: '깁슨 ABR-1 튠오매틱', desc: '305mm (12인치). 브릿지 전체를 양쪽 바퀴로 올리고 내려요. 줄마다 높이는 새들 홈 깊이로만 달라져요.' },
        { term: '깁슨 내슈빌 튠오매틱', desc: '305mm (12인치). 깁슨은 곡률을 따로 밝히지 않았고, 같은 규격의 교체용 브릿지들이 이 값이에요.' },
        { term: '톤프로스 (T3BT, TP6G 등)', desc: '305mm (12인치). 판매처 자료 기준이에요.' },
        { term: '고토 GE103B', desc: '300mm (약 11.8인치, 12인치용으로 판매). GE104B는 400mm (약 16인치). 판매처 자료 기준이에요.' },
        { term: '플로이드 로즈 오리지널', desc: '자료가 서로 달라요. 플로이드 로즈 기술 글에는 공장에서 끼운 받침(심)이 있으면 254mm (10인치), 빼면 305mm (12인치)라고 나와요. 제품 페이지에는 기본 새들이 305mm (12인치)라고 나와요.' },
        { term: '플로이드 로즈 1000 시리즈', desc: '305mm (12인치). 플로이드 로즈 제품 사양 기준이에요.' },
        { term: '플로이드 로즈 스페셜 렐릭', desc: '305mm (12인치). 7현 스페셜은 406mm (16인치)예요.' },
        { term: '샬러 락마이스터', desc: '254·305·356·406mm (10·12·14·16인치) 중 주문할 때 골라요.' },
        { term: '펜더 아메리칸 프로페셔널 재규어·재즈마스터 브릿지', desc: '184mm (7.25인치)용과 241mm (9.5인치)용이 따로 있어요. 184mm용은 새들 높이 조절이 안 돼요. 내 넥에 맞는 것을 골라요.' },
      ],
      caution: '아이바니즈 엣지 계열과 고토 510은 제조사가 곡률을 따로 밝히지 않았어요. 바꾸기 전에 내 지판을 직접 재 보세요.',
    },
    {
      heading: '새들마다 높이를 맞추는 브릿지',
      bullets: [
        '펜더 빈티지 6새들 트레몰로, 2점 지지 트레몰로',
        'PRS 트레몰로, 윌킨슨, 힙샷',
        '빈티지 재즈마스터·재규어 브릿지 (새들마다 작은 나사 2개)',
        '펜더·ESP 베이스 브릿지 (새들마다 높이 나사 2개)',
        '텔레캐스터 3새들: 새들 하나에 줄 두 개가 올라가서 곡률을 대략만 맞출 수 있어요.',
        '더블락킹 트레몰로(플로이드 로즈 등): 새들 아래에 얇은 받침(심)을 넣어 맞춰요. 가운데 새들에 넣으면 더 둥글게, 바깥 새들에 넣으면 더 평평하게 돼요.',
      ],
    },
    {
      heading: '새들 곡률 맞추는 법',
      bullets: [
        '줄을 풀고 레디어스 게이지를 지판에 대 보면서 꼭 맞는 곡률을 찾아요.',
        '튜닝하고, 1번 줄과 6번 줄 새들부터 원하는 줄 높이로 맞춰요.',
        '홈이 없는 레디어스 게이지를 새들 바로 앞, 줄 아래에 넣어요.',
        '가운데 줄 새들을 올리거나 내려서 각 줄이 게이지에 살짝 닿게 해요.',
        '다시 튜닝하고 줄 높이를 확인한 뒤, 인토네이션을 마지막에 맞춰요.',
      ],
      tip: '지판보다 아주 조금 평평하게 맞추는 사람도 있어요. 예를 들어 184mm (7.25인치) 지판에 190mm (7.5인치) 정도. 펜더는 지판 곡률에 따라 권장 줄 높이도 달리 정해요: 184mm (7.25인치)는 저음 2.0mm·고음 1.6mm, 241~305mm (9.5~12인치)는 양쪽 1.6mm, 381~432mm (15~17인치)는 저음 1.6mm·고음 1.2mm (17프렛 기준).',
    },
  ],
  sources: [
    W('What is fingerboard radius — Fender', 'https://www.fender.com/articles/setup/what-is-fingerboard-radius'),
    W('What is radius — Seymour Duncan', 'https://www.seymourduncan.com/blog/the-tone-garage/what-is-radius/'),
    W('How to set string radius — Guitar.com', 'https://guitar.com/guides/diy-workshop/how-to-set-string-radius/'),
    W('Saddle height adjustments — Floyd Rose', 'https://www.floydrose.com/blogs/tech-talk/saddle-height-adjustments'),
    W('Floyd Rose Original — Floyd Rose', 'https://www.floydrose.com/collections/all/products/frtol'),
    W('LockMeister — Schaller', 'https://schaller.info/en/lockmeister-6/1301?c=51'),
    W('Gibson ABR-1 — StewMac', 'https://www.stewmac.com/parts-and-hardware/all-hardware-and-parts-by-instrument/electric-guitar-parts/electric-guitar-bridges-and-tailpieces/tune-o-matic-bridges/gibson-accessories-abr-1-tune-o-matic-bridge/'),
    W('What are factory setup specs — Fender', 'https://support.fender.com/hc/en-us/articles/42507226762651-What-are-factory-setup-specs'),
    W('ESP owner’s manual', 'https://dk1xgl0d43mu1.cloudfront.net/user_files/esp/site_assets/000/000/436/original.pdf'),
    W('RG550 — Ibanez', 'https://www.ibanez.com/usa/products/detail/rg550_00_04.html'),
  ],
};

const multimeter: Article = {
  id: 'multimeter',
  icon: '🔌',
  title: '멀티미터 기호 읽는 법',
  summary: '멀티미터는 다이얼을 돌려 무엇을 잴지 고르는 도구예요. 다이얼과 화면의 기호만 알면, 기타에서는 저항(Ω)과 통하는지(삐 소리) 두 가지면 충분해요.',
  sections: [
    {
      heading: '다이얼 기호',
      image: 'multimeter',
      items: [
        { term: 'V~ (물결)', desc: '교류 전압. 콘센트 같은 전기예요. 기타 작업에서는 쓸 일이 없어요.' },
        { term: 'V와 실선·점선', desc: '직류 전압. 액티브 픽업의 9V 배터리가 얼마나 남았는지 잴 때 써요.' },
        { term: 'mV', desc: '아주 작은 전압(1/1000V). 기타 작업에서는 거의 안 써요.' },
        { term: 'Ω (옴)', desc: '저항. 픽업 코일과 포트를 잴 때 써요. k는 1,000, M은 1,000,000이라서 6.2kΩ은 6,200Ω이에요.' },
        { term: '))) 또는 스피커 모양', desc: '통하는지 검사(도통). 두 지점이 이어져 있으면 “삐” 소리가 나요. 끊긴 선이나 납땜을 찾을 때 써요.' },
        { term: '→| (화살표와 막대)', desc: '다이오드 검사. 기타에는 거의 쓰지 않아요.' },
        { term: 'A, mA, μA', desc: '전류. 기타 작업에서는 쓰지 않아요. 이 자리에 두고 다른 것을 재면 멀티미터나 기타가 상할 수 있어요.' },
        { term: 'F, Hz', desc: '콘덴서 용량과 주파수. 있는 제품도 있고 없는 제품도 있어요.' },
      ],
    },
    {
      heading: '리드선 꽂는 곳',
      items: [
        { term: 'COM', desc: '검은 리드선. 무엇을 재든 여기에 꽂아요.' },
        { term: 'VΩ', desc: '빨간 리드선. 전압, 저항, 통하는지 검사는 여기에 꽂아요.' },
        { term: '10A, mA', desc: '전류를 잴 때만 쓰는 구멍이에요. 기타 작업에서는 빨간 리드선을 여기에 꽂지 마세요.' },
      ],
      caution: '빨간 리드선은 다이얼에서 고른 것에 맞는 구멍에 꽂아야 해요. 잘못 꽂으면 멀티미터와 기타, 사람 모두 위험할 수 있어요.',
    },
    {
      heading: '화면 표시와 버튼',
      items: [
        { term: 'OL', desc: '리드선을 아무 데도 대지 않았거나, 선이 끊겼거나, 재려는 값이 너무 커서 읽을 수 없을 때 나와요. 저항을 잴 때 OL이면 그 사이가 끊긴 거예요.' },
        { term: 'AUTO', desc: '자동으로 알맞은 범위를 골라 줘요. 처음에는 이 상태로 쓰면 편해요.' },
        { term: 'RANGE', desc: '범위를 직접 고르는 버튼이에요. 2초쯤 누르면 다시 AUTO로 돌아가는 제품이 많아요.' },
        { term: 'HOLD', desc: '지금 값을 화면에 붙잡아 둬요. 손이 모자랄 때 편해요.' },
        { term: '배터리 모양', desc: '멀티미터 배터리가 약해요. 값이 틀리게 나올 수 있으니 바꿔요.' },
        { term: '−', desc: '리드선을 반대로 댔다는 뜻이에요. 배터리 전압을 잴 때 숫자 앞에 나오면 빨강·검정을 바꿔 대면 돼요.' },
        { term: '200, 2k, 20k, 2M', desc: '다이얼에 숫자가 적힌 수동 멀티미터예요. 그 숫자까지 잴 수 있다는 뜻이라, 재려는 값보다 조금 큰 칸에 맞춰요.' },
        { term: 'CAT II, CAT III', desc: '어떤 곳의 전기까지 안전하게 잴 수 있는지 나타내는 등급이에요. 기타만 잰다면 크게 신경 쓰지 않아도 돼요.' },
      ],
    },
    {
      heading: '기타에서 쓰는 법',
      bullets: [
        '저항과 통하는지 검사는 꼭 전기가 흐르지 않을 때 해요. 액티브 기타는 배터리를 빼고, 케이블도 뽑아요.',
        '픽업 저항: 다이얼을 Ω에 두고, 픽업의 두 선(보통 검정·흰색)에 리드선을 대요. 접지선은 빼고 재요. 디마지오는 1~20kΩ 사이가 나와야 정상이라고 해요.',
        '저항을 잴 때 손가락으로 리드선 끝을 잡지 마세요. 몸의 저항이 섞여요.',
        '픽업 저항은 온도에 따라 조금 달라져요. 따뜻하면 조금 높게 나와요.',
        '저항값은 픽업이 제대로 감겼는지 확인하는 숫자예요. 소리나 출력을 그대로 말해 주지는 않아요.',
        '액티브 픽업은 회로가 들어 있어서 저항이 제대로 나오지 않아요. 배터리 전압을 재는 쪽이 쓸모 있어요.',
        '포트: 양쪽 끝 단자 사이를 재면 포트 전체 값(예: 250k, 500k)이 나와요. 회로에 붙은 채로 재면 다른 부품 때문에 값이 다르게 나올 수 있어요.',
        '끊긴 선 찾기: 통하는지 검사에 두고 선의 양 끝에 대요. 삐 소리가 안 나면 그 사이가 끊긴 거예요.',
      ],
    },
  ],
  sources: [
    W('Multimeter symbols, buttons, dials and display — Fluke', 'https://www.fluke.com/en-us/learn/blog/digital-multimeters/multimeter-dial-button-jacks-display'),
    W('How to measure resistance — Fluke', 'https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-measure-resistance'),
    W('How to test for continuity — Fluke', 'https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-test-for-continuity'),
    W('Multimeter safety guide — Fluke', 'https://www.fluke.com/en-us/learn/blog/safety/multimeter-guide'),
    W('How can I measure the DC resistance of a pickup — Seymour Duncan', 'https://seymourduncan.zendesk.com/hc/en-us/articles/360036534074-How-Can-I-Measure-the-DC-Resistance-of-a-Pickup'),
    W('What setting do you use to check a pickup — Seymour Duncan', 'https://seymourduncan.zendesk.com/hc/en-us/articles/360036127753-What-Setting-Do-You-Use-to-Check-a-Pickup-with-a-Volt-Ohm-Meter'),
    W('FAQ — DiMarzio', 'https://www.dimarzio.com/faq'),
  ],
};

const pots: Article = {
  id: 'potentiometers',
  icon: '🎛️',
  title: '포텐쇼미터 (볼륨·톤 노브)',
  summary: '볼륨과 톤 노브 아래에 달린 부품이 포텐쇼미터(줄여서 포트)예요. 겉모양은 비슷해도 속 구조에 따라 하는 일이 달라요. 왜 이런 모양들이 생겼는지 알면 노브가 지직거리거나 소리가 답답할 때 원인을 짐작할 수 있어요.',
  sections: [
    {
      heading: '기본 구조',
      image: 'pot-structure',
      paragraphs: [
        '안에는 한 바퀴가 조금 안 되는 말굽 모양의 저항 트랙과, 그 위를 미끄러지는 와이퍼가 있어요. 단자는 세 개로, 양쪽 끝 단자는 트랙의 양 끝에, 가운데 단자는 와이퍼에 연결돼요.',
        '볼륨으로 쓸 때는 끝 단자 하나에 픽업 신호, 가운데 단자는 잭(출력)으로, 나머지 끝 단자는 접지에 연결해요. 노브를 돌리면 와이퍼가 움직이면서 신호 중 얼마를 접지로 흘려 보낼지가 바뀝니다.',
      ],
    },
    {
      heading: '트랙 재질과 "지직" 소리',
      items: [
        { term: '카본', desc: '기타용 포트 대부분이 이 재질이에요. 싸고 소리가 좋지만, 쓸수록 닳고 먼지와 산화로 잡음이 생겨요.' },
        { term: '컨덕티브 플라스틱', desc: '돌리는 느낌이 가장 매끄럽고 수명이 길며 잡음이 적어요. 값이 비싸요.' },
        { term: '서멧', desc: '세라믹과 금속을 섞은 재질. 안정적이라 작은 조정용 부품에 많이 써요.' },
      ],
      paragraphs: [
        '노브를 돌릴 때 나는 "지직" 소리는 와이퍼와 트랙 사이의 먼지나 산화 때문이에요. 먼저 노브를 빠르게 여러 번 돌려 보고, 잡음이 줄면 케이스 구멍으로 접점 부활제를 한 번만 뿌려요. 그래도 계속 긁히거나 딸깍거리면 트랙이 닳은 것이니 교체하세요.',
      ],
      caution: '접점 부활제는 도장 면에 묻지 않게 주변을 천으로 가리고 뿌리세요. WD-40 같은 일반 윤활제는 끈적한 막을 남기니 쓰지 마세요.',
    },
    {
      heading: '커브: 돌리는 양과 소리의 관계',
      items: [
        { term: '오디오(로그) 커브 · A', desc: '귀는 소리 크기를 비율로 느껴서, 저항이 고르게 변하면 처음에만 확 줄어드는 것처럼 들려요. 오디오 커브는 이걸 보정해 서서히 줄어들게 만든 거예요. 볼륨에 주로 씁니다.' },
        { term: '리니어 커브 · B', desc: '돌린 만큼 저항이 고르게 변해요. 볼륨에 쓰면 스위치처럼 느껴질 수 있어 주로 톤이나 블렌드에 써요.' },
        { term: '리버스 오디오 · C', desc: 'A 커브를 거꾸로 뒤집은 것. 밸런스 조절이나 왼손잡이 기타에 쓰기도 해요.' },
      ],
      paragraphs: [
        '오디오 커브는 "가운데에서 전체 저항의 몇 %"로 표시해요. 흔한 10% 커브는 아래쪽에서 소리가 급하게 떨어지는 느낌이 있어서, 기타에는 더 완만한 커브를 좋아하는 사람도 많아요. 값싼 오디오 포트는 진짜 로그 곡선 대신 저항이 다른 두 직선 구간을 이어 붙여 흉내 내기도 해요.',
      ],
      caution: '포트에 찍힌 A·B 표기는 나라마다 뜻이 달라요. 미국·아시아 부품은 보통 A = 오디오, B = 리니어지만 유럽 부품은 반대인 경우가 있어요. 살 때 "audio/log", "linear" 표기를 확인하세요.',
    },
    {
      heading: '저항값 (250k, 500k, 1M, 25k)',
      paragraphs: [
        '포트도 픽업에 걸리는 짐(부하)이에요. 저항값이 클수록 고음이 접지로 덜 새어 나가 소리가 밝고, 픽업 특유의 고음 봉우리(공진 피크)도 더 뚜렷하게 남아요. 그래서 원래 밝은 싱글코일에는 250k, 어두운 편인 험버커에는 500k를 많이 쓰고, 재즈마스터처럼 1M을 쓰는 기타도 있어요. 액티브 픽업은 25k를 씁니다.',
        '이 조합은 초창기 펜더(250k)와 깁슨(500k)의 관행에서 굳어진 것이라, 섞어 써도 고장 나지 않아요. 싱글코일 기타가 너무 쨍하면 250k, 험버커 기타가 답답하면 500k 이상을 시험해 보는 식으로 취향대로 고르면 돼요.',
      ],
    },
    {
      heading: '톤 노브와 콘덴서',
      paragraphs: [
        '톤 노브는 포트에 콘덴서를 이어서 고음만 골라 접지로 흘려 보내는 장치예요. 콘덴서 용량이 클수록 톤을 내렸을 때 더 어둡고 먹먹해집니다. 0.022µF와 0.047µF가 가장 흔하고, 더 작은 값을 쓰면 톤을 끝까지 내려도 덜 먹먹해요.',
        '콘덴서는 종류(오일 페이퍼, 필름 등)보다 용량이 소리를 훨씬 크게 바꿔요. 패시브 기타 회로에서는 콘덴서의 내압 표기도 상관없어요.',
      ],
    },
    {
      heading: '여러 가지 포트와 그렇게 생긴 이유',
      image: 'pot-types',
      items: [
        { term: '듀얼 갱 (2단)', desc: '트랙 두 개를 한 축에 쌓아 같이 돌아가게 한 것. 노브 하나로 두 회로를 동시에 조절해야 할 때 써요. 블렌드 포트가 대표적이에요.' },
        { term: '동심 포트 (겹노브)', desc: '안쪽 축과 바깥쪽 대롱 축이 따로 돌아가며 각자 아래층·위층 트랙을 움직여요. 노브 하나 자리에 볼륨과 톤 두 개를 넣으려고 생겼어요. 1960년 초기 재즈 베이스가 픽업마다 겹노브 하나씩(볼륨+톤)을 썼어요.' },
        { term: '푸시풀 포트', desc: '포트 아래에 작은 스위치(DPDT)가 붙어 있어 노브를 당기면 회로가 바뀌어요. 바디에 구멍을 새로 뚫지 않고 코일 스플릿, 직렬·병렬 전환 같은 기능을 넣으려고 생겼어요.' },
        { term: '푸시푸시 포트', desc: '노브를 눌렀다 떼면 딸깍 걸리고, 다시 누르면 풀려요. 하는 일은 푸시풀과 같지만 당기기 어려운 낮은 노브에서 편하고, 전용 노브가 필요해요.' },
        { term: '노로드 포트', desc: '10에서 딸깍 걸리면 트랙 한쪽이 완전히 끊겨 톤 회로가 픽업에 아무 짐도 주지 않아요. 톤을 끝까지 올렸을 때 조금 더 밝고 커져요.' },
        { term: '센터 디텐트(센터 클릭) 포트', desc: '디텐트는 "걸림"이라는 뜻이에요. 가운데에서 딸깍 걸리게 만들어, 블렌드·밸런스처럼 "가운데가 기준"인 노브를 보지 않고도 정확히 가운데에 맞출 수 있어요. 액티브 베이스의 EQ 노브(가운데가 0)에도 많이 써요.' },
        { term: '미니 포트', desc: '지름 16~17mm 정도로 작아요. 전기적으로는 같고, 공간이 좁은 기타에 들어가요.' },
        { term: '축 모양과 길이', desc: '홈 파인 스플릿 축은 끼우는 노브, 매끈한 솔리드 축은 나사 고정 노브. 두꺼운 탑에 박는 레스폴 계열은 긴 축, 픽가드에 다는 스트랫·텔레는 짧은 축이에요. 소리 차이는 없어요.' },
      ],
    },
    {
      heading: '블렌드 포트와 밸런스 포트',
      image: 'pot-blend',
      paragraphs: [
        '블렌드 포트는 픽업 두 개를 노브 하나로 섞으려고 만든 듀얼 갱 포트예요. 두 트랙이 각각 반쪽만 저항이고 나머지 반쪽은 저항이 없어서, 가운데(딸깍)에서는 두 픽업 모두 최대이고 한쪽으로 돌릴수록 반대쪽 픽업만 줄어들어요. 이런 트랙을 M·N 커브라고 불러요.',
        '재즈 베이스 등에서 쓰는 밸런스 포트는 비슷해 보이지만 두 볼륨 트랙을 서로 반대로 움직이는 방식이라, 가운데에서 두 픽업이 최대보다 약간 작게 나오기도 해요.',
      ],
    },
    {
      heading: '트레블 블리드',
      paragraphs: ['볼륨을 줄이면 고음이 먼저 죽어 답답해지는데, 볼륨 포트의 입력과 출력 단자 사이에 작은 콘덴서(필요하면 저항도 함께)를 달면 줄여도 고음이 남아요. 케이블이 길거나 볼륨을 자주 줄여 쓰는 사람에게 좋아요.'],
      tip: '포트를 교체할 때는 저항값, 커브, 축 종류, 축 길이 네 가지를 원래 부품과 맞추면 실패가 없어요.',
    },
  ],
  sources: [
    W('Potentiometer — Wikipedia', 'https://en.wikipedia.org/wiki/Potentiometer'),
    W('Guitar wiring — Wikipedia', 'https://en.wikipedia.org/wiki/Guitar_wiring'),
    W('Taper Tricks — Premier Guitar', 'https://www.premierguitar.com/taper-tricks'),
    W('The Log and Short of Tapers — Premier Guitar', 'https://www.premierguitar.com/the-log-and-short-of-tapers'),
    W('What Can I Do About Scratchy Pots? — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/what-can-i-do-about-scratchy-pots'),
    W('How to Find the Right Pots for Your Guitars — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/how-to-find-the-right-pots-for-your-guitars'),
    W('Should I use 250K or 500K controls? — DiMarzio', 'https://www.dimarzio.com/node/1752'),
    W('Auditioning Tone Capacitors — Premier Guitar', 'https://www.premierguitar.com/diy/mod-garage/guitar-capacitor-values'),
    W('3 Popular Treble Bleed Mods — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/3-popular-treble-bleed-mods-what-you-need-to-know'),
    W('PDB18 datasheet — Bourns', 'https://www.bourns.com/docs/Product-Datasheets/PDB18.pdf'),
    W('Fender Jazz Bass — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Jazz_Bass'),
  ],
};

const selectors: Article = {
  id: 'selectors',
  icon: '🔀',
  title: '픽업 셀렉터',
  summary: '셀렉터는 어느 픽업의 신호를 잭으로 보낼지 고르는 스위치예요. 블레이드와 토글은 생김새만큼 속 구조도 달라요. 구조를 알면 왜 어떤 조합은 되고 어떤 조합은 안 되는지 이해할 수 있어요.',
  sections: [
    {
      heading: '토글 스위치 (레스폴 타입 3단)',
      image: 'toggle-switch',
      paragraphs: [
        '위로 올리면 넥, 가운데면 두 픽업 함께, 아래로 내리면 브릿지예요. 속은 픽업마다 하나씩, 켜고 끄는 스위치 두 개가 나란히 붙어 있는 구조예요. 판 스프링 접점이 가운데 접점에 닿아 있다가, 레버를 한쪽으로 젖히면 반대쪽 판을 밀어 떼어내요. 가운데에서는 둘 다 닿아 있어서 두 픽업이 병렬로 함께 나와요.',
        '접점이 드러나 있는 구조라 먼지가 끼면 특정 위치에서 소리가 끊기거나 지직거려요. 판 스프링의 탄력이 약해져도 그래요.',
      ],
    },
    {
      heading: '블레이드 스위치 (스트랫·텔레 타입)',
      image: 'blade-switch',
      paragraphs: [
        '레버를 앞뒤로 움직이면 안쪽의 접점 막대가 한 줄로 늘어선 접점들 위를 미끄러져요. 스트랫용 5단은 같은 구조가 두 층(A, B)으로 되어 있고, 층마다 픽업 접점 세 개와 공통 출력 하나, 모두 네 개의 단자가 있어요.',
        '접점 막대는 이웃한 두 접점에 동시에 닿을 만큼 넓어요. 그래서 2·4번에서는 두 픽업이 함께 연결돼요. 원래 스트랫은 3단이었는데, 연주자들이 레버를 중간에 걸쳐 두 픽업 소리를 내다가 성냥개비를 끼워 고정하기까지 했어요. 펜더는 1977년에 중간 위치에도 딸깍 걸리는 5단을 표준으로 만들었어요.',
      ],
    },
    {
      heading: '블레이드와 토글, 무엇이 다를까',
      items: [
        { term: '움직임', desc: '블레이드는 앞뒤로 미끄러지고, 토글은 레버를 젖혀요. 블레이드는 위치를 더 많이 만들 수 있고, 토글은 연주 중 빠르게 넥↔브릿지를 오가기 좋아요.' },
        { term: '구조', desc: '블레이드는 미끄러지는 접점 막대가 순서대로 접점을 지나가요. 그래서 "이웃한" 픽업끼리만 함께 켤 수 있어요. 토글은 픽업마다 따로 켜고 끄는 스위치라 두 픽업 기타에 딱 맞아요.' },
        { term: '안 되는 조합', desc: '일반 5단 블레이드는 넥+브릿지, 세 픽업 모두를 만들 수 없어요. 접점이 순서대로 늘어서 있어서 떨어진 둘을 동시에 잡을 수 없기 때문이에요.' },
      ],
    },
    {
      heading: '2·4번이 조용한 이유',
      image: 'switch-5way',
      paragraphs: [
        '요즘 스트랫은 미들 픽업만 코일을 반대로 감고 자석 방향도 뒤집어 두는 경우가 많아요. 이 픽업이 다른 픽업과 함께 켜지면 줄 소리는 더해지고 잡음은 지워져요. 2·4번의 독특한 "꽥" 하는 소리는 줄의 서로 다른 지점을 읽는 두 픽업이 섞여서 나요.',
      ],
    },
    {
      heading: '더 많은 조합을 원할 때',
      items: [
        { term: '슈퍼 스위치', desc: '겉은 5단 블레이드와 같지만 층이 4개이고, 층마다 다섯 위치 각각에 따로 접점이 있어요(4극 5단). 위치마다 원하는 대로 배선할 수 있어서, 코일 스플릿·직렬·병렬·역위상을 위치별로 정할 수 있어요. 미니 토글이나 푸시풀을 여러 개 다는 대신 스위치 하나로 해결하려고 생겼어요. 덩치가 커서 공간이 더 필요해요.' },
        { term: '메가 스위치', desc: '독일 샬러가 1981년부터 만든 기판식 스위치. 일반 스위치로는 불가능한 코일 조합, 예를 들어 험버커-싱글-험버커 배치에서 특정 위치만 험버커를 쪼개 쓰는 배선을 위해 여러 종류가 나와 있어요.' },
        { term: '로터리 스위치', desc: '노브를 돌려 위치를 고르는 방식. 험버커 두 개로 "넥 / 바깥 코일 병렬 / 바깥 코일 직렬 / 안쪽 코일 병렬 / 브릿지"처럼 블레이드로는 못 만드는 다섯 소리를 낼 수 있어요. 깊이가 꽤 필요해요.' },
        { term: '7가지 소리 개조', desc: '스트랫에 푸시풀이나 작은 스위치를 하나 더 달아 넥 픽업을 따로 켤 수 있게 하면 넥+브릿지, 세 픽업 모두까지 7가지가 돼요.' },
        { term: '미니 토글', desc: '작은 똑딱이 스위치. 코일 스플릿이나 위상 전환 같은 보조 기능에 주로 써요.' },
      ],
    },
    {
      heading: '배선에 따라 달라지는 소리',
      items: [
        { term: '직렬', desc: '두 코일을 이어 붙인 것. 두툼하고 출력이 커요. 험버커의 기본 연결이에요.' },
        { term: '병렬', desc: '두 코일을 나란히 연결. 더 밝고 출력이 작지만 험버커라면 잡음은 여전히 지워져요.' },
        { term: '코일 스플릿', desc: '험버커의 코일 하나만 쓰기. 밝고 가벼워지지만 잡음을 지우는 효과는 사라져요.' },
        { term: '코일 탭', desc: '코일을 감다가 중간에서 선을 하나 더 빼 두고, 그 지점까지만 쓰기. 같은 코일에서 출력이 낮은 소리를 얻어요. 스플릿과 다른 거예요.' },
        { term: '역위상', desc: '두 픽업 중 하나의 연결을 뒤집은 것. 얇고 콧소리 같은 독특한 소리가 나요.' },
      ],
      tip: '스위치를 바꾸기 전에 어느 위치에서 문제가 생기는지 먼저 적어 두세요. 한 위치에서만 소리가 안 나면 스위치, 모든 위치에서 안 나면 잭이나 볼륨 쪽일 가능성이 커요.',
    },
  ],
  sources: [
    W('Introduction to 3-Way Toggle Switches — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/introduction-to-3-way-toggle-switches'),
    W('5 Way Strat Switch Explained, Part 1 — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/5-way-strat-switch-explained-part-1'),
    W('5 Way Strat Switch Explained, Part 2 — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/5-way-strat-switch-explained-part-2-standard-strat-wiring'),
    W('The Anatomy of the Stratocaster 5-Way Switch — Premier Guitar', 'https://www.premierguitar.com/gear/the-anatomy-of-the-stratocaster-5-way-switch'),
    W('Introducing Fender’s 5-Way Super Switch — Premier Guitar', 'https://www.premierguitar.com/gear/introducing-fenders-5-way-super-switch'),
    W('The ABCs of Guitar Switches — Premier Guitar', 'https://www.premierguitar.com/gear/the-abcs-of-guitar-switches'),
    W('Megaswitches — Schaller', 'https://schaller.info/en/megaswitches'),
    W('A PRS-Style Pickup Selector — Premier Guitar', 'https://www.premierguitar.com/diy/mod-garage/mod-garage-a-prs-style-pickup-selector-for-dual-humbucker-guitars'),
    W('Stratocaster with Individual On/Off Switches — Premier Guitar', 'https://www.premierguitar.com/gear/stratocaster-with-individual-on-off-switches'),
    W('Fender Stratocaster — Wikipedia', 'https://en.wikipedia.org/wiki/Fender_Stratocaster'),
    W('Guitar wiring — Wikipedia', 'https://en.wikipedia.org/wiki/Guitar_wiring'),
    W('RWRP — Premier Guitar', 'https://www.premierguitar.com/rwrp'),
  ],
};

const pickups: Article = {
  id: 'pickups',
  icon: '🧲',
  title: '픽업',
  summary: '픽업은 자석과 코일로 쇠줄의 떨림을 전기 신호로 바꾸는 부품이에요. 마이크처럼 공기 소리를 듣는 게 아니라 줄의 움직임을 읽어요. 스펙 표에 적힌 숫자들이 무엇을 뜻하고 귀에는 어떻게 들리는지까지 정리했어요.',
  sections: [
    {
      heading: '원리',
      paragraphs: [
        '자석이 쇠줄을 자석으로 만들고, 그 줄이 떨리면 주변 자기장이 흔들려요. 자석 둘레에 감긴 가는 구리선(코일)은 이 흔들림을 전기 신호로 바꿔요. 코일은 보통 수천 바퀴 감겨 있어요.',
      ],
    },
    {
      heading: '싱글코일의 생김새',
      image: 'pickup-single-views',
      paragraphs: [
        '펜더 계열 싱글코일은 줄마다 하나씩 있는 알니코 자석 막대가 그대로 폴피스예요. 위·아래 판 사이에 막대를 꽂고, 그 둘레에 코일을 감아요. 폭이 좁아서 줄의 아주 짧은 구간만 읽기 때문에 밝고 또렷한 소리가 나요.',
      ],
    },
    {
      heading: '싱글코일이 "지~" 하는 이유',
      paragraphs: [
        '코일은 줄의 떨림뿐 아니라 주변의 모든 흔들리는 자기장을 읽어요. 전기 배선, 변압기, 형광등, 모니터에서는 가정용 전기의 주기(한국은 1초에 60번, 60Hz)대로 출렁이는 자기장이 나오는데, 코일이 이걸 안테나처럼 받아서 "지~" 하는 험이 돼요. 모니터 앞에서는 줄 소리만큼 커지기도 해요.',
        '이 험은 자기장 때문이라 쉴딩(구리 테이프, 도전 페인트)으로는 없어지지 않아요. 쉴딩이 막는 건 배선이 안테나처럼 받는 "치직" 하는 정전기성 잡음이에요. 몸을 돌리면 험이 커졌다 작아지는 것도 코일에 방향이 있어서 그래요.',
      ],
    },
    {
      heading: '험버커는 어떻게 험을 지웠을까',
      image: 'pickup-humbucker-views',
      paragraphs: [
        '1955년 깁슨의 세스 러버가 만든 험버커는 코일 두 개를 반대 방향으로 감고, 아래 막대 자석으로 두 코일의 자석 극도 반대로 만들었어요. 바깥에서 들어오는 험은 두 코일에 똑같이 들어오는데 감은 방향이 반대라 서로 지워져요. 줄 소리는 자석 극까지 반대라 방향이 한 번 더 뒤집혀서 오히려 더해져요.',
        '특허 출원 중이던 시절 픽업 밑에 "Patent Applied For"라고 붙어 있어서 초기 험버커를 PAF라고 불러요. 코일 두 개가 줄의 넓은 구간을 읽어서 싱글코일보다 두툼하고 어두운 소리가 나요.',
      ],
    },
    {
      heading: '험이 지워지는 모습',
      image: 'hum-cancel',
      paragraphs: ['스트랫 2·4번이 조용한 것도, J 베이스에서 두 픽업을 모두 올리면 조용해지는 것도 같은 원리예요. 한쪽 픽업을 반대로 감아 두었기 때문이에요.'],
    },
    {
      heading: '싱글코일 크기의 잡음 없는 픽업',
      image: 'pickup-stacked-rail',
      items: [
        { term: '스택형', desc: '코일 두 개를 위아래로 쌓은 것. 자석은 위 코일에만 있어서 줄 소리는 싱글코일처럼 위 코일이 읽고, 아래 코일은 반대로 감겨 험만 받아 지워요. 싱글코일 자리에 그대로 들어가고 겉모습도 같아요. 다만 두 코일이 서로 영향을 주어 고음의 반짝임이 조금 줄기 쉬워서, 최신 제품은 두 코일 사이를 가리거나 아래 코일을 작게 만들어 이를 줄여요. 저항값은 높게 나오지만 출력은 높지 않은 게 보통이에요.' },
        { term: '레일형 (싱글 사이즈 험버커)', desc: '가는 코일 두 개를 나란히 붙여 싱글코일 크기에 넣은 작은 험버커. 줄의 위쪽에 막대 모양 레일이 두 줄 보여요. 스트랫 브릿지 자리에 험버커 소리를 넣고 싶을 때 써요. 출력이 크고 두툼하지만 싱글코일의 시원하게 트인 느낌은 덜해요.' },
        { term: '더미 코일', desc: '자석 없는 코일을 따로 달아 험만 받아서 지우는 방식. 픽업 자체는 그대로 두고 잡음만 줄여요.' },
      ],
    },
    {
      heading: '그 밖의 픽업',
      items: [
        { term: 'P-90', desc: '넓적한 코일 하나 아래에 막대 자석 두 개, 그 위로 높이 조절 나사 폴피스. 싱글코일이라 험은 있지만 소리는 싱글코일과 험버커 사이로 굵어요.' },
        { term: '미니 험버커', desc: '험버커를 작게 만든 것. 일반 험버커보다 밝아요.' },
        { term: '액티브 픽업', desc: '출력이 낮은 코일에 작은 앰프를 붙이고 9V 배터리로 움직여요. 잡음이 적고 긴 케이블에서도 고음이 덜 죽어요. 배터리가 다 되면 소리가 나지 않고, 잭에 케이블이 꽂혀 있는 동안 배터리가 닳아요.' },
        { term: '피에조', desc: '자석 대신 압전 소자가 새들의 진동을 직접 읽어요. 어쿠스틱 같은 소리를 낼 때 쓰고 보통 프리앰프가 함께 들어가요.' },
      ],
    },
    {
      heading: '스펙 표의 숫자 읽기',
      paragraphs: ['픽업 설명에 자주 나오는 네 가지 숫자예요. 서로 얽혀 있어서 하나만 보고 소리를 판단하면 틀리기 쉬워요.'],
      items: [
        { term: '직류 저항 (DCR, kΩ)', desc: '코일 구리선의 저항. 선이 길수록, 가늘수록 커져요. 같은 저항값이라도 굵은 선을 많이 감았는지, 가는 선을 적게 감았는지에 따라 소리가 전혀 달라요. 기타 신호는 교류라 이 숫자로 소리를 알 수는 없고, 코일이 끊겼는지(무한대) 확인하는 데 가장 쓸모 있어요. 대부분 5~20kΩ 사이예요.' },
        { term: '인덕턴스 (H, 헨리)', desc: '코일이 얼마나 "전자석다운지"를 나타내요. 감은 수의 제곱에 비례해서 늘고, 코일 안에 쇠(스틸 폴피스)가 있으면 더 커져요. 클수록 저음과 중음이 두툼하고 출력이 커지며, 작을수록 고음이 시원해요. 대략 스트랫 싱글 2~2.5H, PAF 계열 3~4.5H, P-90 5~7H, 출력 큰 험버커 8H 이상이에요.' },
        { term: '공진 피크 (kHz)', desc: '픽업은 어느 주파수에서 소리가 툭 솟았다가 그 위는 급하게 깎여요. 이 봉우리가 픽업 "음색의 얼굴"이에요. 인덕턴스가 클수록, 케이블이 길수록 봉우리가 낮은 쪽으로 내려가요. 케이블을 꽂은 상태에서 싱글코일은 보통 3~5kHz로 쨍하고 또렷하게, PAF 계열 험버커는 2~2.5kHz로 노래하듯 부드럽게 들려요. 1kHz 아래로 내려가면 답답하게 들려요.' },
        { term: '봉우리 높이 (Q)', desc: '봉우리가 얼마나 뾰족한지. 포트 저항값이 클수록(500k, 1M) 뾰족해져 반짝이고, 작을수록(250k) 납작해져 부드러워요. 금속 커버, 특히 황동 커버는 봉우리를 눌러 조금 어둡게 만들어요. 볼륨을 줄여도 봉우리가 사라져 답답해져요.' },
        { term: '출력 (mV)', desc: '같은 줄 움직임에서 나오는 전압. 감은 수, 자석 세기, 줄과의 거리가 정해요. 같은 코일이라도 자석만 바꿔 출력이 두 배 넘게 차이 나기도 해요. 출력이 크면 앰프를 더 세게 밀어 쉽게 찌그러지고, 작으면 깨끗하고 다이내믹해요.' },
      ],
    },
    {
      heading: '그래프로 보면',
      image: 'resonant-peak',
      paragraphs: [
        '봉우리 아래쪽 소리는 거의 그대로 나오고, 봉우리 근처가 강조되며, 그 위는 줄어들어요. 그래서 "코일을 많이 감은 픽업은 두툼하다", "케이블이 길면 답답하다", "500k 포트가 더 밝다"는 말이 모두 이 봉우리가 움직이는 이야기예요.',
      ],
      tip: '스펙 비교가 어렵다면 제조사가 밝힌 출력(mV)과 공진 피크, 인덕턴스를 함께 보세요. 저항값(kΩ)만으로 고르면 실패하기 쉬워요.',
    },
    {
      heading: '자석 종류',
      items: [
        { term: '알니코 2·3', desc: '부드럽고 따뜻한 빈티지 소리로 알려져 있어요.' },
        { term: '알니코 5', desc: '밝고 단단하며 펀치감 있는 소리. 가장 흔해요.' },
        { term: '세라믹', desc: '출력이 크고 날카로운 편. 하이게인 픽업에 많이 써요.' },
      ],
      caution: '자석별 소리는 제조사들의 일반적인 설명이에요. 자석은 픽업이라는 시스템의 한 부분일 뿐이라 "알니코 2 소리"가 따로 있는 건 아니라는 반론도 있어요.',
    },
    {
      heading: '폴피스 간격은 소리에 중요할까',
      paragraphs: [
        '험버커는 양 끝 폴피스 사이가 약 49mm인 일반형과, 줄 간격이 넓은 트레몰로 브릿지용으로 약 53mm인 넓은 간격형이 있어요.',
        '제조사는 줄과 폴피스를 맞추라고 권하지만, 자석의 자기장은 폴피스 하나보다 훨씬 넓게 퍼져 있어요. 그래서 줄이 폴피스 중심에서 몇 mm 벗어나도 소리가 크게 달라지지는 않는다는 의견이 많아요. 폴피스가 드러나지 않은 막대(블레이드)형 험버커는 아예 간격 구분 없이 한 종류로 나오기도 해요.',
        '차이가 있다면 맨 바깥 1번·6번 줄이에요. 이 줄들이 폴피스 바깥으로 많이 벗어나 있으면 벤딩할 때 살짝 작게 들린다는 사람도 있어요. 간격은 브릿지 픽업에만 해당하고, 넥 쪽은 줄 간격이 좁아져서 일반형이면 돼요. 브릿지 쪽에서 1번 줄과 6번 줄 중심 사이를 재서 50mm 정도면 일반형, 그보다 넓으면 넓은 간격형을 고르면 보기에도 깔끔해요.',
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
    W('Pickup Measuring Techniques — Helmuth Lemme (PDF)', 'https://www.planetz.com/wp-content/uploads/2026/01/Pickup_Measuring_Techniques.pdf'),
    W('Pickup Inductance — Pete Biltoft', 'https://www.planetz.com/pickup-inductance/'),
    W('Guitar Pickups — Rod Elliott (ESP)', 'https://sound-au.com/articles/pickups.htm'),
    W('Exploring Outlaw Pickup Parameters — Premier Guitar', 'https://www.premierguitar.com/mod-garage-exploring-outlaw-pickup-parameters'),
    W('Inductance: What It Is and Why It Matters — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/inductance-what-it-is-and-why-it-matters'),
    W('Understanding DCR: Pickup Resistance vs. Output — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/pickup-resistance-vs-output'),
    W('A Guide to Strat Stack Guitar Pickups — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/a-guide-to-strat-stack-guitar-pickups'),
    W('Kinman & DiMarzio Hum Cancellers — Sound On Sound', 'https://www.soundonsound.com/reviews/kinman-dimarzio-hum-cancellers'),
    W('How to Shield a Guitar — Seymour Duncan', 'https://www.seymourduncan.com/blog/setups/how-to-shield-a-guitar'),
    W('P-90 Primer — Premier Guitar', 'https://www.premierguitar.com/gear/p-90-primer'),
    W('Tonal Properties of Guitar Pickup Magnets — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/tonal-properties-of-guitar-pickup-magnets'),
    W('String Spacing Explained: Humbuckers vs Trembuckers — Seymour Duncan', 'https://www.seymourduncan.com/blog/tips-and-tricks/string-spacing-explained-humbuckers-vs-trembuckers'),
    W('Active vs passive pickups — Guitar World', 'https://www.guitarworld.com/features/active-vs-passive-pickups'),
  ],
};

const myths: Article = {
  id: 'myths',
  icon: '🧐',
  title: '널리 퍼진 속설',
  summary: '기타 커뮤니티에서 자주 듣는 말들을 사실, 반만 사실, 논쟁 중, 사실이 아님으로 나눠 봤어요. 셋업과 관리, 장비, 나무와 도장 이야기까지.',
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
      heading: '연주·관리에서 자주 듣는 말',
      items: [
        { term: '"픽업 높이는 소리와 상관없다" → 사실이 아님', desc: '픽업을 너무 올리면 자석이 줄을 끌어당겨 서스테인이 줄고, 높은 프렛에서 음이 흔들리거나 틀어져요. 너무 내리면 작고 얇아져요. 높이만 바꿔도 소리가 꽤 달라져요.' },
        { term: '"추운 데서 들고 온 기타는 바로 열지 마라" → 사실', desc: '갑자기 따뜻한 공기에 닿으면 도장, 특히 니트로 도장에 실금이 갈 수 있어요. 케이스를 닫은 채 몇 시간 실내 온도에 맞춰 두세요.' },
        { term: '"새 줄은 길들여야 한다" → 반만 사실', desc: '새 줄이 처음에 늘어나며 튜닝이 내려가는 건 사실이라 살짝 당겨 늘려 주면 좋아요. 처음 몇 시간의 쨍한 소리가 부드러워진다는 건 느낌의 영역이고, 결국 줄이 죽는 건 때와 녹, 금속 피로 때문이에요.' },
        { term: '"점보 프렛은 음이 높아진다" → 반만 사실', desc: '프렛이 높으면 세게 누를 때 줄이 더 깊이 눌려 늘어나서 음이 올라가요. 프렛 탓이라기보다 누르는 힘의 문제라 가볍게 누르는 습관이면 괜찮아요.' },
        { term: '"너트 홈에 연필심 가루를 바르면 좋다" → 사실, 다만 한계가 있음', desc: '흑연이 마른 윤활제 역할을 해서 줄이 걸렸다 "핑" 하고 풀리는 현상을 줄여 줘요. 홈 자체가 좁거나 잘못 파였다면 해결되지 않아요.' },
        { term: '"WD-40은 만능이다" → 기타에는 쓰지 마세요', desc: '끈적한 막이 남아 먼지를 모으고 전기 부품에 좋지 않아요. 포트·스위치에는 전용 접점 부활제, 지판에는 지판 전용 제품을 쓰세요.' },
        { term: '"난방기 옆에 세워 두면 편하다" → 나쁨', desc: '열과 건조한 공기는 프렛 끝 튀어나옴, 지판 갈라짐, 넥 변형의 지름길이에요.' },
        { term: '"트레몰로는 꼭 띄워야 한다" → 취향', desc: '띄우면 위로 올리는 벤딩이 되고, 바디에 붙이면 튜닝이 안정적이고, 아예 고정하는 사람도 있어요. 셋 다 올바른 셋업이에요.' },
      ],
    },
    {
      heading: '장비 고를 때 자주 듣는 말',
      items: [
        { term: '"굵은 줄이 소리가 좋다" → 취향 문제', desc: '굵은 줄은 질량과 장력이 커서 출력과 저음이 늘어나는 경향은 있어요. 하지만 연주감과 벤딩이 함께 바뀌니 직접 쳐 보고 고르세요.' },
        { term: '"험버커는 헤비한 음악용이다" → 사실이 아님', desc: '험버커를 처음 단 깁슨 기타 중 하나인 ES-175는 재즈 기타의 대표 모델이에요.' },
        { term: '"오래된 픽업이 소리가 더 좋다" → 대부분 아님', desc: '옛날 픽업은 개체마다 편차가 커서 좋은 것도 있고 아닌 것도 있어요. 오래됐다고 저절로 좋아지지는 않아요.' },
        { term: '"헤드에 무게를 달면 서스테인이 늘어난다" → 반만 사실', desc: '헤드 무게는 넥이 울리는 성질을 바꿔 소리가 죽는 지점(데드 스팟)을 옮길 수는 있지만, 모든 기타에서 서스테인이 늘어나는 건 아니에요.' },
        { term: '"황동 너트·블록이 서스테인을 늘린다" → 확인되지 않음', desc: '그렇게 느낀다는 사람은 많지만 제대로 비교한 실험은 찾기 어려워요.' },
        { term: '"로즈우드와 메이플 지판은 소리가 다르다" → 논쟁 중', desc: '차이가 있다 해도 픽업, 줄, 셋업에 비하면 작다는 의견이 많아요. 손에 닿는 느낌과 관리 방법은 확실히 달라요.' },
        { term: '"진공관 앰프는 꼭 스탠바이를 거쳐야 한다" → 논쟁 중', desc: '켤 때 잠시 예열하는 건 해롭지 않지만, 스탠바이가 진공관 수명을 늘린다는 이유로 흔히 드는 설명(음극이 벗겨진다)은 일반 진공관에는 해당하지 않는다는 반론이 있어요. 앰프 설명서를 따르세요.' },
        { term: '"앰프를 켠 채 케이블을 뽑으면 고장 난다" → 대부분 아님', desc: '"퍽" 소리가 크게 날 뿐이니 볼륨을 줄이고 뽑으면 돼요. 정말 위험한 건 진공관 앰프를 스피커 연결 없이 켜고 소리를 내는 거예요.' },
      ],
    },
    {
      heading: '나무와 도장',
      items: [
        { term: '"솔리드 바디 기타도 나무가 소리를 정한다" → 논쟁 중', desc: '픽업은 줄의 움직임을 읽기 때문에 바디 영향이 작다는 쪽과, 줄과 바디가 서로 영향을 주니 차이가 있다는 쪽이 맞서요. 단순화한 실험 기타에서 나무 종류에 따라 소리가 달라졌다는 연구도 있지만, 픽업·셋업·앰프보다 얼마나 큰지는 아직 정리되지 않았어요. 나무는 무게와 외관을 고르는 기준이기도 해요.' },
        { term: '"니트로 도장이 폴리보다 소리가 좋다" → 솔리드 바디에서는 근거 약함', desc: '얇게 칠한 폴리라면 솔리드 바디에서 차이를 듣기 어렵다는 의견이 많아요. 니트로의 진짜 차이는 세월에 따라 변하는 색과 질감, 손에 닿는 느낌이에요. 어쿠스틱 기타 앞판처럼 도장 두께가 울림에 직접 영향을 주는 경우는 이야기가 달라요.' },
        { term: '"오래 칠수록 소리가 트인다" → 근거 부족', desc: '주로 어쿠스틱 기타에서 나오는 이야기이고, 과학적으로 확인된 자료는 거의 없어요. 솔리드 바디 기타라면 더욱 추측에 가까워요.' },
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
    W('Adjusting Pickup Height — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/adjusting-pickup-height'),
    W('Gibson ES-175 — Wikipedia', 'https://en.wikipedia.org/wiki/Gibson_ES-175'),
    W('Does String Gauge Affect Tone? — Premier Guitar', 'https://www.premierguitar.com/pro-advice/tone-tips/does-string-gauge-affect-tone'),
    W('Pickup Measuring Techniques — Helmuth Lemme (PDF)', 'https://www.planetz.com/wp-content/uploads/2026/01/Pickup_Measuring_Techniques.pdf'),
    W('The Standby Switch — Valve Wizard', 'https://valvewizard.co.uk/standby.html'),
    W('What Can I Do About Scratchy Pots? — Seymour Duncan', 'https://www.seymourduncan.com/blog/latest-updates/what-can-i-do-about-scratchy-pots'),
  ],
};

export const articles: Article[] = [shapes, models, scale, radius, strings, pots, multimeter, selectors, pickups, mistakes, used, travel, myths];

export function getArticle(id: string): Article | undefined {
  return articles.find((a) => a.id === id);
}
