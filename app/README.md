# app

병원 가기를 미루는 사람을 위한 **틈틈** Android 앱 코드가 들어갑니다. (React Native, Expo, TypeScript)

## 준비물

- Node.js (v22 권장)
- Android 폰의 **Expo Go** 앱 (Google Play 스토어 설치)
- 컴퓨터와 폰이 같은 Wi-Fi에 연결되어 있어야 합니다.

## 실행 방법

```bash
cd app
npm install
npx expo start
```

1. 터미널에 나타난 QR 코드를 Android 폰의 **Expo Go** 앱으로 스캔합니다.
2. 첫 화면(`틈틈`)에서 **두 번째 화면으로 이동** 버튼을 눌러 두 번째 화면으로 이동하는지 확인합니다.
3. **첫 화면으로 돌아가기** 버튼 또는 폰의 뒤로가기 버튼으로 첫 화면에 돌아오는지 확인합니다.

같은 Wi-Fi로 연결이 안 될 때는 터널 모드로 실행합니다.

```bash
npx expo start --tunnel
```

## 확인(타입 검사)

PR을 올리기 전에 TypeScript 오류가 없는지 확인합니다.

```bash
cd app
npx tsc --noEmit
```

## 현재 폴더 구조

- `App.tsx`: 두 화면(`Home`, `Second`)을 연결하는 내비게이션 설정
- `src/navigation/types.ts`: 화면 이름 타입 정의
- `src/screens/HomeScreen.tsx`: 첫 화면
- `src/screens/SecondScreen.tsx`: 두 번째 화면

## 참고

- `.env` 파일을 만들지 않고, API 키·비밀번호 같은 비밀 값을 코드에 넣지 않습니다.
- 자세한 팀 규칙은 [AGENTS.md](../AGENTS.md)와 [CONTRIBUTING.md](../CONTRIBUTING.md)를 참고하세요.
