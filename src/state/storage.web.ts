// 웹·컴퓨터(맥·윈도우) 버전: 브라우저 localStorage에 저장합니다.
export function load(key: string): string | null {
  if (typeof localStorage === 'undefined') return null;
  return localStorage.getItem(key);
}

export function save(key: string, value: string): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(key, value);
  } catch {
    // 저장 공간(약 5MB)이 가득 찬 경우: 사진이 많을 때 생겨요.
    if (typeof window !== 'undefined') {
      window.alert('저장 공간이 가득 차서 방금 바꾼 내용을 저장하지 못했어요. 내 기타 노트의 사진을 몇 장 지운 뒤 다시 해 주세요.');
    }
  }
}
