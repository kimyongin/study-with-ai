---
anchor: lesson-04
---

# LLM으로 문의 1차 분류하기

## 개념

LLM은 정해진 분류 항목과 설명, 문의 본문을 입력받아 분류를 제안합니다. 모델이 임의의 새 항목을 만들지 않도록 출력 형식을 제한하고, 결과를 저장하기 전에 허용된 분류인지 확인해야 합니다.

분류 결과에는 제안한 항목뿐 아니라 사용한 모델과 프롬프트 버전, 처리 상태를 남깁니다. 확신도는 모델이 제공하거나 별도 기준으로 계산한 경우에만 의미를 정해 사용합니다. 근거 문구를 요청하더라도 실제 문의 내용에 기반하는지 검수해야 합니다.

분류 API의 응답은 서비스가 기대하는 자료형과 허용 목록에 맞는지 검사합니다. 예를 들어 다음 JSON은 제안 결과를 나타내며, 실제 분류 이름은 운영자가 승인한 목록에서만 선택합니다.

| 응답 필드 | 예시 값 |
| --- | --- |
| `category` | `billing` |
| `reason` | `문의에 결제 취소 요청이 포함되어 있습니다.` |

응답이 파싱되지 않거나 허용되지 않은 분류를 가리키면 확정값으로 저장하지 않습니다. 재시도 가능한 API 오류와 사람이 판단해야 하는 불확실한 분류도 서로 다른 상태로 기록합니다. 모델이 숫자로 내놓은 확신도를 검증된 확률처럼 취급하지 않습니다.

이 장에서는 유사 문의 검색 결과를 참고해 AI가 분류를 제안하는 단계를 만듭니다. 제안은 아직 사람이 확인하기 전 상태입니다.

```html-figure
<figure class="guide-figure"><h3>전체 흐름에서 AI 분류가 일어나는 위치</h3><div class="pipeline-map"><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">1</span><span>문의 접수와 원문 저장</span></div><div class="pipeline-flow"><div class="pipeline-node person">고객</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 등록</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 서비스</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 가져오기</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">문의 수집 기능</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">원문 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 원본 DB</div></div></div><div class="pipeline-stage is-active"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">2</span><span>AI 1차 분류</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 원본 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">대기 문의 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node daemon">분류 데몬</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 전달 · 분류 요청과 응답</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node model">LLM API<br>분류</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">분류 결과 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">3</span><span>사람의 분류 검수</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">제안 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">검수 내용 표시</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node person">운영자</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">승인·재분류</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">확정값·코멘트 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">4</span><span>답변 초안 생성</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">답변 대기 문의 · 참고 답변 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node daemon">답변 생성 데몬</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의·참고 답변·지침 전달 / 초안 생성 요청</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node model">LLM API<br>답변 생성</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">초안·참고 ID 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">5</span><span>답변 검수와 전달</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">초안 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">승인·재작성</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node person">운영자</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">확정 답변 전달</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 서비스</div></div></div></div><figcaption>강조된 단계에서 만들거나 확인하는 흐름입니다. 색이 옅은 단계는 앞뒤 맥락입니다.</figcaption></figure>
```

## 실습하기

### 목표

- 분류 체계와 LLM 입력·출력 형식을 정의합니다.
- 샘플 문의를 분류해 구조화된 결과를 저장합니다.

### 프롬프트

1. 기존 문의를 살펴 분류 항목, 각 항목의 뜻, 헷갈리는 경계 사례를 제안해줘. 빈도만으로 항목을 확정하지 말고 운영 담당자가 검토할 질문을 함께 적어줘.

   (사람이 일관되게 사용할 분류 기준을 먼저 마련합니다.)

2. 확정된 분류 목록만 출력하도록 LLM API 요청과 응답 검증을 구현해줘. 잘못된 형식, 알 수 없는 분류, 타임아웃은 서로 다른 처리 상태로 남기고, API 재시도 가능 여부와 사람이 검수해야 하는 경우를 구분해 샘플 결과로 확인해줘.

   (모델 응답을 바로 업무 데이터로 믿지 않고 검증합니다.)

## 이해하기

### 목표

- 분류 항목 정의와 검증이 필요한 이유를 설명합니다.
- API 실패와 정상 분류 결과를 구분합니다.

### 프롬프트

1. 분류 항목 설명이 모호한 샘플에서 결과가 어떻게 달라졌는지 살펴보고 기준을 개선할 문장을 제안해줘.

   (분류 품질을 개선할 수 있는 지점을 찾습니다.)

2. 응답 형식 오류와 분류 확신 부족을 각각 시스템에서 어떻게 표현해야 하는지 설명해줘.

   (기술 실패와 사람 검수가 필요한 판단을 구분합니다.)
