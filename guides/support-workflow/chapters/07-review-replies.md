---
anchor: lesson-07
---

# 답변 검수 결과를 저장하고 흐름 확인하기

## 개념

사람은 답변 초안을 승인하거나 다시 작성할 수 있습니다. 승인된 답변은 최종 답변으로 저장하고 향후 유사 문의 검색에 사용할 수 있습니다. 재작성한 경우에는 초안과 최종 답변을 연결해 차이를 확인하고, 코멘트와 검수자를 이력에 남깁니다.

전체 흐름을 확인할 때는 각 문의가 어느 상태에 있는지, 작업 실패가 어떻게 표시되는지, 같은 생성 작업이 재시도될 때 중복 초안이 쌓이지 않는지 살펴봅니다. 검색 결과와 답변 초안은 사람이 판단할 수 있도록 참고 자료와 처리 상태를 함께 보여 줍니다.

사람이 승인한 최종 답변만 다음 답변 생성 작업의 검색 후보로 등록합니다. CS 도구는 먼저 답변과 검수 기록을 처리 DB에 저장하고, 별도 임베딩 작업이 승인 답변과 코멘트의 벡터를 추가합니다. 이렇게 답변 저장과 임베딩 상태를 구분하면 임베딩 API 장애가 있어도 승인을 잃지 않습니다. 문의 원문, 프롬프트, 답변이 로그나 오류 추적 도구에 그대로 복사되지 않는지도 확인합니다.

이 장에서는 생성된 초안을 사람이 확인해 최종 답변으로 확정하는 마지막 단계를 만듭니다. 승인된 결과는 이후 비슷한 문의의 참고 자료로 다시 검색될 수 있습니다.

```html-figure
<figure class="guide-figure"><h3>전체 흐름에서 답변이 확정되는 위치</h3><div class="pipeline-map"><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">1</span><span>문의 접수와 원문 저장</span></div><div class="pipeline-flow"><div class="pipeline-node person">고객</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 등록</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 서비스</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 가져오기</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">문의 수집 기능</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">원문 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 원본 DB</div></div></div><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">2</span><span>AI 1차 분류</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 원본 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">대기 문의 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node daemon">분류 데몬</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 전달 · 분류 요청과 응답</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node model">LLM API<br>분류</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">분류 결과 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">3</span><span>사람의 분류 검수</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">제안 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">검수 내용 표시</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node person">운영자</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">승인·재분류</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">확정값·코멘트 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">4</span><span>답변 초안 생성</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">답변 대기 문의 · 참고 답변 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node daemon">답변 생성 데몬</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의·참고 답변·지침 전달 / 초안 생성 요청</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node model">LLM API<br>답변 생성</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">초안·참고 ID 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage is-active"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">5</span><span>답변 검수와 전달</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">초안 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">승인·재작성</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node person">운영자</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">확정 답변 전달</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 서비스</div></div></div></div><figcaption>강조된 단계에서 만들거나 확인하는 흐름입니다. 색이 옅은 단계는 앞뒤 맥락입니다.</figcaption></figure>
```

## 실습하기

### 목표

- 답변 승인과 재작성 결과, 검수 코멘트를 저장합니다.
- 샘플 문의로 접수부터 승인 답변 검색까지의 흐름을 확인합니다.

### 프롬프트

1. 답변 검수에서 승인과 재작성을 구분해 저장하도록 연결해줘. 원본 초안, 최종 답변, 코멘트, 검수자와 시각을 보존하고 승인된 최종 답변만 검색 후보로 등록해줘. 임베딩 API가 실패해도 승인은 보존하고 벡터 생성을 재시도할 수 있게 상태를 분리해줘.

   (사람이 확정한 내용과 검수 설명을 이후에도 활용할 수 있게 합니다.)

2. 가명 문의 몇 건으로 전체 흐름을 실행해 상태 변화, 검색 결과, 생성된 초안과 검수 이력을 보여줘. 개인정보가 로그에 노출되지 않는지와 실패 작업을 다시 처리할 수 있는지도 확인해줘.

   (기능별 성공뿐 아니라 흐름 전체의 연결을 확인합니다.)

## 이해하기

### 목표

- 최종 답변과 초안을 구분해서 검색하는 이유를 설명합니다.
- 개인정보, 품질, 운영 지표를 점검할 방법을 설명합니다.

### 프롬프트

1. 검수자가 초안을 크게 수정한 사례를 찾아 초안과 최종 답변의 차이를 설명하고, 앞으로 검색에 어느 답변을 우선할지 근거를 들어 말해줘.

   (사람의 검수가 검색 자료의 품질을 어떻게 바꾸는지 확인합니다.)

2. 개인정보 노출, 분류 수정률, 답변 재작성률, 검색 관련성을 운영 중 점검할 방법을 제안해줘.

   (완성 뒤에도 안전성과 품질을 관찰할 기준을 마련합니다.)
