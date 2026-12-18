# AGENTS.md — infoUX 스타터

> 이 프로젝트에서 UI·CSS·HTML 작업을 하는 모든 AI 코딩 에이전트가 따르는 계약이다. Claude Code는 `CLAUDE.md`가 이 파일을 불러온다.
> 기준 문서는 infoUX MCP(`npx -y @infomind-ux/infoux-mcp`)가 준다. 붙어 있지 않으면 `claude mcp add infoux -- npx -y @infomind-ux/infoux-mcp`로 붙인다(Codex·Cursor도 같은 명령을 각자 설정에 넣는다).

## 작업 순서

1. 사이트 유형(일반사이트·공공서비스·공공기관·CMS·관리자·커머스·예약), 핵심 과업, 페이지 유형을 정한다. 형식은 `contracts/task-contract.md`다. `infoux.json`에 `profile`·`pageTypes`가 있으면 그것이 선언이다. 단순 수정은 응답에 한 줄로 밝힌다. 정하지 못한 것은 가정을 밝히고 진행한다.
2. MCP `get_workflow`로 작업에 맞는 절차를 읽는다.
3. 고치는 파일과 가장 가까운 `AGENTS.md`를 읽는다(`src/styles/`, `src/snippets/`, `tokens/`).
4. 기존 컴포넌트와 스니펫을 먼저 찾아 쓴다(MCP `list_components`, `src/snippets/`).
5. `npm run check`와 `npm run lint:css`를 돌린다.

메인·랜딩 페이지는 MCP `get_reference("design-intelligence")`를 따른다. 브리프와 실제 재료로 자유롭게 디자인하고, 오류만 좁게 고치고, 사람이 판정한다. 납품 검사(`npm run check:release`)는 `docs/design-plan.md`의 사람 판정 「승인」을 본다.

## 오류와 경고

- **오류**는 정답이 있는 것이다 — 접근성, 법령, KRDS 필수, 빌드를 깨는 것. 고친다. 요구사항을 바꾸지 않고는 고칠 수 없으면 사용자에게 알린다.
- **경고**는 작업·커밋·납품을 막지 않는다. 두 가지다. 「취향」 표시가 붙은 경고(섹션 구성, 장식, 모양, 카피 톤)는 사람이 판단할 것이다 — 맥락에 맞으면 그대로 두고, 메인·랜딩에서는 고치지 않고 사람 판정에 넘긴다. 표시가 없는 경고(모션 최소화, alt 품질, 과업 진입 등)는 좁게 고치는 쪽이 기본이다.
- 멈추고 묻는 경우는 둘이다 — 오류를 요구사항을 바꾸지 않고는 고칠 수 없을 때, 외부 AI에 넣을 자료에 비공개 표시나 개인정보가 있는데 발주처 승인이 확인되지 않을 때.
- 규칙끼리 부딪치면 접근성이 먼저다.

## 항상 지키는 바닥

- 색은 `var(--color-*)` 토큰만 쓴다. 브랜드 색은 `tokens/brand.json`에서만 바꾼다.
- 루트 글자 크기가 62.5%다. 간격·크기·글자는 rem 값이나 Tailwind rem 임의값(`p-[2.4rem]`)으로 쓰고, Tailwind 기본 스케일(`p-4`, `text-sm`)은 쓰지 않는다. 글자는 1.3rem 아래로 내리지 않는다.
- 페이지 골격은 건너뛰기 링크 → `header#header` → `main#main` → `footer#footer`이고, `main` 안은 `section > .container`다. 섹션마다 접근 가능한 이름을 준다.
- 누르는 것은 `<button>`·`<a>`다. 이미지 `alt`, 폼 `<label>`, 초점 표시, 모바일 터치 영역 44px을 지킨다. 모달·탭·아코디언 같은 위젯은 필수 ARIA를 갖춘다.
- 클래스 이름은 BEM이다(5-objects·6-components). 상태는 ARIA·`hidden` 속성으로 먼저 표현한다. CSS에 없는 클래스를 지어내지 않는다.
- CSS 규칙은 모두 `@layer` 안에 둔다. 프로젝트 변형은 `@layer components`에 둔다. SCSS는 쓰지 않는다.
- 실제 콘텐츠를 쓴다. 문구·연락처·링크를 지어내지 않는다. 아이콘은 카탈로그에서 가져온다.
- 공식 배너·정부 상징·운영기관 식별자는 대상이 확인된 때만 만든다. 개인정보 수집 폼은 고지 없이 동의를 받지 않는다.

규칙 전문과 예시는 MCP `get_rules`에 있다.

## 하네스가 없는 프로젝트

`npm run check`가 없는 기존 프로젝트에서는 그 프로젝트의 lint·build·test 명령을 찾아 돌린다. 없으면 바뀐 파일에서 위 바닥 항목을 직접 확인하고, 무엇을 자동으로 무엇을 손으로 봤는지 보고한다.
