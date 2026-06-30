// 입력 표준화 & 매칭 유틸 — PRD §4.2(낙하 단어 매칭), §4.3(동물 추측 매칭)

// 동물 추측 비교용 표준화: 공백 제거 + 소문자화.
export function normalize(s) {
  return (s ?? '').toString().trim().toLowerCase().replace(/\s+/g, '')
}

// 낙하 단어 매칭용 표준화: 양끝 공백만 제거 + 소문자화(한글은 영향 없음).
export function normWord(s) {
  return (s ?? '').toString().trim().toLowerCase()
}

// 입력 접두사가 단어의 앞부분과 일치하는가? (강조/오타 판정용)
export function isPrefix(word, typed) {
  const w = normWord(word)
  const t = normWord(typed)
  return t.length > 0 && w.startsWith(t)
}

// 입력이 단어와 정확히 일치하는가? (완성 판정용)
export function isExact(word, typed) {
  return normWord(word) === normWord(typed)
}

// 동물 추측 정답 판정: 대표명 + 별칭 배열을 표준화 후 비교. — PRD §4.3
export function matchAnimal(guess, animal) {
  if (!animal) return false
  const g = normalize(guess)
  if (!g) return false
  const candidates = [animal.name, ...(animal.aliases ?? [])]
  return candidates.some((c) => normalize(c) === g)
}
