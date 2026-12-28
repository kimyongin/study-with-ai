// Sequence entries follow the order of the sequence cards in each lesson.
const lessonDiagrams = {
  'setup-1': [
    `sequenceDiagram
    autonumber
    actor D as 개발자
    participant A as 코딩 에이전트
    participant P as 내 실습 폴더
    D->>A: 제목을 오늘의 할 일로 바꿔줘
    A->>P: 제목이 들어 있는 파일 찾기
    A->>P: 제목 수정 및 저장
    A->>P: 저장된 제목 확인
    A-->>D: 바뀐 파일과 결과 보여주기`,
  ],
  'chapter-13': [
    `sequenceDiagram
    autonumber
    actor D as 개발자
    participant A as 코딩 에이전트
    participant P as 내 컴퓨터 (Git)
    participant G as GitHub 저장소
    D->>A: 제목을 오늘의 할 일로 바꿔줘
    A->>P: 제목을 바꿔 파일에 저장
    A->>P: 커밋으로 변경 기록
    P->>G: 승인 후 푸시
    A-->>D: 저장소에 올라간 변경 확인`,
    `sequenceDiagram
    autonumber
    participant G as GitHub 저장소
    participant P as GitHub Pages
    participant B as 브라우저
    actor U as 사용자
    G->>P: 선택한 파일을 웹페이지로 게시
    U->>B: 공개된 앱 주소 열기
    B->>P: 할 일 페이지 요청
    P-->>B: 게시된 할 일 페이지
    B-->>U: 바뀐 제목 표시
    Note over G,P: 실제 게시는 05장에서 실습`,
  ],
  'chapter-2': [
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저 (클라이언트)
    participant S as 서버
    U->>B: 할 일 목록 열기
    B->>S: 저장된 목록을 보내 달라고 요청
    S-->>B: 응답 (책 읽기, 운동하기)
    B-->>U: 목록을 화면에 표시`,
  ],
  'chapter-3': [
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저
    participant D as DNS
    participant S as 웹 서버
    U->>B: 예시 URL https://example.com/tasks 입력
    B->>D: example.com 도메인의 IP 주소 질문
    D-->>B: IP 주소 응답
    B->>S: 연결 후 /tasks 경로 요청
    S-->>B: 페이지 응답
    B-->>U: 웹페이지 표시
    Note over B,S: 로컬 주소에서 8080은 포트 번호`,
  ],
  'chapter-4': [
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저
    participant S as 웹 서버
    U->>B: 할 일 목록 열기
    B->>S: HTTP 요청 GET /tasks
    S-->>B: 상태 코드 200 · 본문에는 운동하기
    B-->>U: 운동하기를 화면에 표시
    Note over B,S: 요청한 페이지가 없으면 404가 올 수 있음`,
  ],
  'chapter-5': [
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저 (프론트엔드)
    participant S as 백엔드
    participant D as 데이터베이스
    U->>B: 운동하기를 적고 추가 클릭
    B->>S: 할 일 추가 요청
    S->>D: 입력 확인 후 새 항목 저장
    D-->>S: 저장 결과
    S-->>B: 성공 또는 실패 응답
    B-->>U: 성공하면 목록 갱신 · 실패하면 안내
    Note over B,D: 앞으로 만들 구조를 보여주는 예시`,
  ],
  'setup-5': [
    `sequenceDiagram
    autonumber
    actor D as 개발자
    participant A as 코딩 에이전트
    participant P as 내 PC
    participant S as 로컬 개발 서버
    D->>A: 내 컴퓨터에서 페이지가 열리게 준비해줘
    A->>P: Node.js와 npm 확인
    A->>P: 승인 후 필요한 도구와 실행 설정 준비
    A->>S: 서버를 127.0.0.1:8080에서 실행
    A-->>D: 확인한 로컬 주소 전달`,
    `sequenceDiagram
    autonumber
    actor D as 개발자
    participant B as 브라우저
    participant S as 로컬 개발 서버
    D->>B: 로컬 주소 열기
    B->>S: 시작 페이지 요청
    S-->>B: 시작 페이지 파일
    B-->>D: 시작 페이지 표시`,
  ],
  'setup-3': [
    `sequenceDiagram
    autonumber
    actor D as 개발자
    participant A as 코딩 에이전트
    participant P as 내 PC
    participant B as 브라우저
    D->>A: 입력칸과 추가 버튼이 있는 앱을 만들어줘
    A->>P: 할 일 앱 파일 작성과 저장
    A->>B: 로컬 주소에서 동작 확인
    A-->>D: 실행 주소와 확인한 결과 전달`,
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저
    participant S as 로컬 개발 서버
    U->>B: 로컬 주소 열기
    B->>S: 앱 페이지 요청
    S-->>B: HTML·CSS·JavaScript 파일
    U->>B: 운동하기 입력 후 추가 클릭
    B->>B: 실행 중인 목록에 항목 추가
    B-->>U: 새 항목이 들어간 목록 표시`,
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저
    participant L as 실행 중인 목록
    U->>B: 운동하기 완료 클릭
    B->>L: 완료 상태 변경
    L-->>B: 바뀐 목록
    B-->>U: 완료 표시
    U->>B: 운동하기 삭제 클릭
    B->>L: 해당 항목 제거
    L-->>B: 남은 목록
    B-->>U: 항목을 뺀 화면 표시`,
  ],
  'chapter-7': [
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저의 앱
    participant L as localStorage
    U->>B: 운동하기 추가
    B->>L: 갱신된 목록 저장
    B-->>U: 새 할 일 표시
    U->>B: 페이지 새로고침
    B->>L: 같은 주소의 목록 읽기
    L-->>B: 저장된 목록
    B-->>U: 운동하기 다시 표시
    Note over B,L: 다른 브라우저에는 이 저장 공간이 따로 있음`,
  ],
  'chapter-14': [
    `sequenceDiagram
    autonumber
    actor D as 개발자
    participant A as 코딩 에이전트
    participant P as 내 PC (Git)
    participant G as GitHub 저장소
    participant W as GitHub Pages
    D->>A: 앱도 인터넷에서 열 수 있게 해줘
    A->>P: 공개할 파일과 배포 설정 준비
    P->>G: 확인받은 변경 푸시
    G->>W: 앱과 리포트 파일 배포
    A-->>D: 앱과 기존 리포트 주소 확인`,
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저
    participant P as GitHub Pages
    U->>B: 배포된 앱 주소 열기
    B->>P: 앱 파일 요청
    P-->>B: 배포된 HTML·CSS·JavaScript
    B-->>U: 할 일 화면 표시`,
  ],
  'chapter-12': [
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저
    participant A as 할 일 API
    participant D as 데이터베이스
    U->>B: 민지의 할 일 목록 열기
    B->>A: 예시 요청 GET /tasks
    A->>D: 해당 목록 조회
    D-->>A: 제목 운동하기 · 완료 아니오
    A-->>B: JSON 응답 (title: 운동하기, done: false)
    B-->>U: 운동하기 표시 · 체크박스는 비워 둠`,
  ],
  'setup-6': [
    `sequenceDiagram
    autonumber
    actor D as 개발자
    participant A as 코딩 에이전트
    participant P as 내 PC (Supabase CLI)
    participant S as Supabase Cloud
    D->>A: 연습 프로젝트를 사용할 준비를 해줘
    A->>P: 명령 도구와 로그인 상태 확인
    A->>P: 승인 후 필요한 도구와 연결 설정 준비
    P->>S: 승인받은 연습 프로젝트에 연결
    S-->>P: 프로젝트 접속 결과
    A-->>D: 내 컴퓨터와 인터넷에서 준비한 것 설명`,
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저의 앱
    participant A as Supabase API
    participant D as 원격 데이터베이스
    U->>B: 할 일 앱 열기
    B->>A: 연습 목록 조회 요청
    A->>D: 접근이 허용된 항목 조회
    D-->>A: 읽을 수 있는 항목
    A-->>B: 목록 응답
    B-->>U: 연습 목록 표시
    Note over U,D: 앱 연결은 23장에서 실습`,
  ],
  'chapter-11': [
    `sequenceDiagram
    autonumber
    actor D as 개발자
    participant S as SQL 도구
    participant T as 연습용 데이터베이스
    D->>S: 운동하기를 완료로 바꿔줘
    S->>T: 두 번째 행만 수정
    T-->>S: 수정 결과
    S-->>D: 운동하기의 새 상태와 그대로인 책 읽기 확인
    Note over S,T: CRUD 실습은 연습 표에서만 진행 · RLS 유지`,
  ],
  'chapter-16': [
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저
    participant A as Supabase API
    participant D as 데이터베이스
    U->>B: 연습 목록 열기
    B->>A: 책 읽기가 있는 연습 목록 요청
    A->>D: 읽을 수 있는 항목 조회
    D-->>A: 번호 1 · 제목 책 읽기
    A-->>B: 조회 결과 JSON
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
    actor U as 사용자 (민지)
    participant B as 브라우저
    participant A as Supabase API
    participant D as 데이터베이스
    U->>B: 내 운동하기에 완료 표시
    B->>A: 내 할 일 수정 요청과 로그인 정보
    A->>D: 민지의 요청으로 t1 수정
    Note over D: RLS가 민지가 주인인 것을 확인
    D-->>A: 저장 성공
    A-->>B: 성공 결과
    B-->>U: 완료 표시`,
    `sequenceDiagram
    autonumber
    actor U as 사용자 (민지)
    participant B as 브라우저
    participant A as Supabase API
    participant D as 데이터베이스
    U->>B: 준호의 운동하기 수정 시도
    B->>A: 타인의 할 일 수정 요청과 로그인 정보
    A->>D: 민지의 요청으로 t3 수정 시도
    Note over D: RLS가 준호 소유인 행을 보호
    D-->>A: 수정되지 않음
    A-->>B: 거부 또는 바뀐 행 없음
    B-->>U: 성공을 표시하지 않음`,
  ],
  'chapter-20': [
    `sequenceDiagram
    autonumber
    actor D as 개발자
    participant A as 코딩 에이전트
    participant P as 내 PC (Git)
    participant G as GitHub 저장소
    participant W as GitHub Pages
    participant S as Supabase
    D->>A: 할 일 추가 기능을 개선해줘
    A->>P: 앱 파일 수정
    opt 데이터베이스 설정 변경이 필요한 경우
      A->>S: 승인받은 표와 접근 규칙을 반영
    end
    P->>G: 승인받은 변경 푸시
    G->>W: 앱 파일 배포`,
    `sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저
    participant P as GitHub Pages
    participant A as Supabase API
    participant D as 데이터베이스
    U->>B: 공개 앱 주소 열기
    B->>P: 화면 파일 요청
    P-->>B: 배포된 화면 파일
    U->>B: 로그인한 상태에서 운동하기 추가
    B->>A: 할 일 추가 요청
    A->>D: 접근 규칙을 확인하고 새 항목 저장
    D-->>A: 저장 결과
    A-->>B: 저장 성공 응답
    B-->>U: 새 할 일 표시
    Note over U,D: 다른 기기에서 같은 목록을 다시 불러와 확인`,
  ],
};

// Text alternatives describe the actual comparison panels and data tables.
const lessonFigureAlternatives = {
  'setup-2': `#### 한 저장소에서 서비스와 학습 기록을 관리

- 내 컴퓨터의 todo-web 폴더에서 코딩 에이전트가 작업한다. site 폴더에는 앱 파일을, 그 안의 daily 폴더에는 날짜별 학습 기록을 둔다.
- 커밋하고 푸시하면 파일과 변경 기록이 GitHub 공개 저장소에 올라간다. 멘토는 같은 저장소에서 리포트와 코드 변경 이력을 볼 수 있다.`,
  'setup-7': `#### 반복되는 지시는 프로젝트에 한 번만 등록

등록 전에는 작업 방식과 리포트 형식을 매번 설명한다. 가이드에서 받은 설정 ZIP을 실습 폴더에 등록하면 공통 지침과 공부 시작·리포트 작성·흐름 설명 스킬이 생긴다. 이후에는 그 폴더에서 “오늘 공부 시작해줘”처럼 짧게 요청할 수 있다.`,
  'setup-4': `#### 내가 이해한 개념을 복습 자료로 만드는 과정

학습자는 커밋이 내 컴퓨터에 남고 푸시한 뒤에야 GitHub에 변경이 올라간다는 점을 자기 말로 설명한다. 그 차이를 그림으로 만들고 설명과 함께 데일리 리포트에 담는다. 내용과 그림을 검토한 뒤 GitHub Pages에 게시하면, 멘토가 리포트 목록에서 해당 날짜의 글을 열 수 있다.`,
  'chapter-1': `#### 예시: 할 일을 하나 추가하는 프로그램

- **입력** — 사용자가 입력칸에 “운동하기”를 적고 추가를 누른다.
- **처리** — 앱이 입력칸의 제목을 읽고 목록에 새 항목을 넣는다.
- **출력** — 기존 “책 읽기” 아래에 “운동하기”가 표시된다.`,
  'chapter-6': `#### 같은 할 일 화면을 세 가지 기술로 발전시키기

- **HTML** — 제목, 입력칸, 추가 버튼, “책 읽기”가 있는 목록을 화면에 놓는다.
- **CSS** — 버튼 색과 여백을 바꿔 같은 화면을 꾸민다.
- **JavaScript** — 추가 버튼을 누르면 목록에 “운동하기”를 넣고 바뀐 화면을 보여준다.`,
  'chapter-7': `#### 할 일 “운동하기”를 저장하면 어디까지 유지될까?

| 데이터를 둔 곳 | 새로고침 후 | 다른 기기에서 |
| --- | --- | --- |
| 실행 중인 앱의 메모리 | 보통 사라진다 | 공유되지 않는다 |
| 브라우저 저장 공간인 localStorage | 같은 브라우저에서 목록을 다시 읽을 수 있다 | 자동으로 공유되지 않는다 |
| 서버의 데이터베이스 | 서버에서 목록을 다시 읽을 수 있다 | 인터넷에 연결돼 있고 권한이 있으면 읽을 수 있다 |`,
  'chapter-8': `#### 파일을 보내는 것과 링크를 공유하는 것의 차이

| 파일을 둔 곳 | 페이지를 여는 방법 | 친구가 볼 수 있는지 |
| --- | --- | --- |
| 내 컴퓨터 | 내 브라우저에서 index.html을 직접 연다 | 친구는 내 컴퓨터의 파일 경로로 열 수 없다 |
| 정적 호스팅 | 공개 주소에 접속하면 브라우저가 index.html을 받는다 | 친구도 같은 공개 주소에서 할 일 화면을 열 수 있다 |

공개 주소로 받은 JavaScript는 친구의 브라우저에서 실행되므로 버튼도 동작한다.`,
  'chapter-9': `#### 왜 두 기기의 데이터를 모아야 하는가?

- **기기마다 따로 저장** — 민지의 PC에는 “운동하기”가 있지만 스마트폰 목록에는 없다. 두 브라우저가 각자 목록을 보관하기 때문이다.
- **공통 장소에 저장** — 민지가 같은 계정으로 접속하면 PC와 스마트폰이 공통 장소에서 “운동하기”를 읽는다. 백엔드는 요청한 사람이 누구인지 확인하고 그 사람의 목록을 보낸다.`,
  'chapter-10': `#### 데이터베이스에서 사용자와 할 일 연결하기

사용자 표

| 사용자 번호 | 이름 |
| --- | --- |
| u1 | 민지 |
| u2 | 준호 |

할 일 표

| 할 일 번호 | 제목 | 완료 | 주인의 사용자 번호 |
| --- | --- | --- | --- |
| t1 | 운동하기 | 아니오 | u1 |
| t2 | 책 읽기 | 예 | u1 |
| t3 | 운동하기 | 아니오 | u2 |

t1과 t3은 제목이 같지만 할 일 번호로 구별한다. 주인 번호인 u1과 u2를 사용자 표에서 찾으면 각각 민지와 준호의 항목임을 알 수 있다.`,
  'chapter-15': `#### 백엔드를 직접 만들 때와 Supabase를 활용할 때

| 필요한 일 | 직접 만드는 경우 | Supabase를 쓰는 경우 |
| --- | --- | --- |
| 할 일 목록을 보내고 바꾸기 | 요청을 받는 프로그램을 만들고 운영한다 | 제공되는 Data API를 사용한다 |
| 로그인한 사람 확인 | 사용자 확인 기능을 만든다 | 제공되는 로그인 기능을 사용한다 |
| 할 일 데이터 저장 | 데이터베이스를 설치하고 운영한다 | 제공되는 데이터베이스를 사용한다 |

앱의 화면, 표에 담을 정보, 사용자별 접근 규칙은 앱을 만드는 쪽에서 정한다.`,
  'chapter-11': `#### 연습 표에서 해보는 CRUD

| 작업 | “책 읽기” (번호 1) | “운동하기” (번호 2) |
| --- | --- | --- |
| 추가 | 그대로 남는다 | 새 행으로 들어온다. 아직 완료하지 않았다 |
| 조회 | 그대로 남는다 | 해당 행을 읽으며 표는 바뀌지 않는다 |
| 수정 | 그대로 남는다 | 2번 행의 완료 표시만 바뀐다 |
| 삭제 | 그대로 남는다 | 2번 행이 사라진다 |`,
  'chapter-17': `#### 로그인 후 누가 어느 목록을 볼 수 있을까?

그림에서는 먼저 민지로 로그인했는지 확인한다. 그다음 민지와 준호가 모두 “운동하기”를 갖고 있어도, 요청한 사람이 항목의 주인인지 따로 판단한다.

| 접속 상태 | 민지의 목록 | 준호의 목록 |
| --- | --- | --- |
| 민지로 로그인 | 허용 | 거부 |
| 준호로 로그인 | 거부 | 허용 |
| 로그인하지 않음 | 거부 | 거부 |`,
};

const lessonGoals = {
  'setup-1': '같은 수정 요청을 했을 때 누가 실제로 파일을 바꾸는지 구분하고, 실습 도구가 준비됐는지 확인한다.',
  'chapter-13': '파일 저장, 커밋, 푸시, 웹페이지 게시 뒤에 각각 무엇이 어디에 남는지 구분한다.',
  'setup-2': '내 컴퓨터의 실습 폴더와 GitHub 저장소를 연결하고, 앱과 공부 기록을 둘 위치를 정한다.',
  'setup-7': '공통 지침과 재사용 스킬을 실습 폴더에 등록하고, 다음 요청에 어떻게 쓰이는지 알아본다.',
  'setup-4': '배운 내용을 그림과 함께 리포트로 정리하고, GitHub Pages에서 공유할 주소를 확인한다.',
  'chapter-1': '할 일 추가를 예로 입력, 처리, 출력을 구분한다.',
  'chapter-2': '브라우저가 목록을 요청하고 서버가 응답하는 과정을 설명한다.',
  'chapter-3': '공개 주소와 내 컴퓨터 주소에서 접속할 곳과 열려는 페이지를 구분한다.',
  'chapter-4': '웹 요청에 대한 상태 코드와 응답 본문을 각각 읽는다.',
  'chapter-5': '할 일 추가에서 브라우저의 화면 동작과 백엔드의 저장 역할을 구분한다.',
  'chapter-6': '할 일 화면의 구조, 모양, 동작에서 HTML·CSS·JavaScript가 하는 일을 구분한다.',
  'setup-5': '내 컴퓨터에서 개발 서버를 켜고, 브라우저로 시작 페이지를 받아 본다.',
  'setup-3': '브라우저에서 할 일을 추가·완료·삭제할 수 있는 첫 앱을 만든다.',
  'chapter-7': '같은 브라우저에서 새로고침해도 목록을 남기고, 다른 기기와 자동 공유되는지 구분한다.',
  'chapter-8': '공개 웹 주소에서 앱을 열기 위해 어떤 파일을 제공해야 하는지 알아본다.',
  'chapter-14': '앱과 리포트를 공개 주소에서 열고, 저장소에 파일을 올리는 일과 배포를 구분한다.',
  'chapter-9': '여러 기기에서 같은 목록을 보려면 공통 저장 장소가 왜 필요한지 설명한다.',
  'chapter-10': '제목이 같은 할 일을 구별하고, 표에서 각 할 일의 주인을 찾아본다.',
  'chapter-12': '할 일 목록 요청과 JSON 응답을 살펴보고, 응답에서 어떤 값이 화면 요소가 되는지 알아본다.',
  'chapter-15': '저장·조회·로그인 중 Supabase가 맡는 일과 앱에서 정할 일을 구분한다.',
  'setup-6': 'Supabase 연습 프로젝트를 준비하고, 내 컴퓨터에서 접근할 수 있는지 확인한다.',
  'chapter-11': '연습 표에서 추가·조회·수정·삭제를 해보고 작업 전후 결과를 비교한다.',
  'chapter-16': '연습 표에 남은 책 읽기 항목이 Supabase의 응답을 거쳐 화면에 표시되는 과정을 확인한다.',
  'chapter-17': '로그인으로 본인을 확인하는 일과 다른 사람의 목록에 접근을 허용하는 일을 구분한다.',
  'chapter-18': 'Google로 로그인해 앱으로 돌아오는 과정과 로그아웃 때 화면이 바뀌는 과정을 확인한다.',
  'chapter-19': '자기 할 일의 변경은 가능하고 다른 사람의 할 일 변경은 차단되는지 확인한다.',
  'chapter-20': '공개 주소에서 로그인, 저장과 다시 불러오기, 사용자별 접근 제한을 확인한다.',
};
