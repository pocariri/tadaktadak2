import { DIFFICULTIES, DIFFICULTY_ORDER, LANGUAGES } from '../game/config.js'
import { COVERS, coverDataUrl } from '../data/covers.js'
import Rankings from './Rankings.jsx'

// 메뉴 화면 — PRD §5.1
export default function Menu({ settings, onChange, onStart, scores }) {
  const set = (patch) => onChange({ ...settings, ...patch })

  return (
    <div className="menu">
      <header className="menu__header">
        <h1 className="menu__title">타닥타닥</h1>
        <p className="menu__tagline">
          떨어지는 단어를 받아쳐 풍경을 벗겨내고, 숨은 동물을 가장 빨리 맞혀라.
        </p>
      </header>

      <div className="menu__panel">
        {/* 난이도 */}
        <fieldset className="opt">
          <legend className="opt__legend">난이도</legend>
          <div className="opt__row">
            {DIFFICULTY_ORDER.map((d) => {
              const cfg = DIFFICULTIES[d]
              return (
                <button
                  key={d}
                  className={`chip${settings.difficulty === d ? ' is-on' : ''}`}
                  onClick={() => set({ difficulty: d })}
                  aria-pressed={settings.difficulty === d}
                >
                  <strong>{cfg.label}</strong>
                  <small>{cfg.grid}×{cfg.grid}</small>
                </button>
              )
            })}
          </div>
        </fieldset>

        {/* 언어 */}
        <fieldset className="opt">
          <legend className="opt__legend">언어</legend>
          <div className="opt__row">
            {Object.values(LANGUAGES).map((l) => (
              <button
                key={l.key}
                className={`chip${settings.lang === l.key ? ' is-on' : ''}`}
                onClick={() => set({ lang: l.key })}
                aria-pressed={settings.lang === l.key}
              >
                <strong>{l.label}</strong>
              </button>
            ))}
          </div>
        </fieldset>

        {/* 커버 풍경 */}
        <fieldset className="opt">
          <legend className="opt__legend">커버 풍경</legend>
          <div className="opt__row opt__row--covers">
            <button
              className={`cover-chip${settings.coverId === 'random' ? ' is-on' : ''}`}
              onClick={() => set({ coverId: 'random' })}
              aria-pressed={settings.coverId === 'random'}
            >
              <span className="cover-chip__swatch cover-chip__swatch--random">?</span>
              <small>랜덤</small>
            </button>
            {COVERS.map((c) => (
              <button
                key={c.id}
                className={`cover-chip${settings.coverId === c.id ? ' is-on' : ''}`}
                onClick={() => set({ coverId: c.id })}
                aria-pressed={settings.coverId === c.id}
              >
                <span
                  className="cover-chip__swatch"
                  style={{ backgroundImage: coverDataUrl(c.svg) }}
                />
                <small>{c.name}</small>
              </button>
            ))}
          </div>
        </fieldset>

        <button className="menu__start" onClick={onStart}>
          시작하기 ▶
        </button>
      </div>

      <Rankings scores={scores} defaultDifficulty={settings.difficulty} />
    </div>
  )
}
