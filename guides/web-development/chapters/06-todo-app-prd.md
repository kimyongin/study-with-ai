---
anchor: lesson-06
---

# PRD에 기본 기능 추가하기

## 개념

공개 주소에 Hello World가 보입니다. 그 페이지를 오늘 할 일을 적고 끝낸 항목을 한눈에 보는 앱으로 바꾸고 싶습니다. 먼저 에이전트와 어떤 기능이 필요한지 정합니다.

**PRD**는 Product Requirements Document의 줄임말로, 한국어로는 **제품 요구사항 문서**라고 합니다. 쉽게 말해 누구를 위해 무엇을 만들고, 원하는 대로 만들어졌는지 어떻게 확인할지 적어 둔 문서입니다. 학습자는 원하는 앱을 평소 말로 설명하고, 에이전트에게 PRD를 써 달라고 요청합니다. 에이전트가 물어보는 사항에 답하고, 초안이 내가 원하는 앱을 설명하는지 확인합니다.

예를 들어 “운동하기”를 추가하면 목록에 보여야 합니다. 완료한 항목에는 표시가 붙고, 삭제한 항목은 목록에서 사라져야 합니다. 그림처럼 버튼을 누르기 전후에 어떻게 보일지 정해 두면, 구현 뒤에도 같은 기준으로 확인할 수 있습니다.

첫 버전은 화면을 열어 둔 동안 할 일을 추가하고, 완료 표시하고, 삭제할 수 있으면 됩니다. 첫 버전의 범위를 이렇게 정해 두면 에이전트도 만들 기능을 구별할 수 있습니다. 이번 장의 결과는 합의한 내용을 담은 `PRD.md`입니다.

```html-figure
<figure class="guide-figure"><h3>버튼을 누르면 화면이 어떻게 바뀔까?</h3><div class="lv-grid cols-3"><div class="lv-panel"><div class="lv-label">추가 누르기</div><div class="lv-browser"><div class="lv-browserbar"><span class="lv-windowdots" aria-hidden="true"><i></i><i></i><i></i></span><span>나의 할 일</span></div><div class="lv-browserbody"><div class="lv-list"><div class="lv-listrow"><span class="lv-check"></span><span>책 읽기</span></div><div class="lv-listrow"><span class="lv-check"></span><span><strong>운동하기</strong></span></div></div></div></div><p class="lv-note">“운동하기”가 목록에 나타납니다.</p></div><div class="lv-panel"><div class="lv-label">완료 누르기</div><div class="lv-browser"><div class="lv-browserbar"><span class="lv-windowdots" aria-hidden="true"><i></i><i></i><i></i></span><span>나의 할 일</span></div><div class="lv-browserbody"><div class="lv-list"><div class="lv-listrow"><span class="lv-check"></span><span>책 읽기</span></div><div class="lv-listrow"><span class="lv-check"></span><span><s>운동하기</s> <span class="lv-badge ok">완료</span></span></div></div></div></div><p class="lv-note">“운동하기”가 목록에 남고 완료 표시가 붙습니다.</p></div><div class="lv-panel"><div class="lv-label">삭제 누르기</div><div class="lv-browser"><div class="lv-browserbar"><span class="lv-windowdots" aria-hidden="true"><i></i><i></i><i></i></span><span>나의 할 일</span></div><div class="lv-browserbody"><div class="lv-list"><div class="lv-listrow"><span class="lv-check"></span><span>책 읽기</span></div></div></div></div><p class="lv-note">“운동하기”가 목록에서 사라집니다.</p></div></div><figcaption>각 버튼을 눌렀을 때 그림과 같은 결과가 보이는지 07장에서 확인합니다.</figcaption></figure>
```

## 실습하기

### 목표

- 첫 버전의 목표와 범위, 추가·조회·완료·삭제 기능과 공개 주소에서 확인할 방법 정하기
- 검토한 내용을 `PRD.md`로 확정하기

### 프롬프트

1. 첫 할 일 앱의 요구사항을 정하고 싶어.

   (어느 화면을 바꿀지와 이어서 쓸 요구사항 문서가 있는지 확인해요.)

2. 현재 프로젝트의 페이지와 기존 요구사항 문서가 있는지 찾아줘. 앱의 첫 버전은 화면을 열어 둔 동안 할 일을 추가·조회·완료·삭제할 수 있으면 돼. 다시 열었을 때의 저장이나 로그인은 빼고, 각 기능을 공개 주소에서 어떻게 확인할지 PRD 초안을 제안해줘. 빠진 결정은 물어보고 문서나 앱은 아직 수정하지 마.

   (어떤 버튼을 누르고 화면에 무엇이 보이면 성공인지 미리 정해요.)

3. 검토한 목표와 범위, 기능별 확인 방법을 현재 실습의 요구사항 문서로 확정해줘. 기존 문서가 없으면 실습 폴더에 요구사항 문서를 만들고, 저장한 실제 경로를 알려줘.

   (08장에서 공개 앱이 요구대로 동작하는지 확인할 기준을 PRD에 남겨요.)

## 이해하기

### 목표

- 완료와 삭제가 성공했는지 화면에서 구별하는 기준 설명하기
- 새로운 입력 상황에서 화면에 보여야 할 결과를 PRD에 적는 방법 설명하기

### 프롬프트

1. PRD대로라면 “운동하기”를 완료했을 때와 삭제했을 때 화면이 어떻게 달라져야 해?

   (비슷해 보이는 두 버튼의 결과를 화면에서 확인할 수 있는 말로 구분해요.)

2. 할 일을 쓰지 않고 추가 버튼을 누르면 어떻게 보여야 할까? 그 동작을 PRD에 어떻게 적으면 돼?

   (입력하지 않은 경우처럼 문서에 없는 상황을 찾아 확인할 기준을 적어 봐요.)

