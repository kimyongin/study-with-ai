---
anchor: lesson-05
---

# 사람의 분류 검수와 코멘트 검색

## 개념

검수 화면에는 문의 원문과 AI 제안을 나란히 보여 줍니다. 검수자는 제안을 승인하거나 다른 항목으로 바꾸고, 필요하면 이유를 코멘트로 남깁니다. 저장할 때는 검수자, 선택한 결과, 시각, 코멘트를 기록합니다.

코멘트도 검색에 활용하려면 문의 본문과 별도의 텍스트로 임베딩하고 원래 문의와 검수 이력에 연결합니다. 코멘트 검색은 분류 기준 개선에 도움을 줄 수 있지만, 한 코멘트를 보편적인 규칙처럼 취급하지 않도록 작성자와 맥락을 유지합니다.

사람의 확정 분류와 코멘트 원문을 먼저 처리 DB에 저장합니다. 별도 임베딩 작업이 코멘트를 읽어 벡터를 추가하면, 임베딩 API가 실패해도 사람의 결정은 보존되고 벡터만 재시도할 수 있습니다. 코멘트를 검색할 때는 해당 검수 기록과 문의의 접근 권한도 함께 확인합니다.

이 장에서는 AI 제안 다음에 사람이 결과를 승인하거나 수정하는 단계를 만듭니다. 이 검수가 끝나야 문의가 답변 초안 생성 단계로 넘어갑니다.

```html-figure
<figure class="guide-figure"><h3>전체 흐름에서 분류 검수가 일어나는 위치</h3><div class="pipeline-map"><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">1</span><span>문의 접수와 원문 저장</span></div><div class="pipeline-flow"><div class="pipeline-node person">고객</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 등록</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 서비스</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 가져오기</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">문의 수집 기능</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">원문 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 원본 DB</div></div></div><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">2</span><span>AI 1차 분류</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 원본 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">대기 문의 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node daemon">분류 데몬</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 전달 · 분류 요청과 응답</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node model">LLM API<br>분류</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">분류 결과 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage is-active"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">3</span><span>사람의 분류 검수</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">제안 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">검수 내용 표시</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node person">운영자</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">승인·재분류</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">확정값·코멘트 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">4</span><span>답변 초안 생성</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">답변 대기 문의 · 참고 답변 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node daemon">답변 생성 데몬</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의·참고 답변·지침 전달 / 초안 생성 요청</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node model">LLM API<br>답변 생성</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">초안·참고 ID 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">5</span><span>답변 검수와 전달</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">초안 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">승인·재작성</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node person">운영자</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">확정 답변 전달</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 서비스</div></div></div></div><figcaption>강조된 단계에서 만들거나 확인하는 흐름입니다. 색이 옅은 단계는 앞뒤 맥락입니다.</figcaption></figure>
```

## 실습하기

### 목표

- AI 분류를 사람이 승인하거나 재분류하는 저장 흐름을 구현합니다.
- 검수 코멘트를 별도 임베딩해 관련 코멘트를 검색합니다.

### 프롬프트

1. 기존 API 패턴에 맞춰 분류 검수 입력을 설계해줘. 승인과 재분류, 코멘트 입력을 구분하고 같은 요청이 다시 들어와도 중복 이력이 생기지 않도록 현재 시스템의 방식에 맞는 제안을 해줘.

   (사람의 결정을 명시적으로 기록하는 방법을 정합니다.)

2. 가명 샘플로 승인과 재분류를 각각 저장해줘. 임베딩 요청이 실패하는 경우도 확인해 사람의 결정은 유지되고 벡터만 재시도 대기 상태가 되게 해줘. 성공한 코멘트는 유사 검색해서 원래 문의와 검수 기록을 확인해줘.

   (결정과 설명이 검색 가능한 상태로 남았는지 확인합니다.)

## 이해하기

### 목표

- 검수 코멘트와 확정 분류가 서로 다른 역할을 하는 이유를 설명합니다.
- 재시도 때 검수 이력이 중복되지 않도록 하는 방법을 설명합니다.

### 프롬프트

1. 코멘트 문장만으로 확정 분류를 대신할 수 없는 사례를 하나 만들고, 두 데이터를 각각 저장해야 하는 이유를 설명해줘.

   (결정값과 결정의 근거를 분리해 이해합니다.)

2. 같은 검수 요청을 다시 처리했을 때 데이터베이스에서 확인해야 할 점을 알려줘.

   (반복 요청이 업무 이력을 왜곡하지 않는지 살펴봅니다.)
