---
id: "support-workflow"
title: "문의 분류와 답변 초안 만들기"
guide-title: "AI로 유저 문의 분류하고 답변 초안 만들기"
site-title: "AI와 함께 배우는 가이드"
description: "기존 CS 시스템에 PostgreSQL 벡터 검색과 LLM API를 연결해 문의 접수부터 답변 전달까지 데이터 흐름을 구현합니다."
stylesheet: "guide.css"
sidebar-footer: "PostgreSQL과 LLM API로 문의 처리 흐름 만들기"
---

# 목차

## 문의와 검색 자료 준비

- [문의를 접수하고 CS DB에 저장하기](chapters/01-inquiry-intake.md)
- [벡터 임베딩과 유사도 검색](chapters/02-why-vector-embeddings.md)
- [문의를 벡터화하고 유사 사례 찾기](chapters/03-embedding-search.md)

## 분류안을 검수하고 확정하기

- [처리 데몬이 분류안을 저장하기](chapters/04-classify-inquiries.md)
- [사람이 분류안을 검수하고 확정하기](chapters/05-review-classification.md)

## 답변을 만들고 전달하기

- [처리 데몬이 답변 초안을 저장하기](chapters/06-generate-replies.md)
- [답변을 검수하고 사용자에게 전달하기](chapters/07-review-replies.md)

## 시작 화면

이 가이드는 쿠팡 같은 외부 CS 서비스와 우리 시스템의 문의 수집 데몬·운영 도구를 연결합니다. 문의 조회와 확정 답변 등록에는 외부 CS 서비스가 제공하는 API를 사용합니다. 문의 원문과 처리 상태는 우리 시스템의 CS DB가 관리합니다. PostgreSQL과 `pgvector`, 임베딩 API, LLM API에 초점을 맞춥니다. CS DB는 PostgreSQL 하나이며 문의 원본 테이블과 문의 처리 테이블을 둡니다.

### 전체 문의 처리 흐름

1. [문의와 검색 자료 준비](#lesson-01) — 문의를 저장하고 유사 사례를 찾습니다.
2. [분류안을 검수하고 확정하기](#lesson-04) — AI 제안을 운영자가 검토하고 분류를 확정합니다.
3. [답변을 만들고 전달하기](#lesson-06) — 확정 분류가 있는 문의의 답변 초안을 만들고, 운영자가 검수한 뒤 고객에게 전달합니다.

```html-figure
<figure class="guide-figure support-overview">
  <h3>문의 처리 시스템 구성</h3>
  <ol class="support-stage-strip support-stage-controls" aria-label="구성도에서 강조할 단계" data-diagram-stage-controls><li><button type="button" data-diagram-stage="1" aria-pressed="false"><span>1</span> 문의 접수</button></li><li><button type="button" data-diagram-stage="2" aria-pressed="false"><span>2</span> 벡터화</button></li><li><button type="button" data-diagram-stage="3" aria-pressed="false"><span>3</span> 분류 제안</button></li><li><button type="button" data-diagram-stage="4" aria-pressed="false"><span>4</span> 분류 확정</button></li><li><button type="button" data-diagram-stage="5" aria-pressed="false"><span>5</span> 답변 제안</button></li><li><button type="button" data-diagram-stage="6" aria-pressed="false"><span>6</span> 답변 전달</button></li></ol>
  <img data-diagram-stage-image src="./support-workflow/overview.drawio.svg" alt="CS 서비스, 문의 수집 데몬, 임베딩 데몬, 처리 데몬, CS DB, 운영 도구, API가 주고받는 데이터를 보여주는 구성도">
  <div class="diagram-editor-actions"><button class="step" type="button" data-drawio-editor="./support-workflow/overview.drawio">구성도 편집</button><span>편집기에서 저장하고 종료하면 .drawio 파일이 다운로드됩니다.</span></div>
  <figcaption>모든 화살표가 표시됩니다. 단계를 누르면 해당 연결을 강조하고 그 단계의 순서를 1부터 표시합니다. 같은 단계를 다시 누르면 강조가 해제됩니다. 전체 보기에서 파란 선은 외부 API 연결입니다. 선택한 단계의 화살표와 번호는 주황색으로 표시됩니다. 점선은 응답입니다. <a href="./support-workflow/overview.drawio.svg" download>draw.io에서 편집할 SVG 다운로드</a>. 세 데몬은 각각 내장 스케줄러로 실행됩니다. 수집 데몬은 외부의 미수집 문의를, 임베딩 데몬은 CS DB의 미처리 문의를, 처리 데몬은 처리 테이블에서 분류 대기 문의와 분류가 확정됐지만 초안이 없는 문의를 주기적으로 확인합니다. 처리 데몬은 문의 벡터로 유사한 과거 사례를 찾고, 운영자가 확정한 분류나 답변을 참고합니다.</figcaption>
</figure>
```

### 대상 독자와 시작 수준

기존 CS 시스템의 코드와 데이터베이스를 살펴볼 수 있고, 코딩 에이전트에게 작업을 요청할 수 있는 학습자를 대상으로 합니다. PostgreSQL과 API 사용 경험은 있어도 데몬 작업, 벡터 임베딩과 유사도 검색은 처음일 수 있습니다.

### 최종 목표

문의 수집 데몬은 CS DB에 문의 원문을 저장합니다. 임베딩 데몬은 내장 스케줄러에 따라 주기적으로 실행되며 처리 테이블에 아직 없는 문의를 찾아 벡터를 만들고 분류 대기 상태로 저장합니다. 처리 데몬은 유사 사례의 확정 분류를 참고해 분류안을 저장합니다. 운영자는 분류를 승인하거나 수정하면서 텍스트 피드백을 남길 수 있습니다. 같은 처리 데몬은 분류가 확정되고 초안이 없는 문의를 찾아 과거 확정 답변과 현재 지침으로 초안을 만듭니다. 운영자는 초안을 승인하거나 수정하면서 텍스트 피드백을 남길 수 있습니다. 우리 CS 운영 도구는 최종 답변을 저장하고 외부 CS 서비스의 API에 등록합니다.

### 이 가이드에서 다루는 범위

각 장은 데이터가 이동하고 저장되는 경계를 따라 구성합니다. 문의 원문 저장, 벡터 유사도 이해, 문의 벡터화, AI 분류안 저장, 사람의 분류 확정, 답변 초안 저장, 최종 답변 전달 순으로 진행합니다. 임베딩 데몬은 문의 원문과 별도로 아직 벡터가 없는 검수 피드백을 찾아 처리합니다. 피드백 검색은 검수 이력을 확인할 때 사용합니다. 외부 API 오류가 원문과 사람의 결정을 지우지 않도록 상태와 재시도 경로를 분리합니다.

실제 모델을 호출하는 실습에는 LLM API와 임베딩 API의 개발용 키가 필요합니다. 외부 CS 연동은 가명 문의만 받는 개발 환경이나 모의 API로 확인합니다. 두 API가 같은 제공자여도 각각의 모델·버전·요청 제한을 확인합니다. 실제 고객 문의 대신 가명 샘플 데이터를 사용합니다.

### 가명 문의를 이어서 실습하기

1. 01장에서 현재 개발 환경이나 모의 API의 가명 문의를 수집합니다. 에이전트가 확인한 내부 문의 ID를 기록해 다음 장에서 다시 씁니다.
2. 03장에서는 현재 모델 버전으로 만든 확정 사례를 찾고, 미검수 사례와 버전이 다른 사례가 검색에서 빠지는지 확인합니다. 부족한 경우 개발 환경에 가명 사례를 준비합니다.
3. 04~05장에서 분류안을 만들고 검수한 문의 중 실제 ID로 확인한 한 건을 이어서 사용합니다. 06장에서 답변 초안을 만들고 07장에서 확정해 모의 외부 API에 등록합니다.

### 섹션별 완료 기준

1. [문의와 검색 자료 준비](#lesson-01) — 가명 문의를 등록하고, 반환된 문의 ID로 원문을 조회합니다. 문의를 벡터화해 유사 사례와 유사도 점수를 확인합니다.
2. [분류안을 검수하고 확정하기](#lesson-04) — AI 분류안을 승인하거나 다른 항목으로 재분류합니다. 같은 문의에서 AI 제안과 사람이 확정한 분류를 각각 조회합니다.
3. [답변을 만들고 전달하기](#lesson-06) — 승인된 과거 답변을 참고해 초안을 생성합니다. 운영자가 검수한 최종 답변을 외부 CS API에 등록하고 등록 결과를 확인합니다.

### 결과 확인

실습에서 선택한 가명 문의의 실제 내부 ID로 CS DB 저장부터 확정 답변 등록까지 따라갑니다. 각 단계에서 입력 ID, 조회한 참고 자료, 저장 결과, 업무 상태를 확인합니다. 05장과 07장에서 분류·답변 피드백을 각각 저장합니다. 피드백 벡터로 원문과 검수 기록을 찾을 수 있고, 벡터 생성이 실패해도 확정 결과는 보존됩니다.

[첫 번째 장 시작하기 →](#lesson-01)
