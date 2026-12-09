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
  { title: '기타 부분 이름 익히기', todo: '용어 사전의 그림을 보며 넥, 헤드, 너트, 새들, 픽업이 내 기타의 어디에 있는지 하나씩 찾아 손으로 짚어 봐요.', link: { label: '용어 사전', href: '/glossary' } },
  { title: '튜너로 튜닝하기', todo: '앱의 튜너로 모든 줄을 맞춰 봐요. 음이 목표보다 높으면 조금 풀었다가 아래에서 올리며 맞추세요. 그래야 튜닝이 덜 틀어져요.', link: { label: '튜너', href: '/tuner' } },
  { title: '연주 전 1분 점검', todo: '치기 전에 튜닝, 스트랩, 잭, 노브, 줄 상태를 체크리스트대로 한 번 확인해 봐요.', link: { label: '1분 점검', href: '/check' } },
  { title: '내 기타 계열 알아보기', todo: '내 기타와 가장 닮은 모양을 고르고, 스케일(줄이 떨리는 길이)과 넥 연결 방식(나사로 고정했는지, 접착했는지)을 확인해요.', link: { label: '내 기타 알아보기', href: '/identify' } },
  { title: '내 기타 등록하기', todo: '이름, 브랜드, 줄 굵기를 적고 사진을 한 장 붙여요. 브랜드별 출고 세팅 스펙과 연결해 두면 나중에 잰 값을 기준과 비교해 볼 수 있어요.', link: { label: '내 기타 노트', href: '/my' } },
  { title: '가진 공구 체크하기', todo: '공구 모음에서 이미 가진 공구를 체크해요. 그러면 가이드를 열 때 없는 공구만 따로 알려 줘요.', link: { label: '공구 모음', href: '/tools' } },
  { title: '셋업 전 상태 점검', todo: '줄감개, 넥 조인트 볼트, 스트랩 버튼, 잭처럼 헐거워지기 쉬운 곳과 떨리는 프렛이 있는지 10분 동안 훑어봐요. 찾은 문제는 노트에 적어 둬요.', link: guide('inspect') },
  { title: '습도 확인하기', todo: '기타를 두는 방의 습도를 습도계로 재요(45~55%가 가장 좋아요). 매주 습도를 확인하라는 알림도 켜 둬요.', link: { label: '습도 관리', href: '/care' } },
  { title: '줄 굵기 숫자 읽기', todo: '내 줄이 몇 굵기인지(예: 10-46), 굵기마다 소리와 누르는 느낌이 어떻게 다른지 알아봐요.', link: learn('strings') },
  { title: '지판과 프렛 닦기', todo: '내 지판이 도장된 메이플인지, 도장 안 된 어두운 나무인지 먼저 확인해요. 닦는 방법과 오일을 바를지가 여기에 따라 달라져요.', link: guide('clean') },
  { title: '줄 갈기', todo: '가이드에서 내 브릿지와 줄감개 종류를 고르고, 그 방법대로 줄을 갈아요. 처음에는 한 줄씩 빼고 끼우면 순서를 헷갈리지 않아요.', link: guide('restring') },
  { title: '새 줄 소리 녹음해 두기', todo: '셋업 노트를 쓰고, 좋아하는 곡의 한 부분을 30초 녹음해 둬요. 25일 차에 셋업한 뒤의 소리와 비교할 기준이 돼요.', link: { label: '내 기타 노트', href: '/my' } },
  { title: '넥 휨 재기', todo: '1프렛과 마지막 프렛을 누른 채 7~9프렛에서 줄과 프렛 사이 틈을 재요. 오늘은 트러스로드를 돌리지 말고, 잰 값만 노트에 적어요.', link: guide('neck-relief') },
  { title: '자주 하는 실수 읽기', todo: '특히 트러스로드 부분을 읽고, 왜 한 번에 조금씩만 돌려야 하는지 알아봐요.', link: learn('mistakes') },
  { title: '줄 높이 재기', todo: '12프렛 윗면에서 줄 아랫면까지, 가장 굵은 줄과 가장 가는 줄의 높이를 재서 노트에 적어요.', link: guide('action') },
  { title: '줄 높이 조금 바꿔 보기', todo: '새들 높이 나사를 1/4바퀴쯤 내려 보고, 줄이 프렛에 닿아 떨리는 소리(버징)가 생기는지 들어 봐요. 마음에 안 들면 같은 만큼 되돌리면 원래대로 돌아와요.', link: guide('action') },
  { title: '너트 점검', todo: '줄마다 3프렛을 누른 채 1프렛 위에 틈이 얼마나 있는지 봐요. 종이 한 장이 겨우 들어가면 적당해요.', link: guide('nut-check') },
  { title: '인토네이션이 뭘까', todo: '가이드를 읽고, 내 기타에서 새들을 앞뒤로 움직이는 나사가 어디 있는지 찾아봐요.', link: guide('intonation') },
  { title: '인토네이션 맞추기', todo: '인토네이션 도우미로 1번 줄부터 차례로 개방현과 12프렛 음을 비교하며 맞춰요. 새 줄일 때 해야 정확해요.', link: { label: '인토네이션 도우미', href: '/intonation' } },
  { title: '픽업은 어떻게 소리를 낼까', todo: '픽업이 줄의 떨림을 전기 신호로 바꾸는 원리와, 싱글코일과 험버커의 차이를 읽어요.', link: learn('pickups') },
  { title: '픽업 높이 맞추기', todo: '맨 끝 프렛을 누른 채 폴피스에서 줄까지 높이를 잰 다음, 앰프로 들으며 조금씩 맞춰요. 픽업 높이를 바꿨다면 인토네이션도 한 번 더 확인해요.', link: guide('pickup-height') },
  { title: '노브와 스위치 속 구경', todo: '볼륨·톤 노브 아래 부품(포트)과 픽업 스위치(셀렉터)가 안에서 어떻게 생겼는지 읽어요.', link: learn('potentiometers') },
  { title: '지직거림 점검', todo: '앰프에 연결한 채 케이블 잭을 살짝 흔들고, 노브를 돌리고, 스위치를 바꿔 보며 잡음이 나는 곳이 있는지 하나씩 확인해요.', link: guide('noise') },
  { title: '스트랩 버튼 점검', todo: '스트랩 버튼을 손으로 돌려 보고 스트랩을 당겨 봐요. 버튼이 헐거우면 가이드대로 고쳐요.', link: guide('strap-button') },
  { title: '셋업 전후 소리 비교', todo: '12일 차와 같은 곡의 같은 부분을, 같은 앰프 설정과 휴대폰 위치에서 다시 녹음해 나란히 들어 봐요.', link: { label: '내 기타 노트', href: '/my' } },
  { title: '증상으로 찾기 둘러보기', todo: '나중에 문제가 생기면 어디서 찾을지 한 번 훑어봐요.', link: { label: '증상으로 찾기', href: '/symptoms' } },
  { title: '대표 모델 이야기', todo: '스트랫, 레스폴처럼 지금 기타들의 바탕이 된 모델 이야기를 읽고, 내 기타의 원조 모델을 찾아봐요.', link: learn('models') },
  { title: '속설 가려내기', todo: '기타에 대해 들어 본 말 중에 사실이 아닌 게 있는지 확인해요.', link: learn('myths') },
  { title: '들고 다니기와 보관', todo: '여름에 기타를 차 안에 두면 안 되는 이유와, 겨울에 밖에서 들어온 뒤 케이스를 언제 열어야 하는지 알아 둬요.', link: learn('travel') },
  { title: '처음부터 끝까지 셋업', todo: '셋업 순서 도우미를 따라 처음부터 끝까지 셋업해 보고, 잰 값과 바꾼 것을 노트로 남겨요. 30일 끝!', link: { label: '셋업 순서 도우미', href: '/setup' } },
];
