// 낙하 단어 풀. 언어별로 짧은~중간 길이 단어를 섞어 둔다.
// 동물 이름이 그대로 노출되면 추측 재미가 깨지므로 단어 풀에는 동물명을 넣지 않는다.

const EN = [
  'cat', 'dog', 'sun', 'sky', 'run', 'jump', 'code', 'type', 'fast', 'word',
  'game', 'blue', 'fire', 'wind', 'star', 'moon', 'leaf', 'rain', 'snow', 'gold',
  'wave', 'rock', 'tree', 'bird', 'fish', 'key', 'map', 'net', 'cup', 'pen',
  'cloud', 'storm', 'light', 'dream', 'spark', 'frost', 'ocean', 'shine', 'swift', 'quick',
]

const KO = [
  '사과', '바람', '하늘', '구름', '바다', '나무', '노을', '별빛', '사랑', '행복',
  '도전', '타자', '단어', '게임', '친구', '가을', '겨울', '여름', '봄날', '햇살',
  '물결', '모래', '숲속', '새벽', '달빛', '꿈결', '소리', '날개', '메아리', '오로라',
  '반짝', '폭풍', '번개', '서리', '이슬', '무지개', '바람결', '눈송이', '파도', '빛살',
]

const POOLS = {
  en: EN,
  ko: KO,
  both: [...EN, ...KO],
}

export function wordPool(lang) {
  return POOLS[lang] ?? POOLS.both
}

// 화면에 이미 떠 있는 단어와 겹치지 않게 새 단어를 하나 뽑는다.
// seed: 0..1 난수(루프에서 결정적 난수를 쓰기 위해 외부 주입).
export function pickWord(lang, taken, seed = Math.random()) {
  const pool = wordPool(lang)
  const available = pool.filter((w) => !taken.includes(w))
  const list = available.length > 0 ? available : pool
  return list[Math.floor(seed * list.length) % list.length]
}
