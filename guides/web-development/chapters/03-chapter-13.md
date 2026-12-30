---
anchor: chapter-13
---

# Git과 GitHub

## 개념

실습 폴더에 있는 Hello World 파일의 지금 모습을 **Git**에 기록합니다. 이렇게 나중에 비교할 수 있도록 남긴 기록을 **커밋**이라고 합니다.

커밋은 먼저 내 컴퓨터에 있는 **로컬 저장소**에 남습니다. 에이전트가 이 기록을 인터넷에 있는 **GitHub 저장소**로 보내면, 브라우저에서도 파일과 기록을 볼 수 있습니다. 이 작업을 **푸시**라고 합니다.

에이전트가 기록을 올리기 전에 계정, 저장소 이름, 보낼 파일을 보여 주면 내가 올리려던 것과 맞는지 확인합니다.

```html-figure
<figure class="lesson-visual"><h3>실습 파일이 GitHub에 올라가는 과정</h3><div class="repository-flow"><span><strong>로컬 저장소</strong><br>내 컴퓨터에서 커밋</span><span class="repository-arrow" aria-hidden="true">→</span><span><strong>푸시</strong><br>변경 기록 보내기</span><span class="repository-arrow" aria-hidden="true">→</span><span><strong>원격 저장소</strong><br>GitHub에서 파일과 기록 확인</span></div></figure>
```

### 참고 자료

- [GitHub CLI 인증](https://cli.github.com/manual/gh_auth_login)
- [GitHub CLI 저장소 만들기](https://cli.github.com/manual/gh_repo_create)

## 실습하기

### 목표

- GitHub 계정, 저장소 이름, 올릴 파일 목록 확인하기
- GitHub 웹에서 Hello World, 공통 지침, 두 스킬과 커밋 기록 찾아보기

### 안내

지금 연 todo-web 폴더를 확인합니다. 계정과 저장소, 올릴 파일을 학습자가 검토할 수 있게 알려 줍니다.

### 시작하기 전에

- 실습에 사용할 GitHub 계정에 로그인합니다.
- 에이전트가 확인한 계정 이름이 내 계정인지 확인합니다.
- 올릴 저장소 이름과 파일 목록을 확인한 뒤 GitHub에 올려 달라고 요청합니다.

### 프롬프트

1. 실습 폴더의 변경을 기록하고 GitHub에서 확인하고 싶어.

   (내 컴퓨터에서 기록한 변경이 인터넷에서도 보이는지 확인해요.)

2. 실습 폴더를 살펴보고, GitHub에 올리려면 뭘 준비해야 하는지 알려줘. 사용할 GitHub 계정 이름과 저장소 이름, 올릴 파일 목록도 보여줘.

   (내 계정과 저장소가 맞는지 보고 어떤 파일을 공유할지 결정해요.)

3. 확인한 파일로 변경을 기록하고 내 GitHub에 올려줘. 웹에서 확인할 주소도 알려줘.

   (GitHub 주소를 열어 방금 기록한 파일과 커밋이 보이는지 확인해요.)

## 이해하기

### 목표

- 파일 저장과 Git 커밋의 차이 설명하기
- 내 컴퓨터의 변경 기록이 GitHub에 보이려면 어떤 작업이 필요한지 설명하기

### 프롬프트

1. 파일을 저장하는 것과 Git에 기록하는 건 뭐가 달라?

   (현재 파일을 저장하는 일과 나중에 비교할 상태를 남기는 일을 구분해요.)

2. 내 컴퓨터에서 새 커밋을 했는데 GitHub에는 이전 파일이 보여. 어떤 단계가 아직 남아 있어?

   (GitHub에 예전 파일이 보일 때 변경 기록이 어디까지 갔는지 짚어 봐요.)

