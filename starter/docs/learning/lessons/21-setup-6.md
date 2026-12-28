# Supabase 개발 환경 구축

## 학생의 목표
Supabase Cloud는 인터넷에서 접근할 수 있는 백엔드 환경이다. Supabase CLI는 프로젝트를 관리하는 도구이며, 선택적으로 Docker 호환 환경을 이용해 내 PC에서 별도의 테스트 Supabase를 실행할 수 있다.

## 에이전트 실행 지침
todo-web에 공식 Supabase CLI를 개발 의존성으로 설치하고 버전을 확인해줘. 인증 상태와 기존 테스트 프로젝트를 확인한 뒤 재사용 또는 신규 생성의 조직·지역·비용을 설명하고 승인받아 준비해줘. 필요한 공식 로그인이나 보안 입력만 내게 요청해. 비밀 값은 출력하지 말고 실제 접근 가능한 테스트 프로젝트와 공개 가능한 URL을 확인해줘. 별도 로컬 환경은 내가 요청하는 경우에만 계획을 제시해. 에이전트가 실행한 CLI 명령이 로컬 설정과 클라우드 프로젝트 중 어디를 변경했는지 실제 결과로 구분해줘.

## 단계와 주의사항
Supabase CLI를 설치했다고 클라우드 DB가 자동 생성되는 것은 아니다. 로컬 컨테이너 실행과 원격 프로젝트 생성은 별개다. 공개 사이트는 localhost에 있는 학생 PC의 DB에 의존할 수 없다.
- **CLI 설치**: 에이전트가 프로젝트 개발 의존성으로 Supabase CLI를 설치하고 버전을 검증한다.
- **원격 프로젝트 준비**: 에이전트가 접근 가능한 테스트 프로젝트를 조사한다. 신규 생성 시 비용·조직·지역을 확인하고 승인받는다.
- **선택 로컬 환경**: 별도로 요청한 경우 Docker 호환 환경 및 공식 init/start/status/stop 절차를 에이전트에게 위임한다. 기본 학습 경로는 클라우드다.

## 완료 기준
- 결과물: Supabase CLI 및 접근 가능한 클라우드 테스트 프로젝트
- 확인: CLI 버전과 원격 테스트 프로젝트 접근 여부를 확인하고 클라우드와 선택 로컬 환경을 구분한다.

## 참고 자료
- [Supabase CLI 공식 설치·로컬 개발](https://supabase.com/docs/guides/local-development/cli/getting-started)
- [Supabase CLI 프로젝트 관리](https://supabase.com/docs/reference/cli/introduction)
- [Docker Desktop 공식 설치](https://docs.docker.com/get-docker/desktop)
- [Supabase API 키](https://supabase.com/docs/guides/getting-started/api-keys)
