# GitHub Pages로 프론트엔드 배포

## 학생의 목표
GitHub Pages는 저장소의 정적 웹사이트를 인터넷에 제공하는 호스팅이다. GitHub Actions는 작업을 자동화하는 기능이다. 처음에는 리포트만 게시했지만 이제 site/ 전체(앱과 학습 리포트)를 배포하도록 기존 설정을 확장한다.

## 에이전트 실행 지침
todo-web의 기존 리포트용 Pages 설정을 확인하고 최신 GitHub Docs에 따라 site/ 전체(앱 및 site/daily/)만 배포하도록 GitHub Actions를 확장해줘. 기본 브랜치에서 site/ 또는 배포 워크플로가 변경되거나 수동 실행할 때 배포하도록 해줘. 기존 날짜별 리포트 URL과 목록을 유지하고, 민감 정보 및 배포 범위를 확인한 후 승인받아 커밋·푸시해. 앱 URL과 리포트 URL, HTTP 응답 및 화면을 확인해줘. 내 요청에서 파일 변경, 커밋·푸시, Actions 배포까지의 흐름과 사용자가 URL로 접속해 브라우저에 화면이 나타나기까지의 흐름을 구분해서 설명해줘.

## 단계와 주의사항
GitHub Pages는 Node.js 서버나 DB를 계속 실행하는 백엔드가 아니다. todo-web 전체는 공개 GitHub 저장소이고 Pages에는 site/만 배포된다. 할 일 앱과 학습 리포트는 별도 URL로 제공된다. 학습 리포트는 로그인과 무관한 공개 페이지이므로 개인정보나 비밀 값을 담지 않는다.

## 완료 기준
- 결과물: 공개 할 일 앱과 기존 학습 리포트가 함께 동작하는 Pages 배포
- 확인: 저장소와 배포된 웹사이트의 차이, 앱 URL과 리포트 URL의 차이를 설명하고 실제 공개 링크와 배포 결과를 확인한다.

## 참고 자료
- [GitHub Pages 게시 소스 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Actions 사용자 정의 Pages 배포](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
