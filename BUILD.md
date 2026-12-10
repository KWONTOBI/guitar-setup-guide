# 앱 빌드하기 (EAS)

튜너(마이크)와 알림은 Expo Go에서 동작하지 않아서, 이 앱 전용 **개발용 빌드**를 폰에 설치해서 확인해야 해요.
빌드는 Expo 클라우드(EAS)에서 하므로 Xcode나 Android Studio가 없어도 됩니다.

## 0. 처음 한 번만

1. [expo.dev](https://expo.dev)에서 무료 계정을 만듭니다.
2. 프로젝트 폴더에서 로그인하고 프로젝트를 연결합니다.
   ```bash
   npx eas-cli@latest login
   npx eas-cli@latest init      # app.json에 projectId가 추가됩니다 → 커밋하세요
   ```
3. 앱 ID를 확인합니다. 지금은 `com.kwontobi.setityourself`로 되어 있어요 (`app.json`의 `ios.bundleIdentifier`, `android.package`).
   스토어에 한 번 올리면 바꿀 수 없으니, 다른 이름을 원하면 첫 빌드 전에 바꾸세요.

## 1. 개발용 빌드로 폰에서 확인하기 (지금 단계)

### Android

```bash
npx eas-cli@latest build --profile development --platform android
```

끝나면 나오는 링크(QR)를 폰으로 열어 설치합니다. 그다음 컴퓨터에서:

```bash
npx expo start
```

폰에 설치된 앱을 열고 같은 Wi-Fi의 개발 서버를 고르면 됩니다. 코드를 고치면 바로 반영돼요.

### iPhone

iPhone은 Apple 개발자 계정(유료, 연 99달러)이 있어야 설치할 수 있어요.

```bash
npx eas-cli@latest device:create     # 내 iPhone 등록 (안내에 따라 프로필 설치)
npx eas-cli@latest build --profile development --platform ios
```

## 2. 친구에게 테스트용으로 나눠 주기

```bash
npx eas-cli@latest build --profile preview --platform android   # 설치 파일(APK) 링크가 나옵니다
```

iPhone은 TestFlight가 더 편해요 (3번 참고).

## 3. 스토어 내부 테스트

| | Android | iOS |
|---|---|---|
| 필요한 계정 | Google Play Console (1회 25달러) | Apple Developer Program (연 99달러) |
| 빌드 | `npx eas-cli@latest build --profile production --platform android` | `npx eas-cli@latest build --profile production --platform ios` |
| 올리기 | `npx eas-cli@latest submit --platform android` → 내부 테스트 트랙 | `npx eas-cli@latest submit --platform ios` → TestFlight |

- 빌드 번호는 EAS가 자동으로 올려 줍니다 (`eas.json`의 `autoIncrement`).
- Google Play는 첫 업로드 한 번은 Play Console에서 직접 올려야 할 수 있어요.

## 실제 폰에서 꼭 확인할 것

- [ ] 튜너: 마이크 권한 요청 → 6줄(베이스 4·5줄) 모두 음 이름과 센트가 맞게 나오는지, 화면을 나가면 마이크가 꺼지는지
- [ ] 습도 관리: 알림 권한 요청 → “매주 습도 확인”을 켜고 요일·시간 바꾸기 → 알림이 오는지
- [ ] 내 악기·측정 기록: 앱을 완전히 껐다 켜도 기록이 남아 있는지
- [ ] 다크 모드에서 그림과 글자가 잘 보이는지

## 맥·윈도우 프로그램 (데스크톱)

웹 버전을 프로그램 창에 담은 방식이에요 (일렉트론). 파일은 `desktop/` 폴더에 있어요.

1. 처음 한 번: `cd desktop && npm install`
2. 웹 버전 만들기: `npm run web` (프로젝트의 웹 화면을 `desktop/web`에 만들어요)
3. 바로 실행해 보기: `npm start`
4. 설치 파일 만들기
   - 맥: `npm run mac` → `desktop/dist/SetItYourself-mac.dmg` (인텔 맥, M1 이후 맥 모두)
   - 윈도우: GitHub에서 새 릴리스(예: `v1.0.1`)를 Publish 하면 GitHub Actions가 윈도우 설치 파일을 만들어 릴리스에 붙여요 → `SetItYourself-windows-setup.exe`

- 앱 내용을 고친 뒤에는 2번부터 다시 하면 돼요.
- 서명하지 않은 설치 파일은 처음 열 때 맥은 "확인되지 않은 개발자", 윈도우는 "Windows의 PC 보호" 경고가 떠요.

### 맥 설치 파일 서명·공증

다른 사람이 경고 없이 열 수 있게 하려면 애플 서명(Developer ID)과 공증이 필요해요.

1. 처음 한 번: Xcode → 설정 → 계정 → 인증서 관리 → ＋ → **Developer ID Application** 인증서 만들기
2. 처음 한 번: appleid.apple.com 에서 앱 암호를 만든 뒤, 터미널에서
   `xcrun notarytool store-credentials "siy-notary" --apple-id <애플 계정 이메일> --team-id M858Q67JFR`
   를 실행하고 앱 암호를 입력해요. 암호는 맥 키체인에만 저장돼요.
3. 만들 때마다: `APPLE_KEYCHAIN_PROFILE=siy-notary npm run mac`
   (공증은 애플 서버를 거쳐서 몇 분 걸려요)
- 저장한 내용(내 기타 노트 등)은 컴퓨터 안 프로그램 저장 공간에 남아요. 폰과는 백업 파일로 옮겨요.
