# PRD에 로그인 추가하기

## 개념 설명

12장에서는 Supabase의 예시 할 일을 화면에 표시했습니다. 이제 민지는 민지의 목록을, 준호는 준호의 목록을 볼 수 있도록 PRD를 보강합니다. 같은 계정으로 로그인하면 다른 기기에서도 자기 목록이 보이고, 로그인하지 않으면 개인 목록을 열 수 없다고 적습니다.

먼저 Google로 로그인하고 로그아웃할 수 있게 합니다. 이렇게 앱을 쓰는 사람이 누구인지 확인하는 일을 **인증**이라고 합니다. Google 화면에서 본인을 확인하면 브라우저가 미리 정한 앱 주소로 돌아옵니다. **OAuth**는 앱이 로그인에 필요한 범위의 정보만 받을 수 있게 돕는 방식입니다.

**Supabase Auth**는 앱의 로그인 상태를 관리합니다. 로그인한 상태가 일정 시간 이어지는 것을 **세션**이라고 합니다. 앱에 돌아왔을 때 로그인한 계정이 표시되고, 앱에서 로그아웃하면 로그인 버튼이 다시 나타나는지 확인합니다.

로그인이 되면 앱을 연 사람이 누군지 알 수 있습니다. 할 일에 아직 주인이 기록되어 있지 않으므로, 여기까지는 사람마다 다른 목록을 보여줄 수 없습니다.

## 시퀀스 다이어그램

```mermaid
sequenceDiagram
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
    B-->>U: 로그인한 화면 표시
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

## 실습하기

**목표**

- PRD에 Google 로그인과 개인 목록에서 볼 수 있는 범위 정하기
- 내 컴퓨터의 앱에서 Google로 로그인하고 로그아웃할 때 화면이 바뀌는지 확인하기

1. PRD에 로그인 요구를 추가하고 앱에서 Google 로그인을 써 보고 싶어.

   웹 가이드의 그림에서 궁금한 단계가 생기면 시퀀스의 복사 아이콘을 눌러 질문과 함께 보내세요.

2. 실습 폴더의 PRD.md를 보고, 로그인과 개인 목록에 관해 어떤 조건을 더 정해야 할지 알려줘.
3. 이야기한 내용을 PRD.md에 반영해줘. 우리 앱에서 Google 로그인을 쓰려면 무엇을 준비해야 해?
4. 확인한 방법으로 Google 로그인과 로그아웃을 붙여줘. 할 일 목록은 그대로 두고, 내가 로그인 전후 화면을 확인할 주소를 알려줘.

## 이해하기

**목표**

- Google에서 로그인한 뒤 브라우저가 앱으로 돌아오는 과정 설명하기
- Google 로그인 상태와 내 앱의 로그인 상태를 구분하기

1. **로그인 흐름** — Google에서 로그인했는데 브라우저가 내 앱으로 돌아올 수 있었던 이유는 뭐야?
2. **로그아웃 뒤 상태** — Google에는 계속 로그인되어 있는데 내 앱에서만 로그아웃하면 앱 화면은 어떻게 바뀌어? 왜 그래?

## 확인하기

PRD에 로그인과 개인 목록 기준이 담겼는지, Google 로그인과 로그아웃 뒤 화면이 바뀌는지 확인합니다.

## 참고 자료

- [Google 공식 gcloud 스킬](https://github.com/google/skills/blob/main/skills/cloud/gcloud/SKILL.md)
- [Google 로그인용 웹 앱 등록](https://developers.google.com/workspace/guides/create-credentials#oauth-client-id)
- [Supabase Google 로그인 설정](https://supabase.com/docs/guides/auth/social-sign-in/auth-google)
