// Sequence entries follow the order of the sequence cards in each lesson.
const lessonDiagrams = {
  'setup-5': [
    `sequenceDiagram
    autonumber
    actor D as 개발자
    participant B as 브라우저
    participant S as 로컬 웹 서버
    D->>S: Python 웹 서버 켜기
    D->>B: Hello World 주소 열기
    B->>S: 페이지 요청
    S-->>B: 200과 Hello World 파일
    D->>B: 없는 파일 주소 열기
    B->>S: 없는 파일 요청
    S-->>B: 404 안내
    D->>S: 웹 서버 끄기
    D->>B: Hello World 주소 다시 열기
    B--xS: 응답할 서버가 없음`,
  ],
  'chapter-5': [
    `sequenceDiagram
    autonumber
    actor D as 개발자
    participant A as 코딩 에이전트
    participant G as GitHub 저장소
    participant P as GitHub Pages
    D->>A: 확인한 Hello World 파일을 공개해줘
    A->>G: 승인받은 site 파일 푸시
    G->>P: 공개 사이트에 Hello World 반영
    A-->>D: 확인한 공개 주소 전달`,
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저
    participant P as GitHub Pages
    U->>B: 공개 주소 열기
    B->>P: 공개 페이지 요청
    P-->>B: Hello World가 적힌 HTML
    B-->>U: Hello World 표시`,
  ],
  'chapter-14': [
    `sequenceDiagram
    autonumber
    actor D as 개발자
    participant A as 코딩 에이전트
    participant G as GitHub 저장소
    participant P as GitHub Pages
    D->>A: 기존 공개 주소에 할 일 앱을 올려줘
    A->>G: 확인받은 앱 파일 푸시
    G->>P: 같은 주소에 새 파일 반영
    A-->>D: 배포 결과와 공개 주소 전달`,
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant C as 컴퓨터 브라우저
    participant P as GitHub Pages
    participant M as 휴대폰 브라우저
    U->>C: 공개 주소 열기
    C->>P: 앱 파일 요청
    P-->>C: 할 일 앱 파일
    U->>C: 운동하기 추가
    C-->>U: 컴퓨터 목록에 운동하기 표시
    Note over C: 할 일은 이 브라우저 안에만 있음
    U->>M: 같은 공개 주소 열기
    M->>P: 앱 파일 요청
    P-->>M: 같은 할 일 앱 파일
    M-->>U: 휴대폰에는 빈 목록 표시`,
  ],
  'chapter-16': [
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저
    participant A as Supabase API
    participant D as 데이터베이스
    U->>B: 할 일 목록 열기
    B->>A: 책 읽기가 있는 할 일 목록 요청
    A->>D: 읽을 수 있는 항목 조회
    D-->>A: 번호 1 · 제목 책 읽기 · 미완료
    A-->>B: 제목과 완료 여부를 담은 JSON
    B-->>U: 책 읽기 표시
    Note over A,D: 임시로 읽기를 허용했다면 확인 후 설정 복원`,
  ],
  'chapter-18': [
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저
    participant S as Supabase Auth
    participant G as Google
    U->>B: Google로 로그인 클릭
    B->>S: Google 로그인 시작 요청
    S-->>B: Google로 이동할 주소
    B->>G: Google 로그인 화면 열기
    U->>G: 본인 확인 및 동의
    G-->>S: OAuth 확인 결과 (브라우저 경유)
    S-->>B: 등록한 앱 주소로 돌아가기
    B->>S: 앱 세션 확인
    B-->>U: 로그인한 화면 표시`,
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저의 앱
    participant S as Supabase Auth
    U->>B: 로그아웃 클릭
    B->>S: 로그아웃 요청
    S-->>B: 로그아웃 결과
    B-->>U: 로그인 표시를 없앤 화면`,
  ],
  'chapter-19': [
    `sequenceDiagram
    autonumber
    actor U as 민지
    participant B as 브라우저
    participant A as Supabase API
    participant D as 데이터베이스
    U->>B: 내 운동하기에 완료 표시
    B->>A: 내 항목 수정 요청
    A->>D: 민지로 확인된 요청
    Note over D: RLS로 요청한 사람과 항목 주인 비교
    D-->>A: 민지 소유 항목 · 수정됨
    A-->>B: 저장 결과
    B-->>U: 완료 표시
    U->>B: 준호 항목 수정 시도
    B->>A: 준호 항목 수정 요청
    A->>D: 이번에도 민지로 확인된 요청
    D-->>A: 준호 소유 항목 · 수정되지 않음
    A-->>B: 항목이 바뀌지 않았다는 결과`,
  ],
  'chapter-20': [
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 컴퓨터 브라우저
    participant G as Google
    participant D as Supabase
    participant M as 휴대폰 브라우저
    U->>B: 공개 주소에서 Google 로그인 시작
    B->>G: Google 로그인 화면 열기
    U->>G: Google 계정 확인
    G-->>D: 로그인 결과 전달 (브라우저 경유)
    D-->>B: 공개 앱으로 돌아가기
    B-->>U: 로그인한 계정 표시
    U->>B: 운동하기 추가
    B->>D: 내 목록에 운동하기 저장 요청
    D-->>B: 저장 결과
    U->>M: 공개 주소에서 같은 계정으로 로그인
    M->>D: 내 목록 요청
    D-->>M: 저장한 운동하기
    M-->>U: 운동하기 표시`,
  ],
};

// Text alternatives describe the actual comparison panels and data tables.
const lessonFigureAlternatives = {
  'chapter-19': `#### 내 할 일 테이블에서 해보는 CRUD

민지 u1 · 준호 u2 (설명용 ID)

**Create · 추가**

| ID | 제목 | 완료 | **사용자 ID** |
| --- | --- | --- | --- |
| 1 | 책 읽기 | 아니오 | **u1** |
| 2 | 운동하기 | 아니오 | **u2** |
| 3 | 운동하기 | 아니오 | **u1** |

추가 뒤 테이블 · 민지의 3번 생성

    INSERT INTO tasks (id, title, done, user_id)
    VALUES (3, '운동하기', FALSE, 'u1');

**Read · 조회**

| ID | 제목 | 완료 | **사용자 ID** |
| --- | --- | --- | --- |
| 1 | 책 읽기 | 아니오 | **u1** |
| 3 | 운동하기 | 아니오 | **u1** |

민지의 조회 결과 · 1번과 3번

    SELECT id, title, done, user_id
    FROM tasks
    WHERE user_id = 'u1';

**Update · 완료 처리**

| ID | 제목 | 완료 | **사용자 ID** |
| --- | --- | --- | --- |
| 1 | 책 읽기 | 아니오 | **u1** |
| 2 | 운동하기 | 아니오 | **u2** |
| 3 | 운동하기 | 예 | **u1** |

수정 뒤 테이블 · 민지의 3번 완료

    UPDATE tasks
    SET done = TRUE
    WHERE id = 3
      AND user_id = 'u1';

**Delete · 삭제**

| ID | 제목 | 완료 | **사용자 ID** |
| --- | --- | --- | --- |
| 1 | 책 읽기 | 아니오 | **u1** |
| 2 | 운동하기 | 아니오 | **u2** |

삭제 뒤 테이블 · 민지의 3번 삭제

    DELETE FROM tasks
    WHERE id = 3
      AND user_id = 'u1';

강조한 부분은 11장에 없던 사용자 ID 칸과 값, 사용자 ID를 비교하는 조건입니다. 실제 앱에서는 로그인한 사람의 ID를 사용합니다.`,
  'chapter-11': `#### 할 일 테이블에서 해보는 CRUD

| 작업 | 1번 책 읽기 | 2번 운동하기 |
| --- | --- | --- |
| 추가 | 그대로 남음 | 미완료로 추가 |
| 조회 | 그대로 남음 | 미완료 상태를 확인, 테이블은 그대로 |
| 수정 | 그대로 남음 | 완료로 바뀜 |
| 삭제 | 그대로 남음 | 테이블에서 사라짐 |

SQL 예시는 tasks 테이블에 1번 “책 읽기”가 들어 있고 2번은 비어 있는 상태에서 시작합니다.

**추가**

    INSERT INTO tasks (id, title, done)
    VALUES (2, '운동하기', FALSE);

**조회**

    SELECT id, title, done
    FROM tasks
    WHERE id = 2;

**수정**

    UPDATE tasks
    SET done = TRUE
    WHERE id = 2;

**삭제**

    DELETE FROM tasks
    WHERE id = 2;`,
  'setup-3': `#### 화면을 바꾼 뒤 같은 동작 확인하기

디자인을 바꾸기 전에는 기본 목록으로, 바꾼 뒤에는 체크 표시가 있는 목록으로 보입니다. 두 화면 모두 완료 버튼을 누른 “운동하기”가 목록에 남고 완료 표시가 보입니다.`,
  'chapter-13': `내 컴퓨터의 로컬 저장소에 Hello World, 공통 지침, 두 스킬의 변경을 커밋합니다. 푸시하면 그 기록이 GitHub의 원격 저장소로 전달되고, GitHub 웹에서 파일과 기록을 확인할 수 있습니다.`,
  'chapter-5': `#### Hello World를 공개하는 흐름

학습자가 확인한 site/ 파일을 GitHub에 올리고 GitHub Pages에 게시합니다. 브라우저는 공개 주소에서 GitHub Pages가 보낸 Hello World HTML을 받습니다. 함께 게시한 학습 로그는 /daily/에서 열 수 있습니다.`,

  'setup-1': `#### 직접 연 HTML 파일

에이전트가 실습 폴더에 site/index.html을 저장합니다. 학습자가 파일을 직접 열면 브라우저가 파일 내용을 표시합니다.`,
  'chapter-1': `#### 버튼을 누르면 화면이 어떻게 바뀔까?

추가를 누르면 “책 읽기” 밑에 “운동하기”가 나타납니다. 완료를 누르면 “운동하기”가 목록에 남고 완료 표시가 붙습니다. 삭제를 누르면 “운동하기”가 사라지고 “책 읽기”만 남습니다.`,
  'chapter-14': `#### 같은 페이지를 로컬과 공개 주소에서 열면

로컬 주소에서는 Python 서버가 바뀐 파일을 보내므로 할 일 앱이 보입니다. 공개 주소에서는 GitHub Pages가 이전에 게시한 파일을 보내므로 Hello World가 보입니다. 게시한 뒤에는 공개 주소에서도 할 일 앱을 확인합니다.

#### 두 브라우저에서 같은 주소 열기

컴퓨터에서 공개 주소를 열어 앱 파일을 받은 뒤 “운동하기”를 추가합니다. 항목은 컴퓨터 브라우저 안에만 남습니다. 휴대폰에서 같은 주소를 열면 GitHub Pages가 같은 앱 파일을 보내지만, 휴대폰에는 빈 목록이 보입니다.`,
  'setup-7': `#### 학습 내용으로 반복 작업을 맡길 스킬 준비

학습자가 실습에 필요한 지침을 전달합니다. 에이전트는 그 내용을 바탕으로 실습 폴더에 공통 지침과 두 스킬을 만듭니다. 실습이 끝나면 학습 로그를 남기고, 요청을 받으면 작업 흐름을 설명합니다.`,
  'chapter-15': `#### 실습에 쓸 Supabase 프로젝트 고르기

에이전트가 Supabase CLI로 프로젝트 목록을 확인합니다. 그중 실습용 프로젝트를 골라 접근할 수 있는지 확인합니다. 이 프로젝트의 데이터베이스를 할 일 실습에 사용합니다.`,
};
