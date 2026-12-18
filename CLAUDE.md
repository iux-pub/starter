# [프로젝트명] — 개발 가이드

@AGENTS.md

작업 계약은 `AGENTS.md` 하나다. 위 줄이 그 파일을 불러온다. 내용이 보이지 않으면 `AGENTS.md`를 먼저 읽는다.

## 프로젝트

KRDS(범정부 UI/UX 디자인 시스템)의 접근성·구조 원칙과 INFOMIND UX팀 표준을 적용한 프로젝트다. Tailwind v4, 표준 CSS nesting, BEM, ITCSS 다섯 계층을 쓴다.

```
src/styles/        # style.css(진입점) · 3-generic · 4-elements · 5-objects · 6-components · 7-utilities
src/snippets/      # 컴포넌트 마크업 스니펫
src/js/
tokens/            # foundation.json(고치지 않는다) · brand.json(프로젝트가 바꾼다) · build/tokens.css(생성물)
contracts/         # 검사기가 읽는 계약
```

## 명령어

```bash
npm run build:tokens   # tokens/*.json → tokens/build/tokens.css
npm run build:css      # Tailwind v4 → dist/css/style.css
npm run watch:css
npm run lint:css
npm run check          # 규칙 검사 — 오류만 실패한다
npm run check:release  # 납품 검사
```

- 페이지는 루트(`index.html` 등)나 `pages/` 아래에 둔다. 다른 폴더를 쓰면 `infoux.json`의 `pages`에 글롭을 더한다. 그래야 검사가 닿는다.
- 파일을 고치면 훅(`scripts/hooks/post-edit.js`)이 그 파일을 검사한다. 오류만 돌아온다. 훅을 끄거나 실패를 숨기지(`|| true`, `2>/dev/null`) 않는다.
- 기준이 바뀌면 UX팀이 `tokens/foundation.json`을 갱신한다. 받은 뒤 `npm run build:tokens && npm run build:css`를 돌린다. MCP는 따로 갱신하지 않는다.

코딩 스타일: 들여쓰기 2칸, 작은따옴표, 세미콜론은 CSS만, 주석은 한국어.
