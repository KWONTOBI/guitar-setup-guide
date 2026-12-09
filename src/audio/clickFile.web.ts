// 웹 미리보기: 브라우저 안 주소로 재생해요
let last: string | null = null;

export async function saveClick(wav: Uint8Array): Promise<string> {
  const url = URL.createObjectURL(new Blob([wav.slice().buffer], { type: 'audio/wav' }));
  const old = last;
  last = url;
  if (old) setTimeout(() => URL.revokeObjectURL(old), 3000);
  return url;
}
