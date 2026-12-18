// 규칙 등급 — 바닥(floor)과 취향(taste)
//   바닥: 접근성(WCAG·KWCAG)·법령·KRDS 필수·빌드를 깨는 것. 오류로 막는다.
//   취향: 섹션 구성·장식·모양·카피 톤처럼 사람이 판단할 것. 경고로 알리기만 하고 작업·커밋·납품을 막지 않는다.
// 판정 함수(lib/*)가 'error'로 내더라도 취향 규칙이면 검사기의 출력 단계에서 경고로 낮춘다.
// 2026-12 — 디자인을 규칙으로 가르치려다 결과가 굳은 뒤(references/design-intelligence.md §0) 정한 구분이다.
// 목록은 rules.json의 tier: 'taste'와 같아야 한다(__tests__/rule-tier.test.js).

const TASTE_RULES = new Set(['R-25', 'R-34', 'R-35', 'R-36', 'R-42', 'R-43', 'R-44', 'R-49', 'R-51'])

// 메시지 머리의 「[R-25] …」 또는 검사기가 따로 넘긴 규칙 id. 「[R-23·R-43]」처럼 묶인 머리는 읽지 않는다
function ruleOf(message, rule) {
  if (typeof rule === 'string' && /^R-\d+$/.test(rule)) return rule
  const m = String(message || '').match(/^\[(R-\d+)\]/)
  return m ? m[1] : null
}

function isTaste(message, rule) {
  const id = ruleOf(message, rule)
  return id !== null && TASTE_RULES.has(id)
}

module.exports = { TASTE_RULES, ruleOf, isTaste }
