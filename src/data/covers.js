// 커버 풍경 — PRD §4.5
// 정답(동물)을 덮는 "벗겨지는 레이어". 모두 외부 의존성 없는 인라인 SVG.
// 격자 타일의 background-image 슬라이스로 쓰기 위해 SVG 문자열 → data URL 로 제공한다.
// 모든 커버는 480×600 viewBox(필드와 동일 비율)를 사용한다.

const W = 480
const H = 600

// 노을: 따뜻한 그라데이션 하늘 + 해 + 실루엣 언덕
const sunset = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="s-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3b1d6e"/>
      <stop offset="0.4" stop-color="#b5377d"/>
      <stop offset="0.7" stop-color="#ff7e5f"/>
      <stop offset="1" stop-color="#ffd194"/>
    </linearGradient>
    <radialGradient id="s-sun" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#fff3c4"/>
      <stop offset="1" stop-color="#ffb347"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#s-sky)"/>
  <circle cx="240" cy="360" r="92" fill="url(#s-sun)"/>
  <g fill="#ffffff" opacity="0.55">
    <rect x="120" y="350" width="240" height="6" rx="3"/>
    <rect x="150" y="372" width="180" height="6" rx="3"/>
    <rect x="170" y="394" width="140" height="6" rx="3"/>
  </g>
  <path d="M0 470 Q120 430 240 462 T480 452 V600 H0 Z" fill="#5b1d57"/>
  <path d="M0 520 Q140 484 280 512 T480 506 V600 H0 Z" fill="#3a0f3c"/>
</svg>`

// 오로라: 어두운 밤하늘 + 흐르는 초록/청록 띠 + 별
const aurora = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="a-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#021018"/>
      <stop offset="1" stop-color="#0a2233"/>
    </linearGradient>
    <linearGradient id="a-band" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5dffb1" stop-opacity="0"/>
      <stop offset="0.5" stop-color="#5dffb1" stop-opacity="0.85"/>
      <stop offset="1" stop-color="#3aa0ff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="a-band2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b06bff" stop-opacity="0"/>
      <stop offset="0.5" stop-color="#7df9ff" stop-opacity="0.7"/>
      <stop offset="1" stop-color="#7df9ff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#a-sky)"/>
  <g fill="#ffffff">
    <circle cx="60" cy="70" r="2"/><circle cx="140" cy="40" r="1.5"/>
    <circle cx="240" cy="80" r="2.2"/><circle cx="330" cy="50" r="1.5"/>
    <circle cx="420" cy="90" r="2"/><circle cx="400" cy="160" r="1.5"/>
    <circle cx="90" cy="150" r="1.5"/><circle cx="190" cy="130" r="1.8"/>
  </g>
  <path d="M-20 120 C120 60 200 220 300 150 S460 120 520 200 L520 360 C420 300 260 360 160 320 S20 300 -20 340 Z" fill="url(#a-band)"/>
  <path d="M-20 240 C140 180 220 320 320 260 S480 240 520 300 L520 420 C400 380 260 440 150 400 S20 420 -20 440 Z" fill="url(#a-band2)"/>
  <path d="M0 520 Q240 500 480 524 V600 H0 Z" fill="#04161f"/>
</svg>`

// 네온 시티: 어두운 보라 + 네온 빌딩 실루엣 + 핑크/시안 글로우
const neon = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="n-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#13002b"/>
      <stop offset="0.6" stop-color="#2a0a4a"/>
      <stop offset="1" stop-color="#070016"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#n-sky)"/>
  <circle cx="350" cy="140" r="70" fill="#ff5edb" opacity="0.18"/>
  <circle cx="350" cy="140" r="46" fill="#ff36c7" opacity="0.5"/>
  <g>
    <rect x="40" y="300" width="60" height="300" fill="#1b0840" stroke="#22d3ee" stroke-width="2"/>
    <rect x="120" y="240" width="70" height="360" fill="#220a4a" stroke="#f472b6" stroke-width="2"/>
    <rect x="210" y="330" width="55" height="270" fill="#1b0840" stroke="#a855f7" stroke-width="2"/>
    <rect x="285" y="210" width="80" height="390" fill="#220a4a" stroke="#22d3ee" stroke-width="2"/>
    <rect x="385" y="320" width="60" height="280" fill="#1b0840" stroke="#f472b6" stroke-width="2"/>
  </g>
  <g fill="#fde68a" opacity="0.9">
    <rect x="135" y="262" width="10" height="14"/><rect x="160" y="262" width="10" height="14"/>
    <rect x="135" y="300" width="10" height="14"/><rect x="160" y="300" width="10" height="14"/>
    <rect x="300" y="232" width="12" height="16"/><rect x="330" y="232" width="12" height="16"/>
    <rect x="300" y="280" width="12" height="16"/><rect x="330" y="280" width="12" height="16"/>
  </g>
  <rect x="0" y="560" width="${W}" height="40" fill="#0b0020"/>
</svg>`

// 심해: 깊은 파랑 그라데이션 + 빛줄기 + 거품
const deepsea = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="d-water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a4f73"/>
      <stop offset="0.5" stop-color="#063a5e"/>
      <stop offset="1" stop-color="#021526"/>
    </linearGradient>
    <linearGradient id="d-ray" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#bdf0ff" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#bdf0ff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#d-water)"/>
  <g fill="url(#d-ray)">
    <polygon points="120,0 170,0 90,520 50,520"/>
    <polygon points="240,0 300,0 250,540 200,540"/>
    <polygon points="360,0 400,0 380,500 330,500"/>
  </g>
  <g fill="#bdf0ff" opacity="0.5">
    <circle cx="100" cy="430" r="6"/><circle cx="130" cy="380" r="4"/>
    <circle cx="115" cy="330" r="3"/><circle cx="320" cy="450" r="7"/>
    <circle cx="345" cy="400" r="4"/><circle cx="330" cy="350" r="3"/>
    <circle cx="220" cy="300" r="5"/><circle cx="240" cy="250" r="3"/>
  </g>
  <path d="M0 540 Q120 500 240 536 T480 524 V600 H0 Z" fill="#021526"/>
</svg>`

export const COVERS = [
  { id: 'sunset', name: '노을', svg: sunset },
  { id: 'aurora', name: '오로라', svg: aurora },
  { id: 'neon', name: '네온 시티', svg: neon },
  { id: 'deepsea', name: '심해', svg: deepsea },
]

const byId = Object.fromEntries(COVERS.map((c) => [c.id, c]))

// SVG 문자열 → data URL (격자 타일 background-image용)
export function coverDataUrl(svg) {
  return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}")`
}

export function getCover(id) {
  return byId[id] ?? COVERS[0]
}

// 'random' 또는 알 수 없는 id면 seed로 무작위 선택. — PRD §4.5
export function resolveCover(id, seed = Math.random()) {
  if (id && byId[id]) return byId[id]
  return COVERS[Math.floor(seed * COVERS.length) % COVERS.length]
}
