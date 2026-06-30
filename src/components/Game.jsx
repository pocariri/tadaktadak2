import { useCallback, useEffect, useRef, useState } from 'react'
import {
  DIFFICULTIES, COUNTDOWN_FROM, WORD_ROW_H, MISS_PENALTY_MS,
  spawnInterval, fallSpeed,
} from '../game/config.js'
import { pickWord } from '../game/words.js'
import { normWord, isPrefix, isExact, matchAnimal } from '../lib/normalize.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import CoverGrid from './CoverGrid.jsx'
import FallingWords from './FallingWords.jsx'
import TypingBar from './TypingBar.jsx'
import GuessField from './GuessField.jsx'
import Hud from './Hud.jsx'

// 게임 화면 오케스트레이터 — PRD §3, §5.2, §6
// 권장 구조(§6)를 따라 책임을 분리한다:
//  - 입력 매칭   → handleTyped / handleGuess
//  - 낙하·스폰   → requestAnimationFrame 루프
//  - 격자·공개   → CoverGrid + revealed 상태
//
// 낙하 시뮬레이션의 '진짜 상태'는 simRef에 둔다(매 프레임 변하는 좌표를 React 상태로 두면
// 입력 이벤트와의 stale-closure/batching 문제가 생김). 렌더는 tick 카운터로만 강제한다.
export default function Game({ settings, animal, cover, onWin, onExit }) {
  const cfg = DIFFICULTIES[settings.difficulty]
  const reduced = useReducedMotion()

  const fieldRef = useRef(null)
  const typingRef = useRef(null)
  const rafRef = useRef(0)
  const composingRef = useRef(false)
  const finishedRef = useRef(false)

  // 낙하 시뮬레이션 상태(가변). 렌더에서 simRef.current를 직접 읽는다.
  const simRef = useRef(null)
  if (simRef.current === null) {
    simRef.current = {
      words: [], nextId: 1, spawnTimer: 0.6, lastFrame: null,
      elapsedMs: 0, penaltyMs: 0, combo: 0, maxCombo: 0,
    }
  }

  const [phase, setPhase] = useState('countdown') // 'countdown' | 'playing'
  const [count, setCount] = useState(COUNTDOWN_FROM)
  const [, setTick] = useState(0)
  const forceRender = useCallback(() => setTick((t) => (t + 1) % 1e9), [])

  const [typed, setTyped] = useState('')
  const [guess, setGuess] = useState('')
  const [wrongFlash, setWrongFlash] = useState(false)
  const [revealed, setRevealed] = useState(() => new Set())

  // ── 카운트다운 → 플레이 시작 ─────────────────────────────
  useEffect(() => {
    if (phase !== 'countdown') return
    if (count <= 0) {
      simRef.current.lastFrame = null // 측정은 카운트다운 종료 시점부터 (§4.4)
      setPhase('playing')
      return
    }
    const id = setTimeout(() => setCount((c) => c - 1), 800)
    return () => clearTimeout(id)
  }, [phase, count])

  // ── 낙하·스폰 루프 (requestAnimationFrame) ────────────────
  useEffect(() => {
    if (phase !== 'playing') return
    const loop = (now) => {
      const s = simRef.current
      if (s.lastFrame == null) s.lastFrame = now
      let dt = (now - s.lastFrame) / 1000
      s.lastFrame = now
      if (dt > 0.05) dt = 0.05 // 탭 비활성 등으로 인한 큰 점프 클램프
      s.elapsedMs += dt * 1000
      const elapsedSec = s.elapsedMs / 1000

      // 스폰
      s.spawnTimer -= dt
      if (s.spawnTimer <= 0 && s.words.length < cfg.maxWords) {
        const taken = s.words.map((w) => w.text)
        s.words.push({
          id: s.nextId++,
          text: pickWord(settings.lang, taken),
          x: 8 + Math.random() * 84, // 가로 위치 8%~92%
          y: -WORD_ROW_H,
          speed: fallSpeed(cfg, elapsedSec),
        })
        s.spawnTimer = spawnInterval(cfg, elapsedSec)
      }

      // 낙하 + 놓침 판정
      const height = fieldRef.current?.clientHeight ?? 600
      const limit = height - WORD_ROW_H
      const survivors = []
      let missed = 0
      for (const w of s.words) {
        w.y += w.speed * dt
        if (w.y >= limit) missed++
        else survivors.push(w)
      }
      if (missed > 0) {
        s.words = survivors
        s.penaltyMs += missed * MISS_PENALTY_MS // 놓침 페널티 (§4.4)
        s.combo = 0 // 콤보 끊김 (§4.2)
      }

      forceRender()
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [phase, cfg, settings.lang, forceRender])

  // 플레이 시작 시 타이핑 바에 포커스
  useEffect(() => {
    if (phase === 'playing') typingRef.current?.focus()
  }, [phase])

  // ── 격자 공개 ────────────────────────────────────────────
  const revealTiles = useCallback((countToReveal) => {
    setRevealed((prev) => {
      const total = cfg.tiles
      if (prev.size >= total) return prev
      const pool = []
      for (let i = 0; i < total; i++) if (!prev.has(i)) pool.push(i)
      const next = new Set(prev)
      for (let k = 0; k < countToReveal && pool.length > 0; k++) {
        const j = Math.floor(Math.random() * pool.length)
        next.add(pool[j])
        pool.splice(j, 1)
      }
      return next
    })
  }, [cfg.tiles])

  // 벗긴 타일 일부를 다시 덮는다(오답 추측 페널티). — 되돌림은 CSS 트랜지션으로 자연스럽게.
  const coverTiles = useCallback((count) => {
    setRevealed((prev) => {
      if (prev.size === 0) return prev
      const arr = [...prev]
      const next = new Set(prev)
      for (let k = 0; k < count && arr.length > 0; k++) {
        const j = Math.floor(Math.random() * arr.length)
        next.delete(arr[j])
        arr.splice(j, 1)
      }
      return next
    })
  }, [])

  // ── 종료 처리 ────────────────────────────────────────────
  const finish = useCallback((wonBy) => {
    if (finishedRef.current) return
    finishedRef.current = true
    cancelAnimationFrame(rafRef.current)
    const s = simRef.current
    onWin({
      animal,
      cover,
      settings,
      elapsedMs: s.elapsedMs,
      penaltyMs: s.penaltyMs,
      ms: Math.round(s.elapsedMs + s.penaltyMs),
      won_by: wonBy,
      maxCombo: s.maxCombo,
    })
  }, [animal, cover, settings, onWin])

  // 전체 공개(보조 승리 경로) — §3, §4.1
  useEffect(() => {
    if (phase === 'playing' && revealed.size >= cfg.tiles) finish('clear')
  }, [revealed, phase, cfg.tiles, finish])

  // ── 입력 매칭: 낙하 단어 (§4.2) ──────────────────────────
  const handleTyped = useCallback((value) => {
    setTyped(value)
    if (finishedRef.current) return
    const s = simRef.current
    if (!normWord(value)) return
    const exact = s.words.find((w) => isExact(w.text, value))
    if (exact) {
      s.words = s.words.filter((w) => w.id !== exact.id)
      s.combo += 1
      s.maxCombo = Math.max(s.maxCombo, s.combo)
      revealTiles(cfg.revealPerWord) // 단어 1개 = 타일 revealPerWord칸 공개
      setTyped('')
      forceRender()
    }
  }, [cfg.revealPerWord, revealTiles, forceRender])

  const handleCompositionEnd = useCallback((e) => {
    composingRef.current = false
    handleTyped(e.target.value) // 조합 완료 값으로 한 번 더 매칭 확인
  }, [handleTyped])

  // ── 입력 매칭: 동물 추측 (§4.3) ──────────────────────────
  const handleGuess = useCallback(() => {
    if (finishedRef.current) return
    if (matchAnimal(guess, animal)) {
      finish('guess') // 정답 → 즉시 승리
    } else {
      coverTiles(cfg.wrongGuessCover) // 오답 페널티: 벗긴 타일 일부 다시 가려짐
      setGuess('')
      setWrongFlash(true)
      setTimeout(() => setWrongFlash(false), 450)
      forceRender()
    }
  }, [guess, animal, finish, coverTiles, cfg.wrongGuessCover, forceRender])

  // 오타 상태: 입력이 어떤 단어와도 접두사 일치하지 않을 때(조합 중 제외) — §4.2
  const s = simRef.current
  const tt = normWord(typed)
  const isTypo = !!tt && !composingRef.current && !s.words.some((w) => isPrefix(w.text, tt))
  const AnimalArt = animal.Art

  return (
    <div className={`game${reduced ? ' game--reduced' : ''}`}>
      <Hud
        elapsedMs={s.elapsedMs}
        penaltyMs={s.penaltyMs}
        revealedCount={revealed.size}
        totalTiles={cfg.tiles}
        combo={s.combo}
        onExit={onExit}
      />

      <div className="field" ref={fieldRef}>
        {/* z-순서(아래→위): 정답 이미지 → 커버 격자 → 낙하 단어 → 카운트다운 — §2 */}
        <div className="field__answer" aria-hidden="true">
          <AnimalArt />
        </div>

        <CoverGrid cover={cover} grid={cfg.grid} revealed={revealed} />

        {phase === 'playing' && <FallingWords words={s.words} typed={typed} />}

        {phase === 'countdown' && (
          <div className="countdown" role="status">
            <span className="countdown__num" key={count}>
              {count > 0 ? count : '시작!'}
            </span>
          </div>
        )}
      </div>

      <div className="controls">
        <TypingBar
          ref={typingRef}
          value={typed}
          onChange={handleTyped}
          onCompositionStart={() => { composingRef.current = true }}
          onCompositionEnd={handleCompositionEnd}
          isTypo={isTypo}
          disabled={phase !== 'playing'}
        />
        <GuessField
          value={guess}
          onChange={setGuess}
          onSubmit={handleGuess}
          wrongFlash={wrongFlash}
          coverPenalty={cfg.wrongGuessCover}
          disabled={phase !== 'playing'}
        />
      </div>
    </div>
  )
}
