---
anchor: lesson-02
---

# PostgreSQL에 문의와 검수 이력 저장하기

## 개념

문의 수집 기능은 원문을 문의 원본 DB에 저장합니다. 분류 데몬과 답변 생성 데몬은 문의 처리 DB를 통해 작업을 이어갑니다. 실제 환경에서는 두 DB가 같은 PostgreSQL 인스턴스 안의 스키마나 테이블일 수 있습니다. 경계는 저장 위치보다 담당하는 데이터와 접근 흐름으로 구분합니다.

문의 본문과 임베딩은 문의 ID로 연결합니다. AI가 제안한 분류와 사람이 확정한 분류도 구분해서 저장해야 나중에 모델의 결과와 실제 검수 결과를 비교할 수 있습니다.

초안이나 검수 결과를 기존 문의 행에 덮어쓰면 누가 무엇을 바꿨는지 알기 어렵습니다. 상태와 검수 이력을 분리하고, 코멘트에는 작성자와 시각을 함께 기록하는 구조를 검토합니다. 실제 테이블과 이름은 기존 시스템의 규칙에 맞춥니다.

이 장은 문의가 들어온 뒤 결과가 쌓일 저장 구조를 설계합니다. 다음 장부터 이 저장 구조에 임베딩과 처리 결과를 연결합니다.

기존 문의 테이블이 있으면 원문을 다시 복제하지 않고 기존 문의 ID를 참조합니다. 아래 표는 새 시스템을 만들라는 뜻이 아니라, 각 데이터의 소유 관계를 확인하는 설계 초안입니다.

| 데이터 | 저장할 핵심 값 | 연결 기준 |
| --- | --- | --- |
| 임베딩 | 원문 종류, 모델과 버전, 차원, 벡터, 생성 시각 | 문의 ID 또는 검수 기록 ID |
| 분류 제안 | 분류 항목, 모델과 프롬프트 버전, 결과 상태 | 문의 ID |
| 분류 검수 | 확정 분류, 검수자, 코멘트, 검수 시각 | 분류 제안 ID |
| 답변 초안 | 초안 본문, 모델·지침 버전, 참고 답변 ID, 생성 상태 | 문의 ID |
| 답변 검수 | 승인 답변, 수정 여부, 검수자, 코멘트, 검수 시각 | 답변 초안 ID |

처리 중간에 오류가 나도 문의 원문과 이미 끝난 검수 기록은 보존해야 합니다. 데몬이 읽을 작업 상태와 사람이 확정한 이력을 구별하고, 같은 작업이 재시도될 때 기존 결과를 어떻게 찾을지 기존 시스템의 작업 ID 규칙에 맞춥니다.

```html-figure
<figure class="guide-figure"><h3>원본 DB와 처리 DB가 데이터를 주고받는 위치</h3><div class="pipeline-map"><div class="pipeline-stage is-active"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">1</span><span>문의 접수와 원문 저장</span></div><div class="pipeline-flow"><div class="pipeline-node person">고객</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 등록</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 서비스</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 가져오기</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">문의 수집 기능</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">원문 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 원본 DB</div></div></div><div class="pipeline-stage is-active"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">2</span><span>AI 1차 분류</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 원본 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">대기 문의 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node daemon">분류 데몬</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 전달 · 분류 요청과 응답</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node model">LLM API<br>분류</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">분류 결과 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage is-active"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">3</span><span>사람의 분류 검수</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">제안 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">검수 내용 표시</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node person">운영자</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">승인·재분류</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">확정값·코멘트 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage is-active"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">4</span><span>답변 초안 생성</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">답변 대기 문의 · 참고 답변 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node daemon">답변 생성 데몬</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의·참고 답변·지침 전달 / 초안 생성 요청</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node model">LLM API<br>답변 생성</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">초안·참고 ID 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage is-active"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">5</span><span>답변 검수와 전달</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">초안 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">승인·재작성</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node person">운영자</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">확정 답변 전달</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 서비스</div></div></div></div><figcaption>강조된 단계에서 만들거나 확인하는 흐름입니다. 색이 옅은 단계는 앞뒤 맥락입니다.</figcaption></figure>
```

## 실습하기

### 목표

- 기존 PostgreSQL 스키마를 조사합니다.
- 문의, 임베딩, 분류·답변 검수 이력의 관계를 설계합니다.

### 프롬프트

1. 현재 데이터베이스 스키마에서 문의와 사용자, 상태, 변경 이력을 어떻게 표현하는지 확인하고 관련 테이블을 요약해줘.

   (새 기능이 기존 데이터와 어떤 관계를 맺을지 확인합니다.)

2. 요구사항에 맞는 추가 테이블과 관계를 제안해줘. 기존 문의 테이블을 재사용할 수 있는지 먼저 판단하고, 임베딩, AI 분류, 확정 분류, 답변 초안, 승인 답변, 검수 코멘트를 구분해줘. 각 외래 키, 유일성 조건, 상태값과 재시도 식별자를 설명하고 기존 스키마와 충돌하는 변경은 실행하지 말고 마이그레이션 초안으로 보여줘.

   (이력과 원본 데이터를 보존하는 데이터 구조를 설계합니다.)

## 이해하기

### 목표

- AI 제안과 사람의 확정 결과를 별도 저장하는 이유를 설명합니다.
- 임베딩 모델 버전과 원본 레코드 연결의 역할을 설명합니다.

### 프롬프트

1. 분류 결과를 하나의 값으로 계속 덮어쓰면 검수 이력과 품질 분석에서 어떤 정보가 사라지는지 설명해줘.

   (데이터 변경 이력이 필요한 이유를 구체적으로 알아봅니다.)

2. 임베딩 모델이 바뀌었을 때 기존 벡터를 구분할 정보가 없으면 어떤 문제가 생기는지 설명해줘.

   (서로 다른 모델에서 만든 벡터를 혼합 검색할 위험을 살펴봅니다.)
