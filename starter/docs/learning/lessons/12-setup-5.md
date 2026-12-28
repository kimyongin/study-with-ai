# Node.js 개발 환경 구축

## 학습자의 목표

내 실습 폴더의 시작 페이지를 브라우저에서 http://127.0.0.1:8080으로 열고 싶습니다. 127.0.0.1은 내 컴퓨터를 가리킵니다. 이 주소로 요청이 오면 파일을 보내 주는 프로그램이 **로컬 개발 서버**입니다.

에이전트는 브라우저 밖에서 JavaScript를 실행하는 **Node.js**를 사용해 그 서버를 켭니다. 서버를 실행하는 데 필요한 도구는 **npm**으로 설치할 수 있습니다. 그림에서 에이전트가 서버를 켜면 브라우저가 시작 페이지를 받아 옵니다. 서버를 끄면 파일은 그대로 있어도 그 주소에서 페이지를 받을 수 없습니다.

## 실습 요청 예시
내 실습 폴더에서 Node.js로 내 컴퓨터에서만 열리는 시작 페이지를 준비해줘. 필요한 도구가 없으면 설치 전에 물어봐. 서버를 띄우고 실제로 열리는 주소를 알려줘.

## 실습 설정 참고
todo-web에서 지원 중인 Node.js LTS와 npm을 확인하고 필요하면 승인받아 설치해줘. package.json 및 개발용 정적 서버(http-server)를 구성하고 site/에 임시 시작 페이지를 만들어 npm run dev가 http-server site -a 127.0.0.1 -p 8080 처럼 로컬에서만 실행되게 해줘. 기존 파일은 덮어쓰지 말고 .gitignore에 node_modules와 민감 파일을 제외해. 실행 후 HTTP 응답과 화면 또는 확인할 URL을 제공해줘.

## 단계와 주의사항
Node.js로 실행한 개발 서버가 페이지 파일을 브라우저에 보내면, 화면의 JavaScript는 브라우저에서 실행된다.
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
