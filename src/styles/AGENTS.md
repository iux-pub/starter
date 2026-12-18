# CSS Scope

1. 기존 ITCSS 레이어와 컴포넌트를 먼저 재사용한다.
2. 5-objects와 6-components에서 BEM을 사용하고 element를 평탄화한다.
   - 모든 규칙은 `@layer` 안에 둔다: 3·4 `base`, 5-objects `components.objects`(`container.css`만 `utilities`), 6-components `components`, 7 `utilities`. 레이어 밖 규칙은 선택자 우선순위와 무관하게 모두 이긴다.
   - 프로젝트 변형은 objects를 고치는 것까지 `@layer components`에 둔다.
3. 레이아웃·정렬·표시는 Tailwind v4 `@apply`를 우선한다.
   - 반응형은 모바일 퍼스트다. variant는 `tablet:`(768)·`laptop:`(1024)·`pc:`(1280)만 쓴다. 글자 크기는 768에서, 메인 메뉴↔전체메뉴·LNB 2단·레이아웃 간격은 1024에서 바뀐다.
   - 단순 속성 변경은 `@apply tablet:*`로 쓴다. 하위 요소 여럿을 함께 바꿀 때만 해당 선택자 안에 `@media (min-width: 1280px)`를 중첩한다. 파일 끝에 브레이크포인트 블록을 몰아두지 않는다.
   - 루트 글자 크기가 62.5%다. 간격·크기·글자는 rem 임의값(`p-[2.4rem]`)으로 쓰고 Tailwind 기본 스케일(`p-4`·`text-sm`)은 쓰지 않는다.
4. 색상은 `var(--color-*)`, 기본 폰트는 `var(--font-sans)`를 사용한다.
5. SCSS, raw 색상, 비-BEM 상태 클래스, 시각적 modifier, 핵심 CSS의 `:has()`를 사용하지 않는다.
6. 상태 스타일은 대응하는 ARIA 상태와 함께 설계한다.
7. 새 컴포넌트는 `references/workflows/create-component.md` 절차를 따른다(MCP `get_workflow("create-component")`). CSS는 `6-components/{name}.css`에 두고 `6-components/index.css`에 `@import`를 더한다.
