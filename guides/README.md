# 가이드 추가하기

가이드 내용은 Markdown 파일로 작성합니다. 공통 렌더러가 목차, 검색, 장 이동, 본문 섹션, 프롬프트 복사, 다이어그램과 반응형 LNB를 표시합니다.

## 파일 배치

```text
assets/
  guide-runtime.js      공통 목차와 본문 렌더러
  guide-runtime.css     공통 화면과 가이드 요소 스타일
guides/
  <guide-id>/
    index.html          공통 렌더러를 연결하는 시작 페이지
    guide.md            가이드 정보, 목차, 시작 화면
    chapters/
      01-first-chapter.md
      02-next-chapter.md
```

현재 웹 개발 가이드는 [guide.md](web-development/guide.md)와 [chapters](web-development/chapters/)에 있습니다. 새 시작 페이지는 [index.html](web-development/index.html)처럼 공통 CSS와 JS를 연결하고 `data-guide="guide.md"`를 지정합니다.

## Markdown 규칙

- `guide.md` 앞부분의 YAML front matter에 가이드 ID, 제목, 설명, 사이드바 문구를 적습니다.
- `# 목차` 아래에서 `##` 제목으로 그룹을 나누고, 그룹 안에 장 Markdown 파일 링크를 순서대로 둡니다. 장 링크 순서가 LNB 순서가 됩니다.
- 각 장 파일은 `anchor` front matter, `#` 장 제목, `## 개념`, `## 실습하기`, `## 이해하기` 순서로 작성합니다.
- 목표와 직접 확인 항목은 Markdown 불릿 목록으로 씁니다.
- `### 프롬프트` 아래에는 번호 목록을 둡니다. 각 항목의 첫 문단은 복사할 프롬프트, 들여쓴 괄호 문단은 목적입니다. 항목마다 이 두 부분만 둡니다.
- Mermaid 그림은 `mermaid` 코드 펜스를 사용합니다. 기존 복합 그림은 `html-figure` 코드 펜스로 보관합니다. 새 그림은 Markdown 표나 Mermaid처럼 편집할 수 있는 형식을 우선합니다.

번호 목록과 괄호 문단은 표준 Markdown 문법입니다. 프롬프트와 목적이라는 의미는 공통 렌더러가 이 순서로 읽도록 정한 작성 규칙입니다.
