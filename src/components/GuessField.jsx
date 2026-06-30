import { memo } from 'react'

// 이름 입력칸 — PRD §4.3 / §5.2 (동물 이름 추측)
// 정답 시 즉시 승리, 오답 시 벗긴 타일이 다시 가려짐. 무작정 찍는 것을 막는 위험/보상 선택지.
function GuessField({ value, onChange, onSubmit, wrongFlash, coverPenalty, disabled }) {
  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit()
  }
  return (
    <form
      className={`guess${wrongFlash ? ' guess--wrong' : ''}`}
      onSubmit={handleSubmit}
    >
      <span className="guess__icon" aria-hidden="true">❓</span>
      <input
        className="guess__input"
        type="text"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder="숨은 동물의 이름은?"
        aria-label="동물 이름 추측"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
      />
      <button className="guess__btn" type="submit" disabled={disabled}>
        맞히기
      </button>
      <span className="guess__hint" title="오답 시 벗긴 타일이 다시 가려집니다">
        오답 −{coverPenalty}칸
      </span>
    </form>
  )
}

// 낙하 루프의 프레임 리렌더와 분리(memo).
export default memo(GuessField)
