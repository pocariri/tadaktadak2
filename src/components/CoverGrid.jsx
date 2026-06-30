import { memo } from 'react'
import { coverDataUrl } from '../data/covers.js'

// 격자·공개 책임 — PRD §4.5 / §6 권장 구조
// 커버 SVG를 격자 칸 수만큼 슬라이스해 타일로 깐다. 각 타일은 background-position으로
// 자기 몫의 풍경 조각만 보여준다. revealed에 포함된 타일은 페이드+스케일+블러로 사라진다.
//
// 매 프레임 리렌더되는 낙하 루프와 분리하기 위해 memo 처리한다. props(cover/grid/revealed)는
// 타일이 실제로 벗겨질 때만 바뀌므로 낙하 애니메이션 중에는 리렌더되지 않는다.
function CoverGrid({ cover, grid, revealed }) {
  const bg = coverDataUrl(cover.svg)
  const tiles = []
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      const idx = r * grid + c
      const gone = revealed.has(idx)
      const posX = grid === 1 ? 50 : (c / (grid - 1)) * 100
      const posY = grid === 1 ? 50 : (r / (grid - 1)) * 100
      tiles.push(
        <div
          key={idx}
          className={`tile${gone ? ' tile--gone' : ''}`}
          style={{
            backgroundImage: bg,
            backgroundSize: `${grid * 100}% ${grid * 100}%`,
            backgroundPosition: `${posX}% ${posY}%`,
          }}
        />,
      )
    }
  }
  return (
    <div
      className="cover-grid"
      style={{
        gridTemplateColumns: `repeat(${grid}, 1fr)`,
        gridTemplateRows: `repeat(${grid}, 1fr)`,
      }}
      aria-hidden="true"
    >
      {tiles}
    </div>
  )
}

export default memo(CoverGrid)
