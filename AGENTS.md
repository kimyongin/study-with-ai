# 저장소 작업 지침

- 이 저장소는 여러 학습 가이드를 제공하는 정적 사이트입니다. 가이드별 원본은 `guides/<guide-id>/`에 둡니다.
- 공통 LNB, 검색, 장 이동, Markdown 렌더링과 다이어그램 뷰어는 `assets/guide-runtime.js`와 `assets/guide-runtime.css`에서 관리합니다. 가이드별 그림과 시안 스타일은 각 가이드의 `guide.css`에 둡니다.
- 가이드 구조와 Markdown 작성 형식은 [가이드 형식 안내](.agents/skills/write-study-guide/FORMAT.md)를 따릅니다. 각 가이드의 학습 목표와 실습 조건은 해당 가이드의 Markdown에서, 용어는 해당 폴더의 `GLOSSARY.md`에서 관리합니다. 가이드별 추가 작성 지침이 필요할 때만 해당 폴더에 `AGENTS.md`를 둡니다.
- 가이드 콘텐츠를 수정할 때는 [write-study-guide 스킬](.agents/skills/write-study-guide/SKILL.md)과 해당 가이드의 지침을 함께 확인하고, 다른 가이드의 용어와 예시를 끌어오지 않습니다.
- 공통 렌더러를 바꿀 때는 현재 모든 가이드에 적용되는지 확인합니다. 가이드 하나에만 필요한 화면이나 규칙은 그 가이드 폴더에 둡니다.
- 빌드할 때 `guides/*/guide.md`를 찾아 홈 목록을 만듭니다. 가이드 진입 페이지는 `guides/index.html`을 공유합니다.
