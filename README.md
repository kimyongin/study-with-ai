# Study with AI

학습 가이드를 모아 제공하는 정적 사이트입니다. 학습자는 [가이드 홈](https://kimyongin.github.io/study-with-ai/)에서 주제를 선택합니다.

## 저장소 구조

- `guides/<guide-id>/`에는 가이드별 Markdown, 스타일, 용어와 작성 안내를 둡니다.
- `assets/guide-runtime.js`와 `assets/guide-runtime.css`는 가이드가 함께 쓰는 렌더러입니다.
- [가이드 형식 안내](.agents/skills/write-study-guide/FORMAT.md)에서 새 가이드의 파일 구조와 Markdown 규칙을 확인합니다.
- `.agents/skills/write-study-guide/`에는 가이드 작성 지원 스킬이 있습니다.

빌드가 각 가이드 폴더에서 Markdown을 찾아 홈 목록을 만듭니다. 로컬에서 확인하려면 가이드 형식 안내의 빌드 명령을 실행합니다. 배포 워크플로는 GitHub Pages의 게시 소스가 GitHub Actions로 설정되어 있어야 동작합니다.

가이드의 설명, 용어, 실습 조건은 해당 가이드 폴더에서 관리합니다. 루트 문서에는 모든 가이드에 공통인 저장소 운영 정보만 둡니다.
