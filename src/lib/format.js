// 시간 표시 유틸 — PRD §4.4: `분:초.센티초` (예: 0:08.42)

export function formatTime(ms) {
  const total = Math.max(0, Math.round(ms))
  const minutes = Math.floor(total / 60000)
  const seconds = Math.floor((total % 60000) / 1000)
  const centis = Math.floor((total % 1000) / 10)
  const pad = (n, w = 2) => String(n).padStart(w, '0')
  return `${minutes}:${pad(seconds)}.${pad(centis)}`
}
