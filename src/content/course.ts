// 초보 30일 코스: 하루 5~10분, 기타를 하나씩 알아 가는 순서
import type { Href } from 'expo-router';

export interface Day {
  title: string;
  todo: string;
  link: { label: string; href: Href };
}

const guide = (id: string, label = '가이드 열기'): Day['link'] => ({ label, href: { pathname: '/guide/[id]', params: { id } } });
const learn = (id: string, label = '글 읽기'): Day['link'] => ({ label, href: { pathname: '/learn/[id]', params: { id } } });

export const course: Day[] = [
  { title: '기타 부분 이름 익히기', todo: '넥, 헤드, 너트, 새들, 픽업이 어디인지 내 기타에서 하나씩 찾아봐요.', link: { label: '용어 사전', href: '/glossary' } },
  { title: '튜너로 튜닝하기', todo: '모든 줄을 맞춰 봐요. 음이 높으면 풀었다가 아래에서 올려 맞추세요.', link: { label: '튜너', href: '/tuner' } },
  { title: '연주 전 1분 점검', todo: '치기 전에 체크리스트를 한 번 따라 해 봐요.', link: { label: '1분 점검', href: '/check' } },
  { title: '내 기타 계열 알아보기', todo: '내 기타와 닮은 모양을 고르고, 스케일과 넥 연결 방식을 확인해요.', link: { label: '내 기타 알아보기', href: '/identify' } },
  { title: '내 기타 등록하기', todo: '이름, 브랜드, 줄 굵기를 적고 사진을 한 장 붙여요.', link: { label: '내 기타 노트', href: '/my' } },
  { title: '가진 공구 체크하기', todo: '공구 모음에서 이미 가진 공구를 체크해요. 없는 것만 따로 보여요.', link: { label: '공구 모음', href: '/tools' } },
  { title: '셋업 전 상태 점검', todo: '헐거운 곳과 문제 있는 곳을 10분 동안 훑어봐요.', link: guide('inspect') },
  { title: '습도 확인하기', todo: '기타를 두는 방의 습도를 재고, 알림을 켜 둬요.', link: { label: '습도 관리', href: '/care' } },
  { title: '줄 굵기 숫자 읽기', todo: '내 줄이 몇 굵기인지, 굵기마다 무엇이 다른지 알아봐요.', link: learn('strings') },
  { title: '지판과 프렛 닦기', todo: '내 지판이 도장된 메이플인지, 도장 안 된 어두운 나무인지 먼저 확인해요.', link: guide('clean') },
  { title: '줄 갈기', todo: '내 브릿지와 줄감개에 맞는 방법으로 줄을 갈아요.', link: guide('restring') },
  { title: '새 줄 소리 녹음해 두기', todo: '셋업 노트를 쓰고, 좋아하는 부분을 30초 녹음해 둬요. 나중에 비교할 기준이 돼요.', link: { label: '내 기타 노트', href: '/my' } },
  { title: '넥 휨 재기', todo: '오늘은 재기만 해요. 잰 값을 노트에 적어요.', link: guide('neck-relief') },
  { title: '자주 하는 실수 읽기', todo: '특히 트러스로드 부분을 읽고, 왜 조금씩 돌려야 하는지 알아봐요.', link: learn('mistakes') },
  { title: '줄 높이 재기', todo: '12프렛에서 저음·고음 쪽 줄 높이를 재고 노트에 적어요.', link: guide('action') },
  { title: '줄 높이 조금 바꿔 보기', todo: '새들을 아주 조금 내려 보고, 버징이 생기는지 들어 봐요. 마음에 안 들면 원래대로.', link: guide('action') },
  { title: '너트 점검', todo: '3프렛을 누르고 1프렛 위 틈을 봐요.', link: guide('nut-check') },
  { title: '인토네이션이 뭘까', todo: '가이드를 읽고 내 기타 새들 나사가 어디 있는지 찾아봐요.', link: guide('intonation') },
  { title: '인토네이션 맞추기', todo: '도우미로 1번 줄부터 차례로 맞춰요.', link: { label: '인토네이션 도우미', href: '/intonation' } },
  { title: '픽업은 어떻게 소리를 낼까', todo: '싱글코일과 험버커의 차이를 읽어요.', link: learn('pickups') },
  { title: '픽업 높이 맞추기', todo: '맨 끝 프렛을 누르고 높이를 잰 다음, 귀로 들으며 조금씩 맞춰요.', link: guide('pickup-height') },
  { title: '노브와 스위치 속 구경', todo: '포트와 셀렉터가 안에서 어떻게 생겼는지 읽어요.', link: learn('potentiometers') },
  { title: '지직거림 점검', todo: '잭, 노브, 스위치에서 잡음이 나는지 하나씩 확인해요.', link: guide('noise') },
  { title: '스트랩 버튼 점검', todo: '스트랩을 당겨 보고 헐거우면 고쳐요.', link: guide('strap-button') },
  { title: '셋업 전후 소리 비교', todo: '12일 차와 같은 부분을 다시 녹음해서 들어 봐요.', link: { label: '내 기타 노트', href: '/my' } },
  { title: '증상으로 찾기 둘러보기', todo: '나중에 문제가 생기면 어디서 찾을지 한 번 훑어봐요.', link: { label: '증상으로 찾기', href: '/symptoms' } },
  { title: '대표 모델 이야기', todo: '내 기타의 조상 모델을 찾아봐요.', link: learn('models') },
  { title: '속설 가려내기', todo: '들어 본 말 중에 사실이 아닌 게 있는지 확인해요.', link: learn('myths') },
  { title: '들고 다니기와 보관', todo: '여름 차 안, 겨울 케이스 여는 시점을 알아 둬요.', link: learn('travel') },
  { title: '처음부터 끝까지 셋업', todo: '배운 순서대로 전체 셋업을 해 보고 노트로 남겨요. 30일 끝!', link: { label: '셋업 순서 도우미', href: '/setup' } },
];
