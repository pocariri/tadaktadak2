import { formatTime } from '../lib/format.js'

// 상단 HUD — PRD §5.2: 나가기 / 타이머 / 진행도(공개 칸 / 전체)
export default function Hud({ elapsedMs, penaltyMs, revealedCount, totalTiles, combo, onExit }) {
  return (
    <div className="hud">
      <button className="hud__exit" onClick={onExit} aria-label="게임 나가기">
        ← 나가기
      </button>

      <div className="hud__timer" role="timer" aria-label="경과 시간">
        <span className="hud__time">{formatTime(elapsedMs)}</span>
        {penaltyMs > 0 && (
          <span className="hud__penalty" title="페널티 누적">
            +{(penaltyMs / 1000).toFixed(0)}s
          </span>
        )}
      </div>

      <div className="hud__right">
        {combo > 1 && <span className="hud__combo">{combo} 콤보</span>}
        <span className="hud__progress" aria-label="공개된 칸">
          {revealedCount} / {totalTiles}
        </span>
      </div>
    </div>
  )
}
