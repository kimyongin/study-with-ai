# Node.js 개발 환경 구축

## 학생의 목표
Node.js는 브라우저 밖에서 JavaScript를 실행하는 환경이다. npm은 프로젝트 도구와 라이브러리를 관리한다. 이번 프로젝트에서는 Node.js로 내 PC의 정적 개발 서버를 실행한다. 배포 때는 HTML·CSS·JavaScript 파일만 공개하면 된다.

## 에이전트 실행 지침
todo-web에서 지원 중인 Node.js LTS와 npm을 확인하고 필요하면 승인받아 설치해줘. package.json 및 개발용 정적 서버(http-server)를 구성하고 site/에 임시 시작 페이지를 만들어 npm run dev가 http-server site -a 127.0.0.1 -p 8080 처럼 로컬에서만 실행되게 해줘. 기존 파일은 덮어쓰지 말고 .gitignore에 node_modules와 민감 파일을 제외해. 실행 후 HTTP 응답과 화면 또는 확인할 URL을 제공해줘.

## 단계와 주의사항
Node.js를 설치했다고 자동으로 백엔드가 생기는 것은 아니다. HTML 화면의 JavaScript는 브라우저에서 실행되며, Node.js는 개발 서버와 CLI 실행에 사용된다. 최종 배포는 정적 호스팅을 유지한다.
- **개발 도구 설치**: 에이전트가 설치 여부와 Node.js LTS 호환성을 확인하고 승인받아 필요한 버전을 설치한다.
- **프로젝트 실행 구성**: 에이전트가 package.json, 개발용 의존성, .gitignore를 설정하고 공개 대상 파일을 site/에 배치한다.
- **실행 검증**: npm run dev를 실행하고 127.0.0.1 로컬 주소의 HTTP 응답을 확인한다.

## 완료 기준
- 결과물: 실행 가능한 Node.js 로컬 개발 서버와 시작 페이지
- 확인: Node.js/npm 버전, 로컬 URL과 HTTP 응답을 확인하고 개발 서버와 공개 배포 서버의 차이를 설명한다.

## 참고 자료
- [Node.js 공식 다운로드](https://nodejs.org/en/download/)
- [npm init 공식 문서](https://docs.npmjs.com/cli/commands/npm-init/)
- [http-server 공식 저장소](https://github.com/http-party/http-server)
