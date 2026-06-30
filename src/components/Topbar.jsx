// 우상단 고정 컨트롤 — 모든 화면 공통: 라이트/다크 토글 + 전체화면 토글
export default function Topbar({ theme, onToggleTheme, isFullscreen, onToggleFullscreen }) {
  const isDark = theme === 'dark'
  return (
    <div className="topbar">
      <button
        className="topbar__btn"
        onClick={onToggleTheme}
        aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
        title={isDark ? '라이트 모드' : '다크 모드'}
      >
        {isDark ? '☀️' : '🌙'}
      </button>
      <button
        className="topbar__btn"
        onClick={onToggleFullscreen}
        aria-label={isFullscreen ? '전체화면 종료' : '전체화면'}
        title={isFullscreen ? '전체화면 종료' : '전체화면'}
      >
        {isFullscreen ? '🗗' : '⛶'}
      </button>
    </div>
  )
}
