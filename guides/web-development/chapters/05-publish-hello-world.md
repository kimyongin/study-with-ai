---
anchor: lesson-05
---

# Hello World 공개하기

## 개념

로컬 주소에서 Hello World를 열 때는 내 컴퓨터가 파일을 보냈습니다. 컴퓨터를 끄면 그 주소에서 파일을 받을 수 없습니다. 다른 사람이 내 컴퓨터가 꺼져 있을 때도 열 수 있는 주소를 만들어 봅니다. 인터넷에서 접속할 수 있는 서버가 파일을 보내 주도록 앱을 올리는 방식을 **웹 호스팅**이라고 합니다.

GitHub 저장소에 파일을 올리면 저장소에서 파일을 볼 수 있습니다. **GitHub Pages**에 게시하면 브라우저에서 열 수 있는 웹페이지 주소가 생깁니다. 이번에는 내 실습 폴더에서 확인한 Hello World를 공개합니다.

공개 주소를 열면 브라우저는 내 Python 서버가 아니라 GitHub Pages에서 HTML 파일을 받습니다. 파일을 공개 주소에 반영하는 일을 **배포**라고 합니다. 로컬 서버를 잠시 꺼도 공개 주소가 열리는지 확인하면 두 서버의 역할을 구분할 수 있습니다.



```mermaid
%% title: Hello World 공개 과정
%% description: 개발자의 요청과 승인을 거쳐 파일이 GitHub Pages에 배포되는 흐름입니다.
sequenceDiagram
    autonumber
    actor D as 개발자
    participant A as 코딩 에이전트
    participant G as GitHub 저장소
    participant P as GitHub Pages
    D->>A: 확인한 Hello World 파일을 공개해줘
    A->>G: 승인받은 site 파일 푸시
    G->>P: 공개 사이트에 Hello World 반영
    A-->>D: 확인한 공개 주소 전달
```

```mermaid
%% title: 공개 페이지에 접속하는 과정
%% description: 사용자가 공개 주소를 열면 브라우저가 GitHub Pages에서 HTML을 받아 화면에 표시합니다.
sequenceDiagram
    autonumber
    actor U as 사용자
    participant B as 브라우저
    participant P as GitHub Pages
    U->>B: 공개 주소 열기
    B->>P: 공개 페이지 요청
    P-->>B: Hello World가 적힌 HTML
    B-->>U: Hello World 표시
```

### 참고 자료

- [GitHub Pages 게시 소스 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Actions 사용자 정의 Pages 배포](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## 실습하기

### 목표

- 공개할 파일과 설정을 확인하고 GitHub Pages에 게시하기
- 저장소 주소와 공개 페이지 주소를 구분하고 로컬 서버를 꺼도 공개 페이지가 열리는지 확인하기
- 학습 로그도 공개했다면 에이전트가 알려 준 주소에서 열리는지 확인하기

### 프롬프트

1. Hello World를 다른 사람도 열 수 있게 공개하고 싶어.

   (공개할 파일과 올릴 저장소가 준비됐는지 확인해요.)

2. 현재 실습의 Hello World 파일과 연결된 GitHub 저장소를 찾아줘. 해당 파일이 원격 저장소에도 있는지, GitHub Pages가 어느 브랜치와 폴더를 공개하는지 확인해줘. 저장소나 공개 범위가 확실하지 않으면 물어보고, 아직 배포하거나 설정을 변경하지 마.

   (어느 파일을 올리면 다른 사람이 Hello World를 열 수 있는지 확인해요.)

3. 내가 확인한 저장소와 배포 범위에 Hello World를 공개해줘. 원격 저장소 주소와 브라우저에서 페이지를 열 주소를 각각 알려줘.

   (다른 사람에게 Hello World를 보여 줄 때 보낼 주소를 알아둬요.)

4. 내 컴퓨터의 서버를 잠깐 꺼도 공개 주소에서 Hello World가 보이는지 확인해줘. 끝나면 서버를 다시 켜줘.

   (공개 페이지를 열 때 내 컴퓨터가 켜져 있어야 하는지 확인해요.)

## 이해하기

### 목표

- GitHub 저장소 주소와 공개 페이지 주소가 각각 무엇을 보여주는지 구분하기
- 공개 주소를 열면 어디에서 앱 파일을 받는지 설명하기

### 프롬프트

1. GitHub 저장소 주소는 열리는데 내 웹페이지는 왜 다른 주소로 열어야 해?

   (주소를 받는 사람이 파일을 보게 할지 웹페이지를 보게 할지 구분해요.)

2. 내 컴퓨터의 서버를 껐는데 공개 주소에서는 누가 파일을 보내줘?

   (공개 페이지의 파일을 실제로 보내는 곳을 짚어 봐요.)

