# AI와 함께 웹 개발 배우기

비개발자가 Claude Code 또는 Codex에 개발을 위임하며 웹 서비스의 개념, 데이터 흐름, 개발·배포 과정을 학습하는 교재입니다.

- [교재 웹페이지](https://kimyongin.github.io/study-with-ai/) (GitHub Pages 활성화 후 이용)
- [교재 HTML 원본](index.html)
- [학습 프로젝트 지침 및 스킬](starter/)
- [설치 대상 파일 및 체크섬](starter/manifest.json)

## 학생의 프로젝트에 등록하기 (최초 1회)

교재의 준비 과정을 거쳐 학생 본인의 공개 `todo-web` 저장소를 만든 후, 코딩 에이전트에게 다음을 요청하세요. 교육용 저장소 자체를 학생 저장소로 사용하지 않습니다.

> 현재 todo-web Git 저장소의 루트와 원격을 확인해줘. 교육용 공개 저장소 https://github.com/kimyongin/study-with-ai.git 의 main 브랜치를 별도 임시 폴더에 읽기 전용으로 가져와 현재 커밋 SHA를 확인해. starter/manifest.json에 나열된 파일과 체크섬을 검증하고, starter/ 아래 파일을 todo-web 루트에 상대 경로 그대로 등록할 계획을 보여줘. 기존 AGENTS.md, CLAUDE.md, 스킬, 리포트 목록 및 다른 파일을 먼저 읽고 충돌이 있으면 안전하게 병합하되 기존 학습 내용은 보존해. 승인 전 수정·커밋·푸시하지 말고 원격을 변경하거나 교육 저장소를 학생 프로젝트에 통째로 복사하지 마. 승인 후 해당 파일만 등록하고 출처 저장소 URL·커밋 SHA·설치 버전을 docs/learning/starter-version.json에 기록해. 비밀 정보와 변경 범위를 검토하고 승인받아 커밋·푸시해. 새 에이전트 세션에서 세 스킬과 지침을 실제 인식하는지 확인하고 성공·실패·미검증을 나눠 보고해.

## 스킬 사용
| 스킬 | Claude Code | Codex | 역할 |
|---|---|---|---|
| study-start | /study-start | $study-start | 이전 학습 복습 및 오늘 목표 |
| daily-report | /daily-report | $daily-report | HTML 리포트, 복습·시각화, 승인 후 게시 |
| flow-trace | /flow-trace | $flow-trace | 개발·배포 및 실제 요청·응답 데이터 흐름을 SVG로 설명 |

자연어 호출도 가능합니다. 각 에이전트의 지원 여부와 실제 로드 여부는 등록 후 확인하세요.

## 이후 업데이트
> https://github.com/kimyongin/study-with-ai.git의 starter/manifest.json과 현재 docs/learning/starter-version.json을 비교해줘. 사용할 새 커밋 SHA와 파일별 변경 내용·충돌을 보여줘. 학생이 작성한 파일과 리포트 목록, 기존 지침은 보존하고 명시적 승인 후 필요한 설정 파일만 업데이트해. 새 설치 버전과 출처 SHA를 기록하고 새 세션에서 스킬 인식을 검증해.

## 교육 과정
프로그램 → 서버와 HTTP → HTML/CSS/JS → Node.js 로컬 개발 → GitHub Pages → Supabase DB/API → Google OAuth 및 RLS.

날짜별 리포트는 학생 프로젝트의 `site/daily/YYYY-MM-DD.html`에 저장하며 페이지는 공개입니다. 비밀 키·개인정보·민감 로그를 게시하지 마세요.
