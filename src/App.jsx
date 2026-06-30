import { useEffect, useMemo, useState } from 'react'
import Menu from './components/Menu.jsx'
import Game from './components/Game.jsx'
import Victory from './components/Victory.jsx'
import Topbar from './components/Topbar.jsx'
import { resolveCover } from './data/covers.js'
import { randomAnimal } from './data/animals.jsx'
import { loadScores, addScore, rankOf, topScores } from './lib/storage.js'

const DEFAULT_SETTINGS = { difficulty: '6', lang: 'both', coverId: 'random' }
const THEME_KEY = 'tadaktadak.theme'

// 저장된 테마 → 없으면 시스템 설정 존중. (localStorage 접근 실패는 다크로 폴백)
function initialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch { /* 무시 */ }
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export default function App() {
  const [screen, setScreen] = useState('menu') // 'menu' | 'game' | 'victory'
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [run, setRun] = useState(null)        // { animal, cover, seq }
  const [result, setResult] = useState(null)  // Game onWin payload
  const [scores, setScores] = useState(() => loadScores())
  const [registered, setRegistered] = useState(null) // { score, rank, isBest }
  const [theme, setTheme] = useState(initialTheme)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // 테마를 <html data-theme="…">에 반영 + 저장
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { window.localStorage.setItem(THEME_KEY, theme) } catch { /* 무시 */ }
  }, [theme])

  // 전체화면 상태 동기화(ESC/시스템 토글 포함)
  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen?.()
    else document.documentElement.requestFullscreen?.()
  }

  // 새 판 시작: 커버 확정(랜덤이면 추첨) + 동물 무작위 선택. — §4.5 / §4.6
  const startRun = (seq) => {
    setRun({
      animal: randomAnimal(),
      cover: resolveCover(settings.coverId),
      seq,
    })
    setResult(null)
    setRegistered(null)
    setScreen('game')
  }

  const handleStart = () => startRun(1)
  const handlePlayAgain = () => startRun((run?.seq ?? 0) + 1)
  const handleMenu = () => setScreen('menu')

  const handleWin = (payload) => {
    setResult(payload)
    setScreen('victory')
  }

  // 닉네임 등록 → 랭킹 반영. — §4.7 / §5.3
  const handleRegister = (nick) => {
    if (registered) return
    const prevBest = topScores(scores, result.settings.difficulty, 1)[0]
    const isBest = !prevBest || result.ms < prevBest.ms
    const score = {
      nick,
      ms: result.ms,
      difficulty: result.settings.difficulty,
      lang: result.settings.lang,
      animal: result.animal.name,
      won_by: result.won_by,
      ts: Date.now(),
    }
    const all = addScore(score)
    setScores(all)
    setRegistered({ score, rank: rankOf(all, score), isBest })
  }

  const content = useMemo(() => {
    if (screen === 'game' && run) {
      return (
        <Game
          key={run.seq}
          settings={settings}
          animal={run.animal}
          cover={run.cover}
          onWin={handleWin}
          onExit={handleMenu}
        />
      )
    }
    if (screen === 'victory' && result) {
      return (
        <Victory
          result={result}
          scores={scores}
          registeredScore={registered?.score ?? null}
          rank={registered?.rank ?? null}
          isBest={registered?.isBest ?? false}
          onRegister={handleRegister}
          onPlayAgain={handlePlayAgain}
          onMenu={handleMenu}
        />
      )
    }
    return (
      <Menu
        settings={settings}
        onChange={setSettings}
        onStart={handleStart}
        scores={scores}
      />
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, run, result, settings, scores, registered])

  return (
    <>
      <Topbar
        theme={theme}
        onToggleTheme={toggleTheme}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />
      <div className="app">{content}</div>
    </>
  )
}
