---
id: "web-development"
title: "웹 서비스를 만드는 법"
guide-title: "AI와 함께 웹 서비스 만들기"
site-title: "AI와 함께 배우는 가이드"
stylesheet: "guide.css"
description: "코딩 에이전트와 함께 웹 개발의 기초부터 배포와 로그인까지, 할 일 앱을 만들며 배웁니다."
sidebar-footer: "하나의 할 일 관리 서비스로 끝까지 실습"
---

# 목차

## 준비 · 에이전트와 학습 로그

- [코딩 에이전트 준비](chapters/01-coding-agent-setup.md)
- [스킬 준비하기](chapters/02-skills-setup.md)
- [Git과 GitHub](chapters/03-git-and-github.md)

## Hello World · 로컬 실행과 공개

- [웹 서버와 페이지 요청](chapters/04-web-server-and-page-requests.md)
- [Hello World 공개하기](chapters/05-publish-hello-world.md)

## 할 일 앱 · 개발과 배포

- [PRD에 기본 기능 추가하기](chapters/06-todo-app-prd.md)
- [첫 할 일 앱 만들기](chapters/07-first-todo-app.md)
- [할 일 앱 공개하기](chapters/08-publish-todo-app.md)

## 백엔드와 데이터베이스 연동

- [PRD에 할 일 저장 추가하기](chapters/09-todo-data-prd.md)
- [Supabase 준비하기](chapters/10-supabase-setup.md)
- [데이터베이스에서 할 일 다루기](chapters/11-manage-tasks-with-database.md)
- [할 일 앱에 데이터베이스 연결하기](chapters/12-connect-todo-app-database.md)

## 인증·권한과 서비스 완성

- [PRD에 로그인 추가하기](chapters/13-login-prd.md)
- [Google 로그인 준비하기](chapters/14-google-login-setup.md)
- [내 할 일만 저장하고 보기](chapters/15-user-specific-tasks.md)
- [완성한 앱 공개하기](chapters/16-publish-complete-app.md)

## 시작 화면

비전공·비개발자를 위한 AI 활용 개발 가이드입니다. 기술의 필요성과 역할을 먼저 이해하고, AI에게 제대로 질문하며 한 개의 웹 서비스를 완성합니다.

### 대상 독자와 시작 수준

개발이 처음이고, 코딩 에이전트와 웹 앱을 만들어 보고 싶은 사람을 위한 가이드입니다.

내 컴퓨터에서 폴더를 만들고 파일을 열며, 브라우저에 주소를 입력할 수 있으면 시작할 수 있어요. 터미널에서 웹 서버 실행하기, GitHub에 배포하기, 데이터베이스와 로그인 연결하기는 필요한 장에서 처음부터 다룹니다.

### 최종 목표

인터넷에서 접속하고 Google 계정으로 로그인해, 어디서든 자신의 할 일을 관리할 수 있는 웹 서비스를 직접 만듭니다.

```html-figure
<div class="goal-journey">  <div class="goal-step">    <div class="goal-step-head"><span class="goal-number">1</span><div><strong>웹페이지 접속</strong><small>공개 주소로 접속</small></div></div>    <div class="goal-window" aria-label="웹페이지 로그인 전 예시">      <div class="goal-address"><span class="goal-lock">▣</span> your-id.github.io/todo-web/</div>      <div class="goal-login">        <div class="goal-app-icon">✓</div>        <strong>나의 할 일</strong>        <span>로그인하고 오늘의 할 일을 관리하세요.</span>        <div class="goal-google"><span class="goal-google-g">G</span> Google로 로그인</div>      </div>    </div>    <div class="goal-tech"><strong>GitHub Pages</strong><span>내 HTML을 인터넷에 공개</span></div>  </div>  <div class="goal-connector" aria-hidden="true"><span>→</span></div>  <div class="goal-step">    <div class="goal-step-head"><span class="goal-number">2</span><div><strong>Google 계정 로그인</strong><small>자신의 계정으로 인증</small></div></div>    <div class="goal-window goal-auth" aria-label="계정 인증 개념 예시">      <div class="goal-address">Google 계정 인증 예시</div>      <div class="goal-auth-body">        <div class="goal-auth-icon"><span class="goal-google-g">G</span></div>        <strong>사용자 확인</strong>        <div class="goal-account"><span>김</span><div><b>김민지</b><small>Google 계정</small></div></div>        <div class="goal-auth-success">✓ 인증 완료</div>      </div>    </div>    <div class="goal-tech"><strong>Google + Supabase Auth</strong><span>누가 접속했는지 확인</span></div>  </div>  <div class="goal-connector" aria-hidden="true"><span>→</span></div>  <div class="goal-step">    <div class="goal-step-head"><span class="goal-number">3</span><div><strong>나만의 목록 관리</strong><small>할 일 추가·완료·삭제</small></div></div>    <div class="goal-window" aria-label="로그인 이후 할 일 관리 앱 예시">      <div class="goal-address"><span class="goal-lock">▣</span> your-id.github.io/todo-web/</div>      <div class="goal-todos">        <div class="goal-user"><strong>민지의 할 일</strong><span>민지 · 로그아웃</span></div>        <div class="goal-input"><span>새 할 일 입력</span><b>추가</b></div>        <div class="goal-task-row"><span class="goal-checkbox checked">✓</span><span class="goal-task-done">장 보기</span><span class="goal-trash">×</span></div>        <div class="goal-task-row"><span class="goal-checkbox"></span><span>영어 공부하기</span><span class="goal-trash">×</span></div>        <div class="goal-task-row"><span class="goal-checkbox"></span><span>운동하기</span><span class="goal-trash">×</span></div>        <div class="goal-saved">✓ 데이터 저장 완료</div>      </div>    </div>    <div class="goal-tech"><strong>Supabase 데이터베이스</strong><span>개인의 할 일을 저장·관리</span></div>  </div></div><div class="goal-outcomes">  <div class="goal-outcome">    <div class="goal-outcome-title">같은 계정이면, 어디서든 이어서 사용</div>    <div class="goal-sync">      <div class="goal-device"><span class="goal-device-laptop"><i></i></span><span>PC의 민지</span><small>영어 공부하기</small></div>      <div class="goal-sync-arrow">↔</div>      <div class="goal-cloud"><span class="goal-db-icon" aria-hidden="true"></span><strong>공통 DB</strong><small>저장된 할 일</small></div>      <div class="goal-sync-arrow">↔</div>      <div class="goal-device"><span class="goal-device-phone"><i></i></span><span>스마트폰의 민지</span><small>영어 공부하기</small></div>    </div>    <p>다른 기기에서도 같은 계정으로 로그인하면 저장된 목록을 확인할 수 있습니다.</p>  </div>  <div class="goal-outcome">    <div class="goal-outcome-title">다른 계정의 데이터는 서로 분리</div>    <div class="goal-privacy">      <div class="goal-own"><span class="goal-avatar">김</span><b>민지</b><small>영어 공부하기</small></div>      <div class="goal-denied"><span>⊘</span><small>접근 제한</small></div>      <div class="goal-own second"><span class="goal-avatar">이</span><b>준호</b><small>책 읽기</small></div>    </div>    <p>같은 서비스에 접속해도 각 사용자는 자신의 할 일만 조회하거나 수정할 수 있습니다.</p>  </div></div>
```

완성될 서비스의 화면 예시입니다. 위 화면은 동작하는 앱이 아닌 학습 목표를 보여 주는 시안입니다.

### 이 순서로 하나의 앱을 완성합니다

**PRD**(Product Requirements Document, 제품 요구사항 문서)는 앱에서 무엇을 할 수 있어야 하고 어떻게 확인할지 적은 문서입니다. 앞에서 완성한 앱을 바탕으로 다음 버전의 요구를 PRD에 추가합니다.

1. [준비와 학습 로그](#lesson-01) — 에이전트, Git, 하나의 공개 저장소, 스킬. 결과: 실습 폴더.
2. [Hello World 실행과 공개](#lesson-04) — 로컬 웹 서버와 HTTP, GitHub Pages. 결과: 공개 Hello World 페이지.
3. [첫 할 일 앱 · 06~08장](#lesson-06) — 06장 PRD와 기본 기능, 08장 공개 앱.
4. [저장하는 할 일 앱 · 09~12장](#lesson-09) — 저장 요구사항부터 두 기기에서 같은 목록을 여는 앱까지.
5. [내 목록이 있는 할 일 앱 · 13~16장](#lesson-13) — Google 로그인과 계정별 목록을 갖춘 공개 앱.

로컬 미리보기에는 Python을 사용합니다. Supabase는 저장과 로그인을 실습할 때 준비합니다.

### 시작에 필요한 준비물

01장에서 Claude Code 또는 Codex를 실습 폴더에 열고 시작합니다. GitHub·Supabase·Google 계정은 필요한 장에서 준비합니다.

[첫 번째 장 시작하기 →](#lesson-01)
