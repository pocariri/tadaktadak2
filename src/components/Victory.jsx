import { useState } from 'react'
import { DIFFICULTIES, LANGUAGES } from '../game/config.js'
import { formatTime } from '../lib/format.js'
import Rankings from './Rankings.jsx'

// 승리 화면 — PRD §5.3
// 완전히 드러난 동물 + 이름 + 최종 기록 + 닉네임 등록 + 다시 하기.
export default function Victory({
  result, scores, registeredScore, rank, isBest, onRegister, onPlayAgain, onMenu,
}) {
  const [nick, setNick] = useState('')
  const { animal, settings, ms, won_by, maxCombo } = result
  const Art = animal.Art
  const registered = !!registeredScore

  const submit = (e) => {
    e.preventDefault()
    const name = nick.trim() || '익명'
    onRegister(name)
  }

  return (
    <div className="victory">
      <div className="victory__hero">
        <div className="victory__art">
          <Art />
        </div>
        <div className="victory__caption">
          <span className="victory__win-by">
            {won_by === 'guess' ? '이름 정답!' : '전체 공개!'}
          </span>
          <h1 className="victory__animal">{animal.name}</h1>
          <div className="victory__time">{formatTime(ms)}</div>
          {isBest && <div className="victory__best">🏆 난이도 최고 기록 경신!</div>}
          <div className="victory__tags">
            <span className="tag">{DIFFICULTIES[settings.difficulty].label} {DIFFICULTIES[settings.difficulty].grid}×{DIFFICULTIES[settings.difficulty].grid}</span>
            <span className="tag tag--soft">{LANGUAGES[settings.lang].label}</span>
            {maxCombo > 1 && <span className="tag tag--soft">최대 {maxCombo} 콤보</span>}
          </div>
        </div>
      </div>

      {!registered ? (
        <form className="victory__register" onSubmit={submit}>
          <input
            className="victory__nick"
            type="text"
            value={nick}
            onChange={(e) => setNick(e.target.value)}
            placeholder="닉네임 (랭킹 등록)"
            maxLength={12}
            aria-label="닉네임"
            autoFocus
          />
          <button className="victory__submit" type="submit">랭킹 등록</button>
        </form>
      ) : (
        <p className="victory__registered">
          <strong>{registeredScore.nick}</strong> 님 기록 등록 완료
          {rank ? ` — ${DIFFICULTIES[settings.difficulty].label} ${rank}위!` : ' (순위권 밖)'}
        </p>
      )}

      <div className="victory__actions">
        <button className="btn btn--primary" onClick={onPlayAgain}>다시 하기</button>
        <button className="btn" onClick={onMenu}>메뉴로</button>
      </div>

      <Rankings
        scores={scores}
        defaultDifficulty={settings.difficulty}
        highlightTs={registeredScore?.ts ?? null}
      />
    </div>
  )
}
