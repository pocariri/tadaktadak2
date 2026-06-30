import { isPrefix } from '../lib/normalize.js'

// 낙하 단어 렌더 — PRD §4.2
// 입력 접두사가 맞는 단어는 맞은 부분을 강조한다. 위치는 x(가로 %), y(세로 px)로 받는다.
// 매 프레임 위치가 갱신되므로 이 컴포넌트는 memo하지 않는다(부모가 프레임마다 리렌더).

function Word({ w, typed }) {
  const t = typed.trim()
  const matchedLen = isPrefix(w.text, t) ? t.length : 0
  const head = w.text.slice(0, matchedLen)
  const tail = w.text.slice(matchedLen)
  const active = matchedLen > 0
  return (
    <div
      className={`word${active ? ' word--active' : ''}`}
      style={{ left: `${w.x}%`, top: `${w.y}px` }}
    >
      {head && <span className="word__hit">{head}</span>}
      <span className="word__rest">{tail}</span>
    </div>
  )
}

export default function FallingWords({ words, typed }) {
  return (
    <div className="falling-layer" aria-hidden="true">
      {words.map((w) => (
        <Word key={w.id} w={w} typed={typed} />
      ))}
    </div>
  )
}
