// 공구 이름으로 그림 종류와 사용할 때 주의할 점을 찾습니다 (위에서부터 처음 맞는 것)
export type ToolIcon =
  | 'tuner' | 'neckrest' | 'feeler' | 'capo' | 'screwdriver' | 'hex' | 'truss' | 'wrench' | 'ruler'
  | 'straightedge' | 'gauge' | 'radius' | 'nipper' | 'winder' | 'cloth' | 'tape' | 'iron' | 'solder'
  | 'meter' | 'amp' | 'spray' | 'bottle' | 'glue' | 'stick' | 'pencil' | 'strings' | 'shim' | 'spring'
  | 'glasses' | 'file' | 'plate' | 'phone' | 'notebook' | 'hygro' | 'knife' | 'strap' | 'paper' | 'shop';

interface Rule {
  re: RegExp;
  icon: ToolIcon;
  caution?: string;
}

const rules: Rule[] = [
  { re: /보안경/, icon: 'glasses', caution: '줄을 자르거나 갈아 낼 때, 스프링을 걸 때 꼭 써요. 작은 조각이 눈으로 튈 수 있어요.' },
  { re: /트러스로드/, icon: 'truss', caution: '렌치를 끝까지 넣고 한 번에 1/8바퀴 이하로 돌려요. 뻑뻑해서 힘이 많이 들면 멈추고 리페어맨에게 맡기세요. 억지로 돌리면 로드나 너트가 망가질 수 있어요.' },
  { re: /스트로브|크로매틱 튜너|클립 튜너|^튜너$/, icon: 'tuner', caution: '클립 튜너를 헤드에 오래 물려 두면 도장에 자국이 남을 수 있어요. 다 쓰면 빼 두세요.' },
  { re: /넥 받침대|나무 조각이나 접은 천/, icon: 'neckrest', caution: '넥 아래를 받쳐 헤드가 바닥이나 책상에 닿지 않게 해요. 기타가 굴러 떨어지지 않게 미끄럼 방지 천 위에서 작업해요.' },
  { re: /필러 게이지/, icon: 'feeler', caution: '얇은 날은 꺾이면 값이 틀려져요. 억지로 밀어 넣지 말고, 살짝 끌리는 느낌일 때가 맞는 두께예요.' },
  { re: /카포/, icon: 'capo', caution: '너무 세게 물리면 줄이 눌려 휘어서 잰 값이 달라져요. 줄이 울리지 않을 만큼만 물려요.' },
  { re: /육각|T자/, icon: 'hex', caution: '구멍 끝까지 깊이 넣고 돌려요. mm와 인치 렌치는 크기가 비슷해 헷갈리기 쉬운데, 맞지 않는 렌치로 돌리면 나사 구멍이 뭉개져요.' },
  { re: /드라이버(?! 또는 육각)|드라이버 또는 육각/, icon: 'screwdriver', caution: '나사 머리 홈에 맞는 크기(1번·2번)를 골라 꾹 누르면서 돌려요. 작은 드라이버를 쓰면 미끄러져 나사 머리가 뭉개지고, 미끄러진 끝이 도장을 긁어요.' },
  { re: /잭 렌치|렌치|스패너/, icon: 'wrench', caution: '너트 크기에 꼭 맞는 걸 써요. 헐거운 렌치는 너트 모서리를 둥글게 뭉개요. 줄감개 너트와 잭 너트는 손으로 조인 뒤 살짝만 더 조이면 충분해요.' },
  { re: /노치드 스트레이트|레벨링 빔/, icon: 'straightedge', caution: '떨어뜨리거나 눌러 휘면 더는 곧지 않아요. 프렛 위에 살짝 올려만 두고, 보관할 때는 세워 두거나 케이스에 넣어요.' },
  { re: /쇠자|자 \(mm/, icon: 'ruler', caution: '눈금 0이 자 끝에서 바로 시작하는지 확인해요. 프렛 위에 세울 때 기울이면 값이 커져요.' },
  { re: /레이디어스/, icon: 'radius', caution: '줄 아래에 넣어 잴 때 새들을 밀지 않게 살짝 대기만 해요.' },
  { re: /브릿지 높이 조절/, icon: 'wrench', caution: '줄이 팽팽한 채로 높이 바퀴를 억지로 돌리지 마세요. 줄을 조금 풀고 돌린 뒤 다시 맞춰요.' },
  { re: /프렛 로커/, icon: 'gauge', caution: '프렛 세 개에 걸쳐 올려놓고 누르지 말고 가볍게 흔들어 봐요.' },
  { re: /줄 높이 게이지|높이 게이지/, icon: 'gauge', caution: '프렛 위에 바로 세우고 눈높이에서 읽어요. 비스듬히 보면 값이 달라져요.' },
  { re: /니퍼|와이어 스트리퍼/, icon: 'nipper', caution: '자른 줄 끝은 날카롭고 튈 수 있어요. 잘라 낼 쪽을 손으로 잡고, 얼굴에서 멀리 대고 잘라요. 남은 끝은 손에 찔리지 않게 짧게 정리해요.' },
  { re: /스트링 와인더/, icon: 'winder', caution: '너무 빨리 감으면 줄이 지나치게 팽팽해져 끊어질 수 있어요. 음이 가까워지면 와인더를 빼고 손으로 맞춰요.' },
  { re: /구리 테이프|도전 페인트/, icon: 'tape', caution: '조각이 겹치는 곳은 납으로 이어야 전기가 통해요. 테이프가 다른 단자에 닿지 않게 해요.' },
  { re: /테이프/, icon: 'tape', caution: '오래 붙여 두면 끈끈이가 남거나, 오래된 도장이 함께 떨어질 수 있어요. 작업이 끝나면 바로 천천히 떼요.' },
  { re: /천|극세사/, icon: 'cloth', caution: '쇠 가루나 연마제가 묻은 천으로 바디를 닦으면 긁혀요. 금속용과 도장용 천을 따로 써요.' },
  { re: /인두/, icon: 'iron', caution: '팁은 수백 ℃까지 뜨거워져요. 쓰지 않을 때는 꼭 받침대에 꽂고, 전선과 기타 도장에서 멀리 둬요. 연기는 마시지 않게 창문을 열어요.' },
  { re: /실납|플럭스|납 흡입기|솔더윅/, icon: 'solder', caution: '연기를 들이마시지 않게 환기하고, 작업 뒤에는 손을 씻어요. 납 찌꺼기는 바닥에 떨어뜨리지 말고 모아서 버려요.' },
  { re: /멀티미터|케이블 테스터/, icon: 'meter', caution: '저항을 잴 때는 기타에 케이블을 빼고, 액티브 회로라면 배터리를 빼고 재요.' },
  { re: /앰프|케이블과/, icon: 'amp', caution: '케이블을 꽂고 뺄 때는 앰프 볼륨을 0으로 내려요. 펑 하는 소리가 스피커를 상하게 할 수 있어요.' },
  { re: /접점/, icon: 'spray', caution: '노즐을 팟·스위치 틈에 대고 아주 조금만 뿌려요. 바디 도장에 묻으면 상할 수 있으니 천으로 가리고, 환기하며 써요.' },
  { re: /지판 오일/, icon: 'bottle', caution: '도장 안 된 지판(로즈우드·에보니 등)에만 써요. 도장된 메이플 지판에는 쓰지 않아요. 몇 방울만 바르고 남은 건 바로 닦아 내요.' },
  { re: /너트 전용 윤활제/, icon: 'bottle', caution: '너트 홈에만 아주 조금. 넘친 것은 닦아 내요.' },
  { re: /광택 컴파운드/, icon: 'bottle', caution: '도장 종류에 따라 광이 변할 수 있어요. 눈에 안 띄는 곳에서 먼저 시험해요.' },
  { re: /프렛 풀러/, icon: 'shop' },
  { re: /순간접착제|베이킹소다/, icon: 'glue', caution: '피부에 붙으면 잘 안 떨어지고, 하얗게 번질 수 있어요. 아주 조금씩 쓰고, 주변은 테이프로 가려요.' },
  { re: /풀|접착제|아교/, icon: 'glue', caution: '흘러나온 풀은 마르기 전에 젖은 천으로 닦아요. 다 마를 때까지(보통 하루) 힘을 주지 않아요.' },
  { re: /도장 보수용/, icon: 'glue', caution: '작은 칩만 메우고, 넓게 벗겨졌다면 리페어맨에게 맡겨요.' },
  { re: /이쑤시개|피크 또는 나무 막대|나무 심|보강 나무/, icon: 'stick' },
  { re: /드릴/, icon: 'shop', caution: '고정하지 않은 악기에 구멍을 뚫으면 크게 상할 수 있어요. 리페어맨의 일이에요.' },
  { re: /연필/, icon: 'pencil', caution: '흑연 가루가 지판에 떨어지면 마른 천으로 닦아요.' },
  { re: /양초|비누/, icon: 'stick' },
  { re: /새 줄/, icon: 'strings', caution: '감긴 줄을 포장에서 꺼낼 때 한꺼번에 확 풀지 마세요. 줄 끝이 튀어 얼굴이나 바디를 긁을 수 있어요.' },
  { re: /넥 심|펠트 와셔|쐐기/, icon: 'shim', caution: '아주 얇은 차이로도 줄 높이가 크게 바뀌어요. 얇은 것부터 시험해요.' },
  { re: /트레몰로|트렘/, icon: 'spring', caution: '스프링은 걸다가 튀어 나갈 수 있어요. 보안경을 쓰고, 얼굴을 스프링 방향에 두지 마세요.' },
  { re: /스틸울/, icon: 'file', caution: '쇠 부스러기가 픽업 자석에 달라붙어요. 픽업을 테이프로 꼭 가리고, 끝나면 부스러기를 깨끗이 치워요.' },
  { re: /너트 파일/, icon: 'file', caution: '홈은 한 번 깊게 파이면 되돌릴 수 없어요. 조금 갈고 확인하기를 반복해요.' },
  { re: /쇠줄|크라운 줄|지우개|연마 페이퍼|사포|스크레이퍼|베벨링/, icon: 'file', caution: '지판은 테이프로 가리고, 한 방향으로 살살 움직여요. 많이 갈아 낸 프렛은 되돌릴 수 없어요.' },
  { re: /프렛 가드|보호 플레이트/, icon: 'plate' },
  { re: /습도계/, icon: 'hygro', caution: '기타를 두는 곳 가까이에 두고, 창가나 에어컨 바람이 바로 닿는 곳은 피해요.' },
  { re: /휴대폰 카메라/, icon: 'phone' },
  { re: /손전등/, icon: 'phone' },
  { re: /메모|기록/, icon: 'notebook' },
  { re: /커터 칼/, icon: 'knife', caution: '칼날은 몸 바깥쪽으로 밀어서 써요. 손가락이 칼날 앞에 오지 않게 해요.' },
  { re: /스트랩 락/, icon: 'strap', caution: '스트랩 버튼 나사 구멍이 헐거우면 락을 달아도 빠질 수 있어요. 먼저 나사부터 확인해요.' },
  { re: /명함|종이/, icon: 'paper' },
  { re: /PLEK|히팅 지그|클램프|지그|헬핑|프렛 풀러|도장 보수 장비|팟\(|블랭크/, icon: 'shop' },
];

export function toolInfo(name: string): { icon: ToolIcon; caution?: string } {
  const r = rules.find((x) => x.re.test(name));
  return r ? { icon: r.icon, caution: r.caution } : { icon: 'shop' };
}
