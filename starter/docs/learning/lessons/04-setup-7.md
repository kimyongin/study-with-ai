# 프로젝트 지침과 재사용 스킬 등록

## 학생의 목표
교육용 공개 GitHub 저장소에 준비된 공통 지침과 스킬을 학생 프로젝트에 한 번 가져와 등록한다. 그 뒤에는 각 장의 요구사항만 전달하면 된다.

## 에이전트 실행 지침
아래 GitHub 설정 프롬프트를 에이전트에게 전달해줘. 교육용 저장소에서 지침·스킬·템플릿을 todo-web에 등록하고 기존 파일 충돌을 점검하며 승인 후 검증·커밋한다.

## 단계와 주의사항
지침과 스킬은 에이전트에게 작업 방식을 제공하지만 운영체제나 외부 계정의 권한을 자동으로 부여하지는 않는다. 하나의 프로젝트 루트에서 공통 지침과 스킬을 관리한다. 교육용 저장소를 학생의 프로젝트로 사용하거나 원격을 변경하지 않는다. 변경된 스킬은 명시적 승인 후 업데이트하고 기존 학습 기록을 보존한다.
- **프로젝트 확인**: 앞 장에서 생성한 todo-web의 실제 Git 루트와 원격을 확인한다.
- **한 번만 등록**: 에이전트가 kimyongin/study-with-ai의 starter/를 가져와 manifest를 확인하고 파일을 학생 프로젝트 루트 기준으로 등록한다. 기존 파일은 충돌·검토 후 승인받아 병합한다.
- **새 세션에서 검증**: 등록 후 todo-web 루트에서 새 세션을 시작하고 지침과 스킬이 발견되는지 확인한다.
- **짧은 요청으로 사용**: 매일 시작 시 study-start, 끝날 때 daily-report 스킬을 호출한다. 각 장의 실습은 이번 작업만 요청하면 된다. 데이터 이동이나 저장 흐름이 이해되지 않으면 flow-trace 스킬을 요청한다. 중요한 작업 결과와 데일리 리포트에는 같은 원칙이 적용된다.

## 완료 기준
- 결과물: todo-web 공통 지침 및 study-start, daily-report, flow-trace 스킬
- 확인: 프로젝트 루트에서 설정 파일이 존재하며 새 세션에서 지침과 스킬이 인식되는지 확인한다. 파일 존재와 실제 인식은 구분한다.

## 참고 자료
- [교육용 GitHub 설정 파일](https://github.com/kimyongin/study-with-ai/tree/main/starter)
- [Claude Code 프로젝트 지침](https://code.claude.com/docs/en/memory)
- [Claude Code 스킬](https://code.claude.com/docs/en/skills)
- [Codex AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [Codex 스킬](https://learn.chatgpt.com/docs/build-skills)

설치와 업데이트의 상세 절차는 교육용 저장소의 [INSTALL.md](https://github.com/kimyongin/study-with-ai/blob/main/INSTALL.md)를 읽는다.
