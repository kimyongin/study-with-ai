---
anchor: lesson-11
---

# 데이터베이스에서 할 일 다루기

## 개념

할 일을 저장할 **테이블**을 만듭니다. 테이블은 여러 항목을 줄과 칸으로 모아 둔 곳입니다. “책 읽기”를 넣어 둔 다음 “운동하기”를 추가하고, 찾아보고, 완료로 표시하고, 삭제합니다. 할 때마다 “운동하기” 한 줄이 어떻게 달라졌는지 봅니다.

제목이 같은 할 일이 두 개 있으면 **할 일 번호**로 원하는 항목을 찾습니다. 그림에서 쓰는 번호와 내 실습에서 나온 번호가 다르면 실제 번호를 확인합니다.

그림 아래 SQL 예시는 에이전트가 데이터베이스에 어떤 명령을 보내는지 더 알고 싶을 때 읽어 보세요.

```html-figure
<figure class="guide-figure"><h3>할 일 하나를 바꾸면 테이블이 어떻게 달라질까?</h3><div class="lv-grid cols-2"><div class="lv-panel "><div class="lv-label">추가</div><div class="lv-tablewrap"><table class="lv-table"><thead><tr><th>ID</th><th>제목</th><th>완료</th></tr></thead><tbody><tr><td>1</td><td>책 읽기</td><td>아니오</td></tr><tr><td class="lv-match">2</td><td class="lv-match">운동하기</td><td class="lv-match">아니오</td></tr></tbody></table></div><span class="lv-badge ok">새 행 2 생성</span><div class="lesson-sql"><div class="lesson-sql-title">SQL 예시</div><pre class="lv-code">INSERT INTO tasks (id, title, done)
VALUES (2, '운동하기', FALSE);</pre></div></div><div class="lv-panel "><div class="lv-label">조회</div><div class="lv-tablewrap"><table class="lv-table"><thead><tr><th>ID</th><th>제목</th><th>완료</th></tr></thead><tbody><tr><td>1</td><td>책 읽기</td><td>아니오</td></tr><tr><td class="lv-match">2</td><td class="lv-match">운동하기</td><td class="lv-match">아니오</td></tr></tbody></table></div><span class="lv-badge plain">행 2 조회 · 원본 유지</span><div class="lesson-sql"><div class="lesson-sql-title">SQL 예시</div><pre class="lv-code">SELECT id, title, done
FROM tasks
WHERE id = 2;</pre></div></div><div class="lv-panel "><div class="lv-label">완료 표시</div><div class="lv-tablewrap"><table class="lv-table"><thead><tr><th>ID</th><th>제목</th><th>완료</th></tr></thead><tbody><tr><td>1</td><td>책 읽기</td><td>아니오</td></tr><tr><td>2</td><td>운동하기</td><td class="lv-match">예</td></tr></tbody></table></div><span class="lv-badge ok">행 2 완료 여부 변경</span><div class="lesson-sql"><div class="lesson-sql-title">SQL 예시</div><pre class="lv-code">UPDATE tasks
SET done = TRUE
WHERE id = 2;</pre></div></div><div class="lv-panel "><div class="lv-label">삭제</div><div class="lv-tablewrap"><table class="lv-table"><thead><tr><th>ID</th><th>제목</th><th>완료</th></tr></thead><tbody><tr><td>1</td><td>책 읽기</td><td>아니오</td></tr></tbody></table></div><span class="lv-badge no">행 2 삭제</span><div class="lesson-sql"><div class="lesson-sql-title">SQL 예시</div><pre class="lv-code">DELETE FROM tasks
WHERE id = 2;</pre></div></div></div><figcaption>조회할 때는 테이블이 그대로입니다. 추가·수정·삭제는 2번 “운동하기”에만 적용되므로 1번 “책 읽기”는 그대로 남습니다. SQL 예시는 tasks 테이블에 1번 “책 읽기”가 들어 있고 2번은 비어 있는 상태에서 시작합니다.</figcaption></figure>
```

### 참고 자료

- [Supabase 공식 데이터베이스 스킬](https://supabase.com/docs/guides/ai-tools/ai-skills#supabase-postgres-best-practices)

## 실습하기

### 목표

- 앞 장의 프로젝트와 스킬을 사용해 기존 접근 설정을 유지하면서 할 일을 추가·조회·수정·삭제하기
- 각 작업 뒤 테이블의 변화를 살피고, “운동하기”를 지운 뒤 “책 읽기”가 남는지 확인하기

### 프롬프트

1. 데이터베이스에서 할 일을 추가하고, 조회하고, 수정하고, 삭제해 보고 싶어.

   (운영 데이터와 구분되는 실습 환경이 맞는지 확인해요.)

2. 현재 실습용으로 확인한 Supabase 프로젝트에서 쓸 수 있는 할 일 테이블과 스킬을 찾아줘. 실제 프로젝트 이름과 테이블 이름을 알려주고, 테이블이 없으면 가명 데이터로 실습할 구조를 제안해줘. 프로젝트나 테이블을 구분하기 어렵다면 먼저 물어보고 앱과 기존 데이터는 변경하지 마.

   (실습할 테이블과 시작에 필요한 데이터를 확인해요.)

3. 내가 확인한 실습용 프로젝트에서 합의한 방법으로 할 일 테이블을 준비해줘. 예시로 “책 읽기”를 넣고 실제 테이블 이름과 항목의 ID를 알려줘.

   (나중에 “운동하기”를 지워도 “책 읽기”가 남는지 확인할 수 있게 미리 넣어 둬요.)

4. 실습용 할 일 목록에 “운동하기”를 추가하고 새 항목 번호를 알려줘.

   (새로 생긴 행을 다음 작업에서도 정확히 찾을 수 있게 번호를 확인해요.)

5. 새 항목 번호로 “운동하기”를 찾아줘. 조회 전후에 테이블이 바뀌었는지도 알려줘.

   (“운동하기”를 찾아도 테이블의 내용이 바뀌지 않는지 확인해요.)

6. 방금 찾은 “운동하기”만 완료로 바꿔줘. 테이블에서 무엇이 달라졌는지 보여줘.

   (수정했을 때 어느 행의 어떤 값이 바뀌는지 확인해요.)

7. 지울 “운동하기”의 번호를 먼저 보여줘. 내가 확인하면 그 항목만 삭제하고 “책 읽기”가 남았는지 확인해줘.

   (지우려는 행의 번호와 실제로 사라진 행을 비교해요.)

## 이해하기

### 목표

- 할 일을 조회할 때와 완료 상태를 수정할 때 테이블이 어떻게 달라지는지 설명하기
- 제목이 같은 할 일을 번호로 구별하는 이유 설명하기

### 프롬프트

1. “운동하기”를 찾을 때와 완료로 바꿀 때 테이블은 각각 어떻게 됐어? 더 알고 싶으면 어떤 SQL 명령을 썼는지도 설명해줘.

   (테이블을 읽는 일과 내용을 바꾸는 일의 차이를 실제 결과로 설명해요.)

2. “운동하기”가 두 줄에 있으면 그중 하나만 완료하려고 할 때 어떤 값으로 구별해야 해?

   (제목이 같아도 한 행을 고를 수 있는 기준을 찾아봐요.)

