---
anchor: lesson-01
---

# 코딩 에이전트 준비

## 개념

이 장에서는 코딩 에이전트에게 첫 웹페이지 파일을 부탁합니다. 코딩 에이전트는 내가 지정한 폴더에서 파일을 만들거나 바꿀 수 있는 AI(Artificial Intelligence, 인공지능) 도구입니다.

Hello World 페이지를 만들고 싶다고 일반 AI 채팅에 말하면 파일에 넣을 글을 알려 줍니다. 그 답을 받아 파일을 만들고 저장하는 일은 내가 해야 합니다. 실습 폴더에서 열린 코딩 에이전트는 파일을 직접 만들어 저장합니다. 나는 받은 파일을 열어 화면이 원하는 대로 나오는지 확인합니다.

웹페이지에 무엇을 보여줄지 적어 둔 파일을 **HTML 파일**이라고 합니다. HTML은 HyperText Markup Language의 줄임말입니다. 에이전트가 만든 `site/index.html`을 직접 열면 브라우저에 Hello World가 보입니다. 이렇게 내 컴퓨터에 보관하는 파일을 **로컬 파일**이라고 부릅니다.

```html-figure
<figure class="guide-figure"><h3>HTML 파일을 만들고 직접 열기</h3><div class="lv-chain"><div class="lv-file"><span class="lv-fileicon" aria-hidden="true"></span><div><b>site/index.html</b><small>에이전트가 저장한 HTML</small></div></div><div class="lv-arrow"><small>파일을 직접 열기</small><span aria-hidden="true">→</span></div><div class="lv-browser"><div class="lv-browserbar"><span class="lv-windowdots"><i></i><i></i><i></i></span><span>파일로 연 페이지</span></div><div class="lv-browserbody"><strong>Hello World</strong><p>브라우저에 HTML 내용 표시</p></div></div></div><figcaption>브라우저가 내 컴퓨터에 저장된 HTML 파일을 직접 열어 Hello World를 보여줍니다.</figcaption></figure>
```

### 참고 자료

- [Claude Code 공식 시작 안내](https://code.claude.com/docs/en/overview)
- [Codex CLI 공식 시작 안내](https://learn.chatgpt.com/docs/codex/cli)

## 실습하기

### 목표

- 에이전트가 `todo-web` 폴더에서 작업 중인지 확인하기
- 실습 폴더에서 에이전트가 만든 `site/index.html` 찾기
- 파일을 브라우저에서 열어 Hello World 확인하기

### 안내

지금 열린 todo-web 폴더를 확인하고, 준비할 파일을 먼저 설명합니다.

### 시작하기 전에

- Claude Code 또는 Codex 중 하나를 설치합니다. 처음 사용하는 경우 해당 도구의 시작 안내를 따라 진행합니다.
- 선택한 코딩 에이전트에 로그인합니다.
- 찾기 쉬운 위치에 `todo-web`이라는 빈 폴더를 만들고, 코딩 에이전트에서 엽니다.
- 에이전트에게 현재 작업 폴더를 물어 `todo-web`인지 확인합니다. 다른 폴더라면 `todo-web` 폴더를 다시 엽니다.

### 프롬프트

1. 첫 웹페이지를 만들고 내 컴퓨터에서 열어 보고 싶어.

   (첫 목표는 에이전트가 만든 파일을 내 브라우저에서 열어 보는 거예요.)

2. 지금 열린 실습 폴더를 살펴보고, 첫 웹페이지를 만들려면 어떤 파일부터 준비하면 되는지 알려줘.

   (파일을 만들기 전에 에이전트가 어느 폴더에서 작업할지 확인해요.)

3. 브라우저에서 열면 Hello World가 보이는 파일을 만들어줘. 내가 열어볼 수 있게 위치도 알려줘.

   (에이전트가 만든 파일을 내가 직접 열어 결과를 확인하는 흐름을 익혀요.)

## 이해하기

### 목표

- 내가 연 파일에서 Hello World가 화면에 나타나는 과정 설명하기
- 브라우저를 닫아도 저장한 파일을 다시 열 수 있는 이유 설명하기

### 프롬프트

1. 내가 연 Hello World가 브라우저에 나타나기까지 무슨 일이 있었는지 설명해줘.

   (파일을 여는 행동과 브라우저가 내용을 표시하는 과정을 연결해요.)

2. 브라우저를 닫았다가 같은 HTML 파일을 다시 열면 왜 Hello World가 다시 보여?

   (브라우저 화면을 닫는 것과 컴퓨터에서 파일이 없어지는 것을 구분해요.)

