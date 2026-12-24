# teumteum

병원 가기를 미루는 사람을 위한 Android 앱입니다. 미루는 핑계를 적으면 AI가 이유를 분류하고, 그 이유에 맞는 작은 퀘스트를 줍니다. 퀘스트를 끝낼수록 캐릭터가 자랍니다.

3명이 만드는 팀 포트폴리오 프로젝트입니다. 이 앱은 진단이나 의료 상담을 하지 않습니다.

## 폴더 구조

| 폴더 | 내용 |
|---|---|
| `app/` | Android 앱 (React Native, Expo) |
| `server/` | API 서버와 DB |
| `ai/` | 학습 데이터, 파인튜닝, 평가 코드 |

## 팀

| 담당 | GitHub | 맡은 일 |
|---|---|---|
| 인프라 | [HJSmiley](https://github.com/HJSmiley) | 서버, 배포, 모니터링, 푸시 알림, 스토어 출시 |
| AI | [teumYee](https://github.com/teumYee) | 이유 분류, 파인튜닝, RAG, 퀘스트 생성, 캐릭터 |
| 앱 | [hangin12](https://github.com/hangin12) | 앱 화면, 퀘스트 관리, 로그인 |

## 올리면 안 되는 것

이 저장소는 공개 저장소입니다. 아래는 절대 커밋하지 않습니다.

- 비밀 값: `.env`, API 키, 인증서, 서명 키, Firebase 서비스 계정 파일
- 사람이 쓴 문장 원본: 설문 응답, 테스트셋 원문 (`ai/data/raw/`)
- 사용자가 앱에 입력한 문장과 로그
- 모델 파일: `.gguf`, `.safetensors` 등

`.env` 파일도 만들지 않습니다. 비밀 값은 비밀 저장소에 보관하고 프로그램을 실행할 때 불러옵니다.

대부분 `.gitignore`가 막아 주지만, 커밋 전에 `git status`로 한 번 더 확인합니다.

비밀 값을 실수로 올렸다면 지우는 것만으로는 부족합니다. 바로 팀에 알리고 그 키를 새로 발급받습니다.

## 협업 규칙

- [CONTRIBUTING.md](CONTRIBUTING.md): 브랜치, 커밋, PR, 리뷰 규칙과 처음 PR 올리는 순서
- [AGENTS.md](AGENTS.md): AI 코딩 도구와 사람이 함께 지키는 규칙, 제품 원칙

모든 변경은 PR로 올립니다. 브랜치 이름과 PR 제목에 Jira 작업 번호(`SCRUM-번호`)를 넣습니다.
