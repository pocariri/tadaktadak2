import { forwardRef, memo } from 'react'

// 타이핑 바 — PRD §4.2 / §5.2 (낙하 단어 입력)
// 한글 IME 조합 처리를 위해 composition 이벤트를 부모로 전달한다.
const TypingBar = forwardRef(function TypingBar(
  { value, onChange, onCompositionStart, onCompositionEnd, isTypo, disabled },
  ref,
) {
  return (
    <div className={`typing-bar${isTypo ? ' typing-bar--typo' : ''}`}>
      <span className="typing-bar__icon" aria-hidden="true">⌨</span>
      <input
        ref={ref}
        className="typing-bar__input"
        type="text"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        onCompositionStart={onCompositionStart}
        onCompositionEnd={onCompositionEnd}
        placeholder="떨어지는 단어를 입력…"
        aria-label="낙하 단어 입력"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
      />
    </div>
  )
})

// 낙하 루프는 매 프레임 부모를 리렌더한다. value/isTypo가 바뀔 때만 갱신되도록 memo 처리해
// 한글 IME 조합 중 불필요한 리렌더(조합 끊김 위험)와 비용을 막는다.
export default memo(TypingBar)
