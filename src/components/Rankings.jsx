import { useState } from 'react'
import { DIFFICULTIES, DIFFICULTY_ORDER, LANGUAGES } from '../game/config.js'
import { topScores } from '../lib/storage.js'
import { formatTime } from '../lib/format.js'

// 랭킹 보드 — PRD §4.7 / §5.1
// 난이도별 탭으로 구분. 같은 표에서 난이도가 다른 기록을 비교하지 않는다.
export default function Rankings({ scores, defaultDifficulty = '6', highlightTs = null }) {
  const [tab, setTab] = useState(defaultDifficulty)
  const board = topScores(scores, tab)

  return (
    <section className="rankings" aria-label="랭킹">
      <h2 className="rankings__title">랭킹</h2>

      <div className="rankings__tabs" role="tablist">
        {DIFFICULTY_ORDER.map((d) => {
          const cfg = DIFFICULTIES[d]
          return (
            <button
              key={d}
              role="tab"
              aria-selected={tab === d}
              className={`rankings__tab${tab === d ? ' is-active' : ''}`}
              onClick={() => setTab(d)}
            >
              {cfg.label} <small>{cfg.grid}×{cfg.grid}</small>
            </button>
          )
        })}
      </div>

      {board.length === 0 ? (
        <p className="rankings__empty">아직 기록이 없어요. 첫 기록을 세워보세요!</p>
      ) : (
        <ol className="rankings__list">
          {board.map((s) => (
            <li
              key={s.ts}
              className={`rankings__row${s.ts === highlightTs ? ' is-me' : ''}`}
            >
              <span className="rankings__nick">{s.nick}</span>
              <span className="rankings__meta">
                <span className="tag">{s.animal}</span>
                <span className="tag tag--soft">{LANGUAGES[s.lang]?.label ?? s.lang}</span>
                <span className="tag tag--soft">
                  {s.won_by === 'guess' ? '이름' : '전체공개'}
                </span>
              </span>
              <span className="rankings__time">{formatTime(s.ms)}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
