# Hello World 공개하기

## 개념 설명

로컬 주소에서 Hello World를 열 때는 내 컴퓨터가 파일을 보냈습니다. 컴퓨터를 끄면 그 주소에서 파일을 받을 수 없습니다. 다른 사람이 내 컴퓨터가 꺼져 있을 때도 열 수 있는 주소를 만들어 봅니다. 인터넷에서 접속할 수 있는 서버가 파일을 보내 주도록 앱을 올리는 방식을 **웹 호스팅**이라고 합니다.

GitHub 저장소에 파일을 올리면 저장소에서 파일을 볼 수 있습니다. **GitHub Pages**에 게시하면 브라우저에서 열 수 있는 웹페이지 주소가 생깁니다. 이번에는 `site/` 폴더에 있는 Hello World를 공개합니다.

공개 주소를 열면 브라우저는 내 Python 서버가 아니라 GitHub Pages에서 HTML 파일을 받습니다. 파일을 공개 주소에 반영하는 일을 **배포**라고 합니다. 로컬 서버를 잠시 꺼도 공개 주소가 열리는지 확인하면 두 서버의 역할을 구분할 수 있습니다.

## 그림 대체 텍스트

#### Hello World를 공개하는 흐름

학습자가 확인한 site/ 파일을 GitHub에 올리고 GitHub Pages에 게시합니다. 브라우저는 공개 주소에서 GitHub Pages가 보낸 Hello World HTML을 받습니다. 함께 게시한 학습 로그는 /daily/에서 열 수 있습니다.

## 시퀀스 다이어그램

```mermaid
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

## 실습하기

**목표**

- 공개할 파일과 설정을 확인하고 GitHub Pages에 게시하기
- 저장소 주소와 공개 페이지 주소를 구분하고 로컬 서버를 꺼도 공개 페이지가 열리는지 확인하기
- 학습 로그도 공개했다면 `/daily/`에서 열리는지 확인하기

1. 다른 사람도 Hello World를 열 수 있게 공개하고 싶어.

   다른 사람에게 보낼 수 있는 웹 주소를 만드는 것이 이번 장의 목표예요.

2. GitHub Pages로 Hello World를 공개하려면 어떤 파일을 올리고 무슨 설정을 해야 하는지 보여줘.

   어느 파일을 올리면 다른 사람이 Hello World를 열 수 있는지 확인해요.
3. 확인한 파일과 설정으로 Hello World를 공개해줘. 저장소 주소와 페이지를 여는 주소를 알려줘.

   다른 사람에게 Hello World를 보여 줄 때 보낼 주소를 알아둬요.
4. 내 컴퓨터의 서버를 잠깐 꺼도 공개 주소에서 Hello World가 보이는지 확인해줘. 끝나면 서버를 다시 켜줘.

   공개 페이지를 열 때 내 컴퓨터가 켜져 있어야 하는지 확인해요.

## 이해하기

**목표**

- GitHub 저장소 주소와 공개 페이지 주소가 각각 무엇을 보여주는지 구분하기
- 공개 주소를 열면 어디에서 앱 파일을 받는지 설명하기

1. **저장소와 공개 페이지** — GitHub 저장소 주소는 열리는데 내 웹페이지는 왜 다른 주소로 열어야 해?

   주소를 받는 사람이 파일을 보게 할지 웹페이지를 보게 할지 구분해요.
2. **게시 결과 확인** — 내 컴퓨터의 서버를 껐는데 공개 주소에서는 누가 파일을 보내줘?

   공개 페이지의 파일을 실제로 보내는 곳을 짚어 봐요.

## 확인하기

공개 주소에서 Hello World가 열리고 로컬 미리보기 서버를 꺼도 공개 페이지에 접속할 수 있는지 확인한다.

## 참고 자료

- [GitHub Pages 게시 소스 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Actions 사용자 정의 Pages 배포](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
