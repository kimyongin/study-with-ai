---
anchor: lesson-03
---

# 문의 임베딩과 유사도 검색

## 개념

문의가 들어오면 LLM 제공자의 임베딩 API에 텍스트를 보내 벡터를 받습니다. 벡터와 함께 문의 ID, 모델 버전, 생성 시각을 저장하면 나중에 원문과 연결하고 재생성 대상을 찾을 수 있습니다.

검색할 때는 새 문의도 같은 임베딩 모델로 변환한 뒤 PostgreSQL에서 가까운 벡터를 찾습니다. 검색 결과에는 거리값이나 유사도 점수와 원문을 함께 표시해 사람이 관련성을 판단할 수 있게 합니다. 처음부터 인덱스 종류를 서두르기보다 작은 데이터로 결과를 확인한 뒤 데이터 크기에 맞춰 인덱스를 선택합니다.

`pgvector`의 코사인 거리 연산자 `<=>`는 값이 작을수록 두 벡터가 가깝습니다. 예를 들어 문의 임베딩을 `vector(1536)`으로 선언했다면 검색 벡터도 같은 차원이어야 합니다. `1536`은 예시일 뿐이며, 실제 차원은 선택한 임베딩 모델 문서에서 확인합니다.

| 순서 | SQL 조각 |
| --- | --- |
| 1 | `SELECT inquiry_id, 1 - (embedding <=> $1::vector) AS similarity` |
| 2 | `FROM inquiry_embeddings WHERE model_name = $2 AND source_type = 'inquiry'` |
| 3 | `ORDER BY embedding <=> $1::vector LIMIT 5` |

위 쿼리에서 `$1`은 같은 모델로 만든 검색 벡터이고 `$2`는 모델 식별자입니다. 실제 컬럼과 파라미터 바인딩 문법은 프로젝트의 데이터 접근 계층에 맞춥니다. 데이터가 적을 때는 전체 비교로 결과를 먼저 확인하고, 커진 뒤 `vector_cosine_ops`를 쓰는 인덱스를 검토합니다. 모델이 다르거나 차원이 다른 벡터를 한 검색에 섞지 않습니다.

한 임베딩 컬럼에 같은 차원의 벡터를 저장하는 경우 다음 인덱스를 검토할 수 있습니다. 실제 데이터 크기와 질의 패턴으로 인덱스 전후의 검색 결과와 응답 시간을 비교한 뒤 적용합니다.

인덱스 정의는 `CREATE INDEX inquiry_embeddings_cosine_hnsw ON inquiry_embeddings USING hnsw (embedding vector_cosine_ops);`와 같습니다.

이 장에서는 문의를 벡터로 바꾸고 비슷한 과거 문의를 찾는 부분을 만듭니다. 검색된 사례는 뒤의 분류와 답변 생성 단계에서 맥락으로 쓰입니다.

```html-figure
<figure class="guide-figure"><h3>전체 흐름 안의 임베딩 보조 경로</h3><div class="pipeline-map"><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">1</span><span>문의 접수와 원문 저장</span></div><div class="pipeline-flow"><div class="pipeline-node person">고객</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 등록</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 서비스</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 가져오기</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">문의 수집 기능</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">원문 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 원본 DB</div></div></div><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">2</span><span>AI 1차 분류</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 원본 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">대기 문의 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node daemon">분류 데몬</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의 전달 · 분류 요청과 응답</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node model">LLM API<br>분류</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">분류 결과 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">3</span><span>사람의 분류 검수</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">제안 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">검수 내용 표시</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node person">운영자</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">승인·재분류</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">확정값·코멘트 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage is-active"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">4</span><span>답변 초안 생성</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">답변 대기 문의 · 참고 답변 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node daemon">답변 생성 데몬</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">문의·참고 답변·지침 전달 / 초안 생성 요청</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node model">LLM API<br>답변 생성</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">초안·참고 ID 저장</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node database">문의 처리 DB</div></div></div><div class="pipeline-stage"><div class="pipeline-stage-heading"><span class="pipeline-stage-number">5</span><span>답변 검수와 전달</span></div><div class="pipeline-flow"><div class="pipeline-node database">문의 처리 DB</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">초안 조회</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 운영 도구</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">승인·재작성</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node person">운영자</div><div class="pipeline-arrow"><span class="pipeline-arrow-label">확정 답변 전달</span><span class="pipeline-arrow-line" aria-hidden="true">→</span></div><div class="pipeline-node system">CS 서비스</div></div></div><p class="pipeline-note">보조 흐름 · 문의와 검수 코멘트를 임베딩 모델 API로 벡터화해 처리 DB에 저장합니다. 답변 데몬은 문의 벡터로 승인 답변을 조회합니다.</p></div><figcaption>강조된 단계에서 만들거나 확인하는 흐름입니다. 색이 옅은 단계는 앞뒤 맥락입니다.</figcaption></figure>
```

## 실습하기

### 목표

- LLM API에서 임베딩을 받아 PostgreSQL에 저장합니다.
- 샘플 문의와 비슷한 과거 문의를 찾아 관련성과 순서를 확인합니다.

### 프롬프트

1. 프로젝트에서 비밀 키를 안전하게 제공하는 방법과 기존 API 호출 패턴을 확인하고, 문의 임베딩 기능을 어디에 연결할지 제안해줘. 키 값을 출력하거나 저장소에 기록하지 마.

   (기존 서버의 보안 설정과 호출 방식을 재사용합니다.)

2. 현재 PostgreSQL 버전과 확장 사용 가능 여부를 확인해줘. 승인된 개발 데이터베이스에만 필요한 마이그레이션 초안을 만들고, 가명 샘플 문의를 저장한 뒤 벡터 검색 결과를 보여줘.

   (실제 문의를 쓰지 않고 임베딩 저장과 검색을 확인합니다.)

## 이해하기

### 목표

- 벡터 검색 결과가 의미상 비슷한 문의를 나타내는 방식을 설명합니다.
- 임베딩과 인덱스의 제약을 설명합니다.

### 프롬프트

1. 검색에 사용한 샘플 문의와 결과를 비교해 어떤 표현이 달라도 비슷한 뜻으로 검색됐는지 설명해줘.

   (키워드 일치와 의미 유사 검색의 차이를 관찰합니다.)

2. 결과가 관련 없는 문의를 포함하거나 필요한 문의를 놓칠 수 있는 이유와, 사람이 확인할 지점을 설명해줘.

   (유사도 점수가 정답 보증이 아니라는 점을 확인합니다.)
