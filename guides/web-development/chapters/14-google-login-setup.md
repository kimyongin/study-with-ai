---
anchor: google-login-setup
---

# Google 로그인 준비하기

## 개념

13장에서 정한 대로 앱에 **Google 로그인**을 붙입니다. Google로 로그인한 뒤 내 이름이나 계정이 앱에 보이면, 앱이 누가 들어왔는지 알 수 있게 된 것입니다.

로그인 설정은 에이전트에게 맡깁니다. 내가 직접 해야 할 일이 있으면 안내받은 화면에서 진행합니다. 준비가 끝나면 내 컴퓨터에서 앱을 열어 로그인과 로그아웃을 해 보고, 두 번째 계정으로도 앱에 들어올 수 있는지 확인합니다.

```html-figure
<figure class="lesson-visual trace-figure"><h3>로그인 버튼을 누르면 무엇이 보일까?</h3><div class="trace-block"><div class="trace-title"><b>Google로 로그인</b></div><div class="sequence-scroll"><ol class="sequence-readable"><li>앱에서 Google 로그인 버튼을 누릅니다.</li><li>Google 화면에서 사용할 계정을 선택합니다.</li><li>앱으로 돌아오면 내 계정이 보입니다.</li></ol></div></div><div class="trace-block"><div class="trace-title"><b>앱에서 로그아웃</b></div><div class="sequence-scroll"><ol class="sequence-readable"><li>앱에서 로그아웃을 누릅니다.</li><li>계정 표시가 사라지고 로그인 버튼이 다시 보입니다.</li></ol></div></div></figure>
```

```mermaid
sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저
    participant S as Supabase Auth
    participant G as Google
    U->>B: Google로 로그인 누르기
    B->>S: 로그인 시작 요청
    S-->>B: Google 로그인 주소
    B->>G: Google 로그인 화면 열기
    U->>G: 내 계정으로 로그인
    G-->>S: 로그인 결과 전달
    S-->>B: 내 앱으로 돌아가기
    B-->>U: 로그인한 계정 표시
```

```mermaid
sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저의 앱
    participant S as Supabase Auth
    U->>B: 로그아웃 클릭
    B->>S: 로그아웃 요청
    S-->>B: 로그아웃 결과
    B-->>U: 로그인 표시를 없앤 화면
```

### 참고 자료

- [Google 로그인용 웹 앱 등록](https://developers.google.com/workspace/guides/create-credentials#oauth-client-id)
- [Supabase Google 로그인 설정](https://supabase.com/docs/guides/auth/social-sign-in/auth-google)

## 실습하기

### 목표

- 에이전트에게 Google 로그인에 필요한 준비 맡기기
- 내 컴퓨터에서 두 실습 계정으로 로그인·로그아웃 직접 확인하기

### 안내

확정한 PRD.md와 실습용 Supabase 프로젝트를 확인한 뒤 Google 로그인 설정을 준비합니다.

### 시작하기 전에

- Google 로그인에 사용할 계정을 준비합니다.
- 계정마다 할 일 목록이 분리되는지 확인할 두 번째 Google 계정도 준비합니다.
- 두 번째 계정이 다른 사람의 계정이라면, 계정 주인이 직접 로그인하도록 부탁합니다.

### 프롬프트

1. 실습 앱에서 내 Google 계정으로 로그인하고 싶어.

   (내 Google 계정으로 실습 앱에 로그인할 수 있게 준비해요.)

2. 이 앱에서 Google로 로그인할 수 있게 준비해줘. 네가 할 수 있는 설정은 해주고, 내가 해야 할 게 있으면 어디서 뭘 하면 되는지 알려줘.

   (앱에서 Google 로그인을 쓸 수 있도록 에이전트에게 설정을 맡겨요.)

3. 준비가 끝나면 앱에 로그인과 로그아웃을 붙여줘. 내가 직접 열어 볼 주소를 알려줘.

   (로그인 뒤 앱으로 돌아와 내 계정이 표시되는지 직접 확인해요.)

### 직접 확인하기

- 에이전트가 알려 준 주소를 열고 Google로 로그인합니다. 앱으로 돌아왔을 때 내 계정이 표시되는지 봅니다.
- 로그아웃하고 로그인 버튼이 다시 보이는지 확인합니다. 두 번째 계정으로도 앱에 돌아올 수 있는지 봅니다. 두 번째 계정으로 확인하지 못했다면 15장 실습 전에 확인합니다.

## 이해하기

### 목표

- Google에서 로그인한 뒤 브라우저가 앱으로 돌아오는 과정 설명하기
- Google 로그인 상태와 내 앱의 로그인 상태를 구분하기

### 프롬프트

1. Google로 로그인하고 앱으로 돌아오기까지 어떤 일이 있었어? 더 자세히 알고 싶다면 Google 프로젝트와 OAuth 설정이 어디에 쓰이는지도 설명해줘.

   (로그인 버튼을 누른 뒤 Google과 앱이 어떻게 이어지는지 알아봐요.)

2. Google에는 계속 로그인되어 있는데 내 앱에서만 로그아웃하면 앱 화면은 어떻게 바뀌어? 왜 그래?

   (Google에 로그인한 상태와 내 앱에 로그인한 상태를 구분해요.)

