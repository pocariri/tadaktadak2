// 게임 전역 튜닝값. PRD 9장(미해결/튜닝 대상)의 수치들을 한곳에 모았다.

// 난이도별 설정 (key = 격자 한 변, 랭킹 difficulty 값과 동일)
//  - grid:          격자 한 변 칸 수 (grid×grid 타일)
//  - revealPerWord: 단어 1개 완성 시 한 번에 벗겨지는 타일 수
//                   (큰 격자가 끝없이 길어지지 않도록 보정 — PRD §9)
//  - wrongGuessCover: 동물 이름 오답 시 다시 덮이는 타일 수(되돌림 페널티)
//  - maxWords:      화면에 동시에 존재할 수 있는 낙하 단어 최대 수
//  - baseSpeed:     낙하 시작 속도(px/s)
//  - accel:         경과 1초당 추가되는 낙하 속도(px/s)
//  - spawnBase:     초기 스폰 간격(초)
//  - spawnMin:      가속이 끝까지 진행됐을 때의 최소 스폰 간격(초)
export const DIFFICULTIES = {
  '6': {
    key: '6', label: '쉬움', grid: 6, tiles: 36,
    revealPerWord: 1, wrongGuessCover: 3, maxWords: 4,
    baseSpeed: 52, accel: 2.0, spawnBase: 1.6, spawnMin: 0.75,
  },
  '10': {
    key: '10', label: '보통', grid: 10, tiles: 100,
    revealPerWord: 2, wrongGuessCover: 6, maxWords: 5,
    baseSpeed: 68, accel: 3.0, spawnBase: 1.25, spawnMin: 0.6,
  },
  '14': {
    key: '14', label: '어려움', grid: 14, tiles: 196,
    revealPerWord: 3, wrongGuessCover: 9, maxWords: 6,
    baseSpeed: 88, accel: 4.0, spawnBase: 1.05, spawnMin: 0.5,
  },
}

export const DIFFICULTY_ORDER = ['6', '10', '14']

// 언어 선택지
export const LANGUAGES = {
  en: { key: 'en', label: '영어' },
  ko: { key: 'ko', label: '한글' },
  both: { key: 'both', label: '혼합' },
}

// 놓친 단어 페널티(ms). 최종 기록에 가산된다. — PRD §4.4
// (동물 이름 오답 페널티는 '시간 가산'이 아니라 '벗긴 타일 되돌림'으로 처리한다.
//  난이도별 되돌림 칸 수는 위 DIFFICULTIES.wrongGuessCover 참고.)
export const MISS_PENALTY_MS = 1000 // 단어를 바닥까지 놓쳤을 때

// 카운트다운 시작 숫자
export const COUNTDOWN_FROM = 3

// 낙하 단어 한 줄 높이(px) 추정값 — 바닥 도달 판정에 사용
export const WORD_ROW_H = 40

// 스폰 간격을 경과 시간에 따라 좁히는 계수(초당)
export const SPAWN_TIGHTEN_PER_SEC = 0.012

export function spawnInterval(cfg, elapsedSec) {
  return Math.max(cfg.spawnMin, cfg.spawnBase - elapsedSec * SPAWN_TIGHTEN_PER_SEC)
}

export function fallSpeed(cfg, elapsedSec) {
  return cfg.baseSpeed + cfg.accel * elapsedSec
}
