---
id: "web-development"
title: "웹 서비스를 만드는 법"
guide-title: "AI와 함께 웹 서비스 만들기"
site-title: "AI와 함께 배우는 개발 기초"
description: "코딩 에이전트와 함께 웹 개발의 기초부터 배포와 로그인까지, 할 일 앱을 만들며 배웁니다."
sidebar-title: "개발 기초"
sidebar-subtitle: "에이전트와 함께 배우는 웹 서비스"
sidebar-footer: "하나의 할 일 관리 서비스로 끝까지 실습"
redirects:
  setup-2: chapter-13
  setup-4: chapter-13
  chapter-4: setup-5
  chapter-6: setup-3
  chapter-7: chapter-10
  chapter-12: chapter-16
  chapter-17: chapter-18
  chapter-task-owners: chapter-19
---

# 목차

## 준비 · 에이전트와 학습 로그

- [코딩 에이전트 준비](chapters/01-setup-1.md)
- [스킬 준비하기](chapters/02-setup-7.md)
- [Git과 GitHub](chapters/03-chapter-13.md)

## Hello World · 로컬 실행과 공개

- [웹 서버와 페이지 요청](chapters/04-setup-5.md)
- [Hello World 공개하기](chapters/05-chapter-5.md)

## 할 일 앱 · 개발과 배포

- [PRD에 기본 기능 추가하기](chapters/06-chapter-1.md)
- [첫 할 일 앱 만들기](chapters/07-setup-3.md)
- [할 일 앱 공개하기](chapters/08-chapter-14.md)

## 백엔드와 데이터베이스 연동

- [PRD에 할 일 저장 추가하기](chapters/09-chapter-10.md)
- [Supabase 준비하기](chapters/10-chapter-15.md)
- [데이터베이스에서 할 일 다루기](chapters/11-chapter-11.md)
- [할 일 앱에 데이터베이스 연결하기](chapters/12-chapter-16.md)

## 인증·권한과 서비스 완성

- [PRD에 로그인 추가하기](chapters/13-chapter-18.md)
- [Google 로그인 준비하기](chapters/14-google-login-setup.md)
- [내 할 일만 저장하고 보기](chapters/15-chapter-19.md)
- [완성한 앱 공개하기](chapters/16-chapter-20.md)

## 시작 화면

```html-figure
<header class="hero"><p class="lesson-lead">비전공·비개발자를 위한 AI 활용 개발 가이드입니다. 기술의 필요성과 역할을 먼저 이해하고, AI에게 제대로 질문하며 한 개의 웹 서비스를 완성합니다.</p></header><section class="section"><h2>대상 독자와 시작 수준</h2><p class="concept">개발이 처음이고, 코딩 에이전트와 웹 앱을 만들어 보고 싶은 사람을 위한 가이드입니다.</p><p class="concept">내 컴퓨터에서 폴더를 만들고 파일을 열며, 브라우저에 주소를 입력할 수 있으면 시작할 수 있어요. 터미널에서 웹 서버 실행하기, GitHub에 배포하기, 데이터베이스와 로그인 연결하기는 필요한 장에서 처음부터 다룹니다.</p></section><section class="section"><h2>가이드를 따라 학습하는 방법</h2><ol class="study-comic"><li><div class="comic-art" aria-hidden="true"></div><div class="comic-caption"><small>실습 프로젝트 · 내 작업 폴더</small><h3>1. 실습하기</h3><p class="comic-bubble">먼저 이번 장에서 무엇을 배우고 싶은지 에이전트에게 알려주자. 그다음 실습 요청을 하나씩 보내고 결과를 확인해 보자.</p></div></li><li><div class="comic-art" aria-hidden="true"></div><div class="comic-caption"><small>AI와 이야기 나누기</small><h3>2. 이해하기</h3><p class="comic-bubble">실습에서 본 결과를 바탕으로 궁금한 점을 물어보자. 이번 장에서 본 예로 쉽게 설명해 달라고 해도 좋아.</p></div></li></ol><p class="mini-note">01장에서 만든 실습 폴더에서 계속 작업하고, 03장에서 그 폴더를 GitHub에 올립니다.</p></section><section class="section"><h2>AI에게 부탁하는 방법</h2><p class="concept">AI에게 무엇을 이해하고 싶은지, 또는 무엇을 해보고 싶은지 평소 말하듯 이야기하세요. 지금 상황이나 기대하는 결과를 한 문장 덧붙이면 AI가 그에 맞춰 도와줄 수 있습니다.</p><div class="lesson-message"><div class="message-bubble"><p class="message-text">브라우저에서 Hello World가 보이는데 내가 만든 파일은 어디에 있어?</p><button type="button" class="message-copy" data-copy-message="브라우저에서 Hello World가 보이는데 내가 만든 파일은 어디에 있어?" aria-label="궁금한 점 복사" title="복사"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></button></div></div><div class="lesson-message"><div class="message-bubble"><p class="message-text">첫 웹페이지에 Hello World가 보이게 만들어줘.</p><button type="button" class="message-copy" data-copy-message="첫 웹페이지에 Hello World가 보이게 만들어줘." aria-label="해보고 싶은 일 복사" title="복사"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></button></div></div><h3>설명이 어려울 때</h3><div class="lesson-message"><div class="message-bubble"><p class="message-text">방금 만든 Hello World 파일을 예로 들어 다시 설명해줘.</p><button type="button" class="message-copy" data-copy-message="방금 만든 Hello World 파일을 예로 들어 다시 설명해줘." aria-label="설명이 어려울 때 복사" title="복사"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></button></div></div><h3>실습 결과가 예상과 다를 때</h3><div class="lesson-message"><div class="message-bubble"><p class="message-text">파일을 열었는데 Hello World가 안 보이고 빈 화면이 나와. 어디부터 확인하면 돼?</p><button type="button" class="message-copy" data-copy-message="파일을 열었는데 Hello World가 안 보이고 빈 화면이 나와. 어디부터 확인하면 돼?" aria-label="실습 결과가 예상과 다를 때 복사" title="복사"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></button></div></div></section><section class="section goal-section"><h2>최종 목표</h2><p class="concept">인터넷에서 접속하고 Google 계정으로 로그인해, 어디서든 자신의 할 일을 관리할 수 있는 웹 서비스를 직접 만듭니다.</p><div class="goal-journey">  <div class="goal-step">    <div class="goal-step-head"><span class="goal-number">1</span><div><strong>웹페이지 접속</strong><small>공개 주소로 접속</small></div></div>    <div class="goal-window" aria-label="웹페이지 로그인 전 예시">      <div class="goal-address"><span class="goal-lock">▣</span> your-id.github.io/todo-web/</div>      <div class="goal-login">        <div class="goal-app-icon">✓</div>        <strong>나의 할 일</strong>        <span>로그인하고 오늘의 할 일을 관리하세요.</span>        <div class="goal-google"><span class="goal-google-g">G</span> Google로 로그인</div>      </div>    </div>    <div class="goal-tech"><strong>GitHub Pages</strong><span>내 HTML을 인터넷에 공개</span></div>  </div>  <div class="goal-connector" aria-hidden="true"><span>→</span></div>  <div class="goal-step">    <div class="goal-step-head"><span class="goal-number">2</span><div><strong>Google 계정 로그인</strong><small>자신의 계정으로 인증</small></div></div>    <div class="goal-window goal-auth" aria-label="계정 인증 개념 예시">      <div class="goal-address">Google 계정 인증 예시</div>      <div class="goal-auth-body">        <div class="goal-auth-icon"><span class="goal-google-g">G</span></div>        <strong>사용자 확인</strong>        <div class="goal-account"><span>김</span><div><b>김민지</b><small>Google 계정</small></div></div>        <div class="goal-auth-success">✓ 인증 완료</div>      </div>    </div>    <div class="goal-tech"><strong>Google + Supabase Auth</strong><span>누가 접속했는지 확인</span></div>  </div>  <div class="goal-connector" aria-hidden="true"><span>→</span></div>  <div class="goal-step">    <div class="goal-step-head"><span class="goal-number">3</span><div><strong>나만의 목록 관리</strong><small>할 일 추가·완료·삭제</small></div></div>    <div class="goal-window" aria-label="로그인 이후 할 일 관리 앱 예시">      <div class="goal-address"><span class="goal-lock">▣</span> your-id.github.io/todo-web/</div>      <div class="goal-todos">        <div class="goal-user"><strong>민지의 할 일</strong><span>민지 · 로그아웃</span></div>        <div class="goal-input"><span>새 할 일 입력</span><b>추가</b></div>        <div class="goal-task-row"><span class="goal-checkbox checked">✓</span><span class="goal-task-done">장 보기</span><span class="goal-trash">×</span></div>        <div class="goal-task-row"><span class="goal-checkbox"></span><span>영어 공부하기</span><span class="goal-trash">×</span></div>        <div class="goal-task-row"><span class="goal-checkbox"></span><span>운동하기</span><span class="goal-trash">×</span></div>        <div class="goal-saved">✓ 데이터 저장 완료</div>      </div>    </div>    <div class="goal-tech"><strong>Supabase 데이터베이스</strong><span>개인의 할 일을 저장·관리</span></div>  </div></div><p class="goal-example-note">완성될 서비스의 화면 예시입니다. 위 화면은 동작하는 앱이 아닌 학습 목표를 보여 주는 시안입니다.</p><div class="goal-outcomes">  <div class="goal-outcome">    <div class="goal-outcome-title">같은 계정이면, 어디서든 이어서 사용</div>    <div class="goal-sync">      <div class="goal-device"><span class="goal-device-laptop"><i></i></span><span>PC의 민지</span><small>영어 공부하기</small></div>      <div class="goal-sync-arrow">↔</div>      <div class="goal-cloud"><span class="goal-db-icon" aria-hidden="true"></span><strong>공통 DB</strong><small>저장된 할 일</small></div>      <div class="goal-sync-arrow">↔</div>      <div class="goal-device"><span class="goal-device-phone"><i></i></span><span>스마트폰의 민지</span><small>영어 공부하기</small></div>    </div>    <p>다른 기기에서도 같은 계정으로 로그인하면 저장된 목록을 확인할 수 있습니다.</p>  </div>  <div class="goal-outcome">    <div class="goal-outcome-title">다른 계정의 데이터는 서로 분리</div>    <div class="goal-privacy">      <div class="goal-own"><span class="goal-avatar">김</span><b>민지</b><small>영어 공부하기</small></div>      <div class="goal-denied"><span>⊘</span><small>접근 제한</small></div>      <div class="goal-own second"><span class="goal-avatar">이</span><b>준호</b><small>책 읽기</small></div>    </div>    <p>같은 서비스에 접속해도 각 사용자는 자신의 할 일만 조회하거나 수정할 수 있습니다.</p>  </div></div></section><section class="section"><h2>이 순서로 하나의 앱을 완성합니다</h2><p class="concept"><strong>PRD</strong>(Product Requirements Document, 제품 요구사항 문서)는 앱에서 무엇을 할 수 있어야 하고 어떻게 확인할지 적은 문서입니다. 앞에서 완성한 앱을 바탕으로 다음 버전의 요구를 PRD에 추가합니다.</p><div class="roadmap"><a href="#setup-1"><b>1. 준비와 학습 로그</b><span>에이전트, Git, 하나의 공개 저장소, 스킬</span><small>결과: 실습 폴더</small></a><a href="#setup-5"><b>2. Hello World 실행과 공개</b><span>로컬 웹 서버와 HTTP → GitHub Pages</span><small>결과: 공개 Hello World 페이지</small></a><a href="#chapter-1"><b>3. 첫 할 일 앱 · 06~08장</b><span>06장 PRD · 할 일 추가, 목록 보기, 완료, 삭제</span><span>08장 완성 · 기본 기능이 동작하는 공개 앱</span></a><a href="#chapter-10"><b>4. 저장하는 할 일 앱 · 09~12장</b><span>09장 PRD · 다시 열거나 다른 기기에서 열어도 변경 내용 유지</span><span>12장 완성 · 같은 목록을 두 기기에서 열 수 있는 실습 앱</span></a><a href="#chapter-18"><b>5. 내 목록이 있는 할 일 앱 · 13~16장</b><span>13장 PRD · Google 로그인과 계정별 목록</span><span>16장 완성 · 로그인해 내 할 일을 관리하는 공개 앱</span></a></div><p class="notice">로컬 미리보기에는 Python을 사용합니다. Supabase는 저장과 로그인을 실습할 때 준비합니다.</p></section><section class="section"><h2>시작에 필요한 준비물</h2><p class="concept">01장에서 Claude Code 또는 Codex를 실습 폴더에 열고 시작합니다. GitHub·Supabase·Google 계정은 필요한 장에서 준비합니다.</p></section><div class="footer"><a class="done" href="#setup-1">첫 번째 장 시작하기 →</a></div>
```
