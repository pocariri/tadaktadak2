// 랭킹 저장 — PRD §4.7
// 브라우저 영구 저장(localStorage)을 시도하고, 불가하면 세션 메모리로 폴백한다.
// 서버/DB 없음.

const KEY = 'tadaktadak.scores.v1'
const TOP_N = 10 // 보드별 상위 표시 개수

let memFallback = [] // localStorage 불가 시 세션 동안만 유지

function canUseStorage() {
  try {
    const k = '__tdtd_test__'
    window.localStorage.setItem(k, '1')
    window.localStorage.removeItem(k)
    return true
  } catch {
    return false
  }
}

export function loadScores() {
  if (!canUseStorage()) return [...memFallback]
  try {
    const raw = window.localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return [...memFallback]
  }
}

function persist(scores) {
  memFallback = scores
  if (!canUseStorage()) return
  try {
    window.localStorage.setItem(KEY, JSON.stringify(scores))
  } catch {
    /* 용량 초과 등 — 메모리 폴백 유지 */
  }
}

// 점수 1건 추가 후 전체 목록 반환.
export function addScore(score) {
  const all = loadScores()
  all.push(score)
  persist(all)
  return all
}

// 특정 난이도 보드를 시간 오름차순 정렬해 상위 N개 반환. — PRD §4.7
export function topScores(scores, difficulty, n = TOP_N) {
  return scores
    .filter((s) => s.difficulty === difficulty)
    .sort((a, b) => a.ms - b.ms)
    .slice(0, n)
}

// 새 기록이 해당 난이도 보드에서 몇 위인지(1-base). 순위권 밖이면 null.
export function rankOf(scores, score, n = TOP_N) {
  const board = scores
    .filter((s) => s.difficulty === score.difficulty)
    .sort((a, b) => a.ms - b.ms)
  const idx = board.findIndex((s) => s.ts === score.ts && s.ms === score.ms)
  if (idx === -1 || idx >= n) return null
  return idx + 1
}
