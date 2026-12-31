---
anchor: lesson-02
---

# 문의를 벡터화하고 유사 사례 찾기

## 개념

문의 원문을 임베딩 작업이 읽어 임베딩 API에 보내고, 응답 벡터와 모델 버전을 문의 처리 DB에 저장합니다. 저장한 벡터로 유사 문의를 찾습니다. 검수 코멘트는 04장과 06장에서 저장된 뒤 같은 작업 흐름으로 벡터화합니다.

```html-figure
<figure class="guide-figure support-overview"><h3>② 문의 벡터화와 유사도 검색</h3><img src="./support-workflow/overview-02.svg" alt="전체 시스템에서 문의 처리 데몬과 처리 DB의 검색 자료 흐름을 보여주는 구성"><figcaption>전체 구성에서 처리 DB와 데몬이 검색 자료를 주고받는 위치를 봅니다. 자세한 임베딩 요청과 벡터 저장은 아래 그림에 나타냅니다. <a href="./support-workflow/overview.drawio" download>draw.io 원본 (6개 장별 페이지)</a></figcaption></figure>
<figure class="guide-figure support-overview"><h3>② 임베딩 요청과 벡터 저장</h3><img src="./support-workflow/embedding-flow.svg" alt="문의 원문과 검수 코멘트를 임베딩 작업이 읽고 임베딩 API로 벡터를 만든 뒤 문의 처리 DB에 저장하는 흐름"><figcaption>주황색 ②가 이 장의 전체 벡터 생성 흐름입니다. 같은 모델 버전의 벡터끼리 비교하고, 문의 원문과 검수 코멘트의 원본 ID를 보존합니다. <a href="./support-workflow/embedding-flow.drawio" download>임베딩 흐름 draw.io 원본</a></figcaption></figure>
```

벡터에는 `source_type`, `source_id`, 원본 버전, 임베딩 모델과 버전을 함께 연결합니다. 문의는 `inquiry`, 분류 코멘트는 `classification_comment`, 답변 코멘트는 `reply_comment`로 구분합니다. 승인 답변 자체의 벡터는 답변 문장으로 직접 검색할 필요가 있을 때만 추가합니다.

임베딩 API가 실패하면 원문은 그대로 두고 벡터 작업만 재시도합니다. `pending`, `processing`, `ready`, `retryable_failed`처럼 작업 상태를 관리하고, 같은 원본 버전·모델 버전에 중복 벡터가 쌓이지 않도록 고유 키를 둡니다. 모델 버전이나 차원이 다른 벡터를 한 검색에 섞지 않습니다.

`pgvector`의 코사인 거리 연산자 `<=>`는 값이 작을수록 가깝습니다. 아래 SQL은 사람이 확정한 분류가 있는 문의만 검색 후보에 포함하는 구조 예시입니다.

| SQL 구간 | 핵심 조건 |
| --- | --- |
| `SELECT e.source_id, r.final_category, 1 - (e.embedding <=> $1::vector) AS similarity` | 문의 ID, 확정 분류, 유사도 반환 |
| `FROM embeddings e JOIN classification_reviews r ON r.inquiry_id = e.source_id` | 벡터와 사람의 검수 결과 연결 |
| `WHERE e.source_type = 'inquiry' AND e.model_version = $2` | 문의 종류와 모델 버전 제한 |
| `AND r.final_category IS NOT NULL AND r.reviewed_at IS NOT NULL` | 사람이 확인한 분류만 포함 |
| `ORDER BY e.embedding <=> $1::vector LIMIT $3` | 가까운 사례부터 개수 제한 |

검수 이력을 이벤트로 쌓는 구조에서는 먼저 문의별 최신 확정 분류를 고르는 뷰나 CTE를 사용합니다. 여러 이벤트를 바로 조인하면 같은 문의가 중복될 수 있습니다. 데이터가 작을 때 정확 검색을 기준으로 결과를 확인하고, 데이터가 커진 뒤 `vector_cosine_ops` 인덱스를 실제 검색 품질과 응답 시간으로 평가합니다.

## 실습하기

### 목표

- 가명 문의를 임베딩해 PostgreSQL에 저장합니다.
- 모델 버전을 일치시킨 뒤 비슷한 문의를 검색합니다.

### 프롬프트

1. 기존 API 호출 방식에 맞춰 임베딩 API 연결 지점을 찾고, 개발용 비밀 키를 안전하게 다뤄줘. 키 값은 출력하거나 저장소에 기록하지 마.

   (이 단계의 입력과 저장 결과를 확인합니다.)
2. 문의 ID와 모델 버전을 포함하는 임베딩 작업·벡터 저장 구조를 제안해줘. 가명 샘플로 검색을 확인하고, 중복 재시도와 API 실패 시 원문 보존도 설명해줘.

   (이 단계의 입력과 저장 결과를 확인합니다.)

### 직접 확인하기

- 임베딩 API 결과가 원본 문의 ID와 모델 버전에 연결됩니다.
- 비슷한 문의가 검색되고 거리 또는 유사도 점수를 확인할 수 있습니다.
- 모델 버전이 다르거나 검수되지 않은 분류 사례가 후보로 섞이지 않습니다.

## 이해하기

### 목표

- 임베딩 작업 상태와 문의의 업무 상태를 나누는 이유를 설명합니다.
- 검색에 같은 모델 버전만 사용하는 이유를 설명합니다.

### 프롬프트

1. 이 장의 데이터 흐름에서 입력, 처리 주체, 저장 결과를 짝지어 설명해줘.

   (화살표의 시작과 끝이 각 시스템의 역할과 어떻게 연결되는지 확인합니다.)

2. 이 장에서 외부 API나 저장소 연동에 실패하면 어떤 데이터와 상태를 보존해야 하는지 설명해줘.

   (실패 처리가 다음 장의 흐름을 막거나 확정 결과를 지우지 않는지 확인합니다.)
