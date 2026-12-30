---
anchor: chapter-19
---

# 내 할 일만 저장하고 보기

## 개념

민지와 준호가 각자 “운동하기”를 적었다고 해 봅시다. 민지로 들어가면 민지의 할 일만 보이고, 준호로 들어가면 준호의 할 일만 보여야 합니다.

에이전트에게 할 일마다 누가 적었는지 기록하고, 그 사람만 보거나 바꿀 수 있게 해 달라고 요청합니다. 내 계정에서 할 일을 하나 추가한 뒤 다른 계정으로 바꿔, 방금 적은 항목이 보이지 않는지 확인합니다.

할 일 번호는 어느 항목인지 구별하고, **사용자 ID**(Identifier)는 그 항목의 주인을 구별합니다. 아래 표와 SQL 예시는 이 두 값이 어떻게 쓰이는지 더 보고 싶을 때 참고하세요.

```html-figure
<figure class="lesson-visual"><h3>같은 제목인데 완료 표시가 다른 이유</h3><div class="lv-grid cols-2"><div class="lv-panel"><div class="lv-label">민지로 로그인</div><div class="lv-browser"><div class="lv-browserbody"><strong>나의 할 일</strong><div class="lv-listrow"><span class="lv-check on" aria-hidden="true">✓</span><span>운동하기</span><span>완료</span></div></div></div></div><div class="lv-panel"><div class="lv-label">준호로 로그인</div><div class="lv-browser"><div class="lv-browserbody"><strong>나의 할 일</strong><div class="lv-listrow"><span class="lv-check" aria-hidden="true"></span><span>운동하기</span><span>미완료</span></div></div></div></div></div><figcaption>민지가 자기 “운동하기”를 완료해도 준호의 “운동하기”는 미완료로 남습니다.</figcaption></figure><figure class="lesson-visual crud-owners"><h3>사용자 ID로 내 할 일을 고르는 방법</h3><p>민지 <code>u1</code> · 준호 <code>u2</code> (설명용 ID)</p><div class="lv-grid cols-2"><div class="lv-panel"><div class="lv-label">추가</div><div class="lv-tablewrap"><table class="lv-table"><thead><tr><th>ID</th><th>제목</th><th>완료</th><th class="lv-match">사용자 ID</th></tr></thead><tbody><tr><td>1</td><td>책 읽기</td><td>아니오</td><td class="lv-match">u1</td></tr><tr><td>2</td><td>운동하기</td><td>아니오</td><td class="lv-match">u2</td></tr><tr><td>3</td><td>운동하기</td><td>아니오</td><td class="lv-match">u1</td></tr></tbody></table></div><span class="lv-badge ok">추가 뒤 테이블 · 민지의 3번 생성</span><details class="lesson-sql"><summary>SQL 예시 보기</summary><pre class="lv-code">INSERT INTO tasks (id, title, done, <mark>user_id</mark>)
VALUES (3, '운동하기', FALSE, <mark>'u1'</mark>);</pre></details></div><div class="lv-panel"><div class="lv-label">조회</div><div class="lv-tablewrap"><table class="lv-table"><thead><tr><th>ID</th><th>제목</th><th>완료</th><th class="lv-match">사용자 ID</th></tr></thead><tbody><tr><td>1</td><td>책 읽기</td><td>아니오</td><td class="lv-match">u1</td></tr><tr><td>3</td><td>운동하기</td><td>아니오</td><td class="lv-match">u1</td></tr></tbody></table></div><span class="lv-badge plain">민지의 조회 결과 · 1번과 3번</span><details class="lesson-sql"><summary>SQL 예시 보기</summary><pre class="lv-code">SELECT id, title, done, <mark>user_id</mark>
FROM tasks
<mark>WHERE user_id = 'u1'</mark>;</pre></details></div><div class="lv-panel"><div class="lv-label">완료 표시</div><div class="lv-tablewrap"><table class="lv-table"><thead><tr><th>ID</th><th>제목</th><th>완료</th><th class="lv-match">사용자 ID</th></tr></thead><tbody><tr><td>1</td><td>책 읽기</td><td>아니오</td><td class="lv-match">u1</td></tr><tr><td>2</td><td>운동하기</td><td>아니오</td><td class="lv-match">u2</td></tr><tr><td>3</td><td>운동하기</td><td>예</td><td class="lv-match">u1</td></tr></tbody></table></div><span class="lv-badge ok">수정 뒤 테이블 · 민지의 3번 완료</span><details class="lesson-sql"><summary>SQL 예시 보기</summary><pre class="lv-code">UPDATE tasks
SET done = TRUE
WHERE id = 3
  <mark>AND user_id = 'u1'</mark>;</pre></details></div><div class="lv-panel"><div class="lv-label">삭제</div><div class="lv-tablewrap"><table class="lv-table"><thead><tr><th>ID</th><th>제목</th><th>완료</th><th class="lv-match">사용자 ID</th></tr></thead><tbody><tr><td>1</td><td>책 읽기</td><td>아니오</td><td class="lv-match">u1</td></tr><tr><td>2</td><td>운동하기</td><td>아니오</td><td class="lv-match">u2</td></tr></tbody></table></div><span class="lv-badge no">삭제 뒤 테이블 · 민지의 3번 삭제</span><details class="lesson-sql"><summary>SQL 예시 보기</summary><pre class="lv-code">DELETE FROM tasks
WHERE id = 3
  <mark>AND user_id = 'u1'</mark>;</pre></details></div></div><figcaption>강조한 부분은 11장에 없던 사용자 ID 칸과 값, 사용자 ID를 비교하는 조건입니다. 실제 앱에서는 로그인한 사람의 ID를 사용합니다.</figcaption></figure>
```

## 실습하기

### 목표

- 로그인한 사람이 자기 할 일만 보거나 바꿀 수 있도록 연결하기
- 추가한 할 일과 완료 표시가 다시 열어도 남는지 확인하기
- 다른 계정과 로그인하지 않은 상태를 먼저 시험하고, 내 계정에서 테스트 항목을 지우기

### 안내

원하는 동작을 이해하도록 대화하는 단계입니다. 지금 열린 실습 프로젝트의 상황을 바탕으로 방법을 설명합니다.

### 프롬프트

1. 로그인한 사람이 자기 할 일만 보고 바꿀 수 있게 하고 싶어.

   (앞 장에서 확인한 계정을 할 일의 주인과 연결해요.)

2. 지금 앱이 할 일을 어디에 저장하고 어디서 가져오는지 봐줘. 사람마다 자기 목록을 보려면 어디를 바꿔야 해?

   (할 일을 저장할 때 주인을 어떻게 함께 기록할지 알아봐요.)

3. 사람마다 자기 할 일만 보고 바꿀 수 있게 하려면 어디에서 확인하면 돼?

   (데이터베이스가 할 일을 보여 주거나 바꿔 줘도 되는 기준을 확인해요.)

4. 확인한 방법으로 내 할 일만 보이게 해줘. 이미 연결한 추가·완료·삭제도 내 할 일에만 적용되게 해줘.

   (정한 규칙이 조회뿐 아니라 기존 버튼에도 적용되도록 해요.)

5. 내 계정으로 “운동하기”를 추가하고 완료해줘. 앱을 다시 열었을 때 완료 표시가 남아 있는지 확인해줘.

   (내 계정에서 바꾼 값이 앱을 다시 열어도 남는지 확인해요.)

6. 다른 계정이나 로그인하지 않은 상태에서 방금 저장한 “운동하기”가 보이는지 확인해줘. 다른 계정이 그 항목을 바꿀 수 없는지도 확인해줘.

   (다른 계정으로 열었을 때 내 할 일이 보이거나 바뀌지 않는지 확인해요.)

7. 내 계정으로 돌아가 테스트한 “운동하기”를 지워줘. 앱을 다시 열어도 목록에 없는지 확인해줘.

   (내 계정에서 삭제한 결과도 앱을 다시 열어 확인해요.)

## 이해하기

### 목표

- 할 일 번호와 사용자 ID가 각각 무엇을 구별하는지 설명하기
- 로그인한 사람을 확인하는 일과 그 사람이 자신의 할 일에만 접근하게 하는 일의 차이 설명하기

### 프롬프트

1. 민지와 준호가 둘 다 “운동하기”를 적었어. 두 항목과 그 주인을 각각 어떻게 구별해?

   (할 일 번호와 사용자 ID가 각각 무엇을 가리키는지 같은 제목의 예로 살펴봐요.)

2. 민지로 로그인했는데 준호의 할 일을 볼 수 없는 건 왜 그래? RLS라는 규칙이 어디에서 무엇을 확인하는지도 알려줘.

   (로그인 확인과 특정 할 일에 대한 접근 판단이 어디에서 이뤄지는지 짚어 봐요.)

