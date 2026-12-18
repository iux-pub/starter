# INFOUX Task Contract

UI/CSS/HTML 작업을 시작할 때 아래 세 가지를 정한다. 단순 수정은 응답에 한 줄로 밝히고, 페이지·기능 단위 작업은 이 형식의 파일을 프로젝트에 남긴다. `infoux.json`에 `profile`과 `pageTypes`가 이미 있으면 그것이 선언이다 — 다시 적지 않는다.

```yaml
profile: general-site
primaryTask: 사용자가 수행할 핵심 과업
pageType: sub-content
```

해당할 때만 더 적는다.

```yaml
interactive:        # 모달·탭·아코디언 같은 위젯이 있을 때
  - 위젯 이름
contentSources:     # 문구를 쓸 때 — 과업 문서 경로·용어집·기존 사이트 URL
  - 출처
publicIdentity: required   # 공식 정부서비스로 확인됐을 때만
exceptions: []      # 오류 규칙을 피할 수 없을 때 — 규칙, 이유, 소유자, 만료일
expression: restrained     # 프로필 기본 표현 등급을 바꿀 때
```

## 적는 법

1. `profile`은 `references/project-profiles.md`의 다섯 유형 중 하나다. 판단이 서지 않으면 사용자에게 묻는다.
2. `pageType`은 main, sub-content, board-list, board-detail, form, search-result, error 중 하나다. 같은 값을 `infoux.json`의 `pageTypes`에 파일 글롭으로 선언하면 검사기가 그 유형의 규칙을 켠다 — `{ "index.html": "main", "pages/notice/*.html": { "type": "board-list", "depth": 3 } }`. `depth`는 홈을 1로 센 메뉴 단계다.
3. `pageType: main`이거나 랜딩이면 `docs/design-plan.md`(서식 `contracts/design-plan.md`)를 함께 쓴다. 사람 판정 「승인」이 없으면 `npm run check:release`가 실패한다.
4. 공식 배너·정부 상징·운영기관 식별자는 `publicIdentity: required`로 확인된 때만 만든다. 적지 않았으면 만들지 않는다(R-46).

나머지 판단(재사용할 컴포넌트, 위젯의 ARIA, 문구의 출처, 표현 수위)은 작업하면서 정한다. 정하지 못한 것이 있으면 가정을 한 줄로 밝히고 진행한다. 검사기가 오류로 잡는 것(R-16 필수 ARIA, R-23 지어낸 콘텐츠, R-46 공공 식별자)은 편집 직후 훅이 알려 준다.

`reuse`·`tokens`·`pagePattern`·`designDials`·`recipe`는 예전 계약과의 호환을 위해 스키마에 남아 있다. 새로 적지 않아도 된다.
