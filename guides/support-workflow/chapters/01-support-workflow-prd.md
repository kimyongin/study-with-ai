---
anchor: lesson-01
---

# 문의 처리 흐름과 요구사항 정하기

## 개념

기존 문의 시스템에 AI를 붙일 때는 모델 호출부터 시작하지 않습니다. 어떤 데이터를 받고, AI가 무엇을 제안하며, 사람이 무엇을 확정하는지 먼저 정해야 합니다. 그래야 저장 구조와 실패 시 동작을 함께 설계할 수 있습니다.

문의 원본 DB에는 CS 서비스에서 수집한 원문을 보관하고, 문의 처리 DB에는 AI 분류와 사람의 검수 결과, 답변 초안을 기록합니다. 두 DB가 실제로 서로 다른 서버일 필요는 없습니다. 기존 구조를 확인해 논리적으로 구분합니다.

아래 그림은 손그림의 CS 서비스, 수집 기능, 두 DB, 분류 데몬, 답변 생성 데몬, LLM API, 운영 도구를 따라 문의가 흐르는 길을 보여줍니다. 임베딩 검색은 전체 길을 복잡하게 만들지 않도록 03장에서 별도 보조 흐름으로 다룹니다.

```html-figure
<figure class="guide-figure"><h3>손그림 방식으로 본 문의 처리 흐름</h3><div class="pipeline-map"><div class="pipeline-stage is-active"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">1</span><span>문의 접수와 원문 저장</span></div><div class="pipeline-flow"><div class="pipeline-node person">고객</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 등록</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 서비스</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 가져오기</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">문의 수집 기능</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">원문 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 원본 DB</div></div></div><div class="pipeline-stage is-active"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">2</span><span>AI 1차 분류</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 원본 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">대기 문의 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node daemon">분류 데몬</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 전달 · 분류 요청과 응답</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node model">LLM API<br>분류</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">분류 결과 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage is-active"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">3</span><span>사람의 분류 검수</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">제안 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">검수 내용 표시</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node person">운영자</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">승인·재분류</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">확정값·코멘트 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage is-active"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">4</span><span>답변 초안 생성</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">답변 대기 문의 · 참고 답변 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node daemon">답변 생성 데몬</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의·참고 답변·지침 전달 / 초안 생성 요청</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node model">LLM API<br>답변 생성</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">초안·참고 ID 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage is-active"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">5</span><span>답변 검수와 전달</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">초안 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">승인·재작성</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node person">운영자</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">확정 답변 전달</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 서비스</div></div></div></div><figcaption>강조된 단계에서 만들거나 확인하는 흐름입니다. 색이 옅은 단계는 앞뒤 맥락입니다.</figcaption></figure>
```

문의의 현재 위치는 상태로 표시합니다. 이름은 기존 시스템의 규칙에 맞추되, AI가 만든 결과와 사람의 확정 결과가 뒤섞이지 않게 합니다.

| 상태 예시 | 다음 담당자 | 다음 결과 |
| --- | --- | --- |
| `classification_pending` | 분류 데몬 | AI 분류 제안 |
| `classification_review` | 사람 검수자 | 확정 분류와 코멘트 |
| `reply_pending` | 답변 생성 데몬 | 답변 초안과 참고 자료 ID |
| `reply_review` | 사람 검수자 | 승인 답변 또는 재작성 요청 |
| `completed` | 없음 | 확정 답변 보관 |

외부 API 오류는 상태를 곧바로 완료로 바꾸지 않습니다. 재시도할 오류인지 사람이 확인할 오류인지 나누고, 같은 문의를 두 데몬이 동시에 처리하지 않도록 기존 작업 잠금이나 점유 방식을 사용합니다.

## 실습하기

### 목표

- 기존 시스템을 확인하고 추가 기능의 범위를 문서로 정리합니다.
- 각 처리 단계의 저장 결과와 확인 방법을 짝지어 적습니다.

### 프롬프트

1. 현재 저장소의 구조와 기존 문의 처리 흐름을 조사하고, 확인한 사실과 아직 모르는 점을 나눠서 알려줘.

   (기존 시스템에서 유지할 구성요소와 추가할 위치를 찾습니다.)

2. 문의 접수부터 사람이 승인한 답변까지의 요구사항 문서를 작성해줘. 데이터 입력, AI 제안, 사람의 검수, 예외 상황, 완료 확인 방법을 포함하고 기존 기술 스택은 바꾸지 않는다고 명시해줘.

   (구현 전에 기능 범위와 성공 조건을 합의합니다.)

## 이해하기

### 목표

- 사람의 검수가 필요한 단계와 저장해야 할 결과를 설명합니다.
- 기존 시스템 조사가 설계에 주는 영향을 설명합니다.

### 프롬프트

1. 작성한 요구사항에서 AI가 결정하는 내용과 사람이 확정하는 내용을 나눠 설명해줘.

   (AI 제안과 서비스의 최종 결정을 구별합니다.)

2. 기존 API나 작업 데몬의 정보를 아직 확인하지 못했다면 어떤 설계 결정을 보류해야 하는지 문서 내용을 근거로 알려줘.

   (확인되지 않은 시스템 구조를 가정으로 굳히지 않습니다.)
