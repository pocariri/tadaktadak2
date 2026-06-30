// 정답 동물 — PRD §4.6
// 커버 뒤에 숨은 정답 이미지. 외부 의존성 없는 인라인 SVG 일러스트 8종.
// 매 판 무작위 1종 선택. 사전 노출 금지(맞히는 재미의 핵심).
//
// 데이터 인터페이스(PRD): { id, name, aliases[], Art(컴포넌트) }
// name = 대표 정답명, aliases = 허용 별칭(영/한 동의어).

const VB = '0 0 480 600'

function Bg({ id, from, to }) {
  return (
    <>
      <defs>
        <radialGradient id={id} cx="0.5" cy="0.42" r="0.62">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </radialGradient>
      </defs>
      <rect width="480" height="600" fill={`url(#${id})`} />
    </>
  )
}

function Fox() {
  return (
    <svg viewBox={VB} xmlns="http://www.w3.org/2000/svg">
      <Bg id="bg-fox" from="#ffe7d1" to="#f6b98a" />
      {/* 귀 */}
      <polygon points="120,210 150,90 210,180" fill="#e8612d" />
      <polygon points="360,210 330,90 270,180" fill="#e8612d" />
      <polygon points="138,180 152,120 186,176" fill="#3a2118" />
      <polygon points="342,180 328,120 294,176" fill="#3a2118" />
      {/* 얼굴 */}
      <path d="M240 170 C330 170 360 250 350 320 C342 392 300 440 240 440 C180 440 138 392 130 320 C120 250 150 170 240 170 Z" fill="#f4793b" />
      {/* 흰 볼/주둥이 */}
      <path d="M240 300 C300 300 322 330 318 360 C312 404 280 430 240 430 C200 430 168 404 162 360 C158 330 180 300 240 300 Z" fill="#fff7f0" />
      <path d="M205 250 C235 250 250 270 248 296 C246 318 224 330 205 330 C188 330 178 312 178 290 C178 268 184 250 205 250 Z" fill="#fff7f0" />
      <path d="M275 250 C245 250 230 270 232 296 C234 318 256 330 275 330 C292 330 302 312 302 290 C302 268 296 250 275 250 Z" fill="#fff7f0" />
      {/* 눈 */}
      <ellipse cx="200" cy="288" rx="13" ry="16" fill="#2a1a12" />
      <ellipse cx="280" cy="288" rx="13" ry="16" fill="#2a1a12" />
      <circle cx="204" cy="283" r="4" fill="#fff" />
      <circle cx="284" cy="283" r="4" fill="#fff" />
      {/* 코 */}
      <path d="M226 350 L254 350 L240 372 Z" fill="#2a1a12" />
      <path d="M240 372 L240 396" stroke="#2a1a12" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

function Cat() {
  return (
    <svg viewBox={VB} xmlns="http://www.w3.org/2000/svg">
      <Bg id="bg-cat" from="#e8f0ff" to="#a9b6d8" />
      {/* 귀 */}
      <polygon points="135,205 160,95 235,180" fill="#9a8d7e" />
      <polygon points="345,205 320,95 245,180" fill="#9a8d7e" />
      <polygon points="158,185 170,128 212,180" fill="#f0b9c6" />
      <polygon points="322,185 310,128 268,180" fill="#f0b9c6" />
      {/* 얼굴 */}
      <ellipse cx="240" cy="300" rx="135" ry="125" fill="#a99c8d" />
      {/* 이마 줄무늬 */}
      <g stroke="#7c7165" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M240 185 L240 230" />
        <path d="M210 190 L218 232" />
        <path d="M270 190 L262 232" />
      </g>
      {/* 주둥이 */}
      <ellipse cx="240" cy="350" rx="62" ry="48" fill="#efe7da" />
      {/* 눈 */}
      <ellipse cx="196" cy="300" rx="20" ry="26" fill="#fcfdf5" />
      <ellipse cx="284" cy="300" rx="20" ry="26" fill="#fcfdf5" />
      <ellipse cx="196" cy="302" rx="9" ry="20" fill="#3aa657" />
      <ellipse cx="284" cy="302" rx="9" ry="20" fill="#3aa657" />
      <ellipse cx="196" cy="302" rx="3.5" ry="16" fill="#16110a" />
      <ellipse cx="284" cy="302" rx="3.5" ry="16" fill="#16110a" />
      {/* 코 + 입 */}
      <path d="M228 336 L252 336 L240 350 Z" fill="#d98a9b" />
      <path d="M240 350 Q224 366 210 358 M240 350 Q256 366 270 358" stroke="#7c7165" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* 수염 */}
      <g stroke="#efe7da" strokeWidth="3" strokeLinecap="round">
        <path d="M180 344 L96 330" /><path d="M180 356 L98 360" /><path d="M180 368 L104 388" />
        <path d="M300 344 L384 330" /><path d="M300 356 L382 360" /><path d="M300 368 L376 388" />
      </g>
    </svg>
  )
}

function Dog() {
  return (
    <svg viewBox={VB} xmlns="http://www.w3.org/2000/svg">
      <Bg id="bg-dog" from="#fff1d6" to="#d8b483" />
      {/* 늘어진 귀 */}
      <ellipse cx="128" cy="290" rx="46" ry="110" fill="#7a4a26" transform="rotate(-12 128 290)" />
      <ellipse cx="352" cy="290" rx="46" ry="110" fill="#7a4a26" transform="rotate(12 352 290)" />
      {/* 얼굴 */}
      <ellipse cx="240" cy="290" rx="128" ry="130" fill="#a9703f" />
      {/* 주둥이 */}
      <ellipse cx="240" cy="360" rx="80" ry="68" fill="#e7c79a" />
      {/* 눈 */}
      <ellipse cx="198" cy="278" rx="16" ry="18" fill="#2a1a10" />
      <ellipse cx="282" cy="278" rx="16" ry="18" fill="#2a1a10" />
      <circle cx="203" cy="272" r="4.5" fill="#fff" />
      <circle cx="287" cy="272" r="4.5" fill="#fff" />
      {/* 코 */}
      <ellipse cx="240" cy="338" rx="26" ry="20" fill="#241813" />
      <ellipse cx="232" cy="332" rx="6" ry="4" fill="#5a4a40" />
      {/* 입 + 혀 */}
      <path d="M240 358 L240 384 M240 384 Q210 404 196 386 M240 384 Q270 404 284 386" stroke="#3a2418" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M228 384 Q228 420 240 420 Q252 420 252 384 Z" fill="#e98a8a" />
    </svg>
  )
}

function Rabbit() {
  return (
    <svg viewBox={VB} xmlns="http://www.w3.org/2000/svg">
      <Bg id="bg-rab" from="#f3f7ff" to="#c6cfe0" />
      {/* 긴 귀 */}
      <ellipse cx="200" cy="150" rx="34" ry="120" fill="#eef0f4" transform="rotate(-8 200 150)" />
      <ellipse cx="282" cy="150" rx="34" ry="120" fill="#eef0f4" transform="rotate(8 282 150)" />
      <ellipse cx="200" cy="158" rx="16" ry="92" fill="#f3b8c6" transform="rotate(-8 200 158)" />
      <ellipse cx="282" cy="158" rx="16" ry="92" fill="#f3b8c6" transform="rotate(8 282 158)" />
      {/* 얼굴 */}
      <ellipse cx="240" cy="350" rx="128" ry="118" fill="#f4f5f8" />
      {/* 눈 */}
      <ellipse cx="196" cy="338" rx="14" ry="18" fill="#2a2230" />
      <ellipse cx="284" cy="338" rx="14" ry="18" fill="#2a2230" />
      <circle cx="200" cy="332" r="4" fill="#fff" />
      <circle cx="288" cy="332" r="4" fill="#fff" />
      {/* 코 */}
      <path d="M228 380 L252 380 L240 394 Z" fill="#e58aa0" />
      {/* 입 */}
      <path d="M240 394 L240 408 M240 408 Q224 420 214 410 M240 408 Q256 420 266 410" stroke="#b9849a" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* 앞니 */}
      <rect x="231" y="408" width="8" height="18" rx="3" fill="#fff" stroke="#d8d8e0" strokeWidth="1.5" />
      <rect x="241" y="408" width="8" height="18" rx="3" fill="#fff" stroke="#d8d8e0" strokeWidth="1.5" />
      {/* 수염 */}
      <g stroke="#cfd3dd" strokeWidth="2.5" strokeLinecap="round">
        <path d="M196 388 L120 378" /><path d="M196 398 L122 406" />
        <path d="M284 388 L360 378" /><path d="M284 398 L358 406" />
      </g>
    </svg>
  )
}

function Panda() {
  return (
    <svg viewBox={VB} xmlns="http://www.w3.org/2000/svg">
      <Bg id="bg-panda" from="#eef4f0" to="#bcc9c2" />
      {/* 귀 */}
      <circle cx="150" cy="210" r="46" fill="#1d1d1f" />
      <circle cx="330" cy="210" r="46" fill="#1d1d1f" />
      {/* 얼굴 */}
      <ellipse cx="240" cy="310" rx="140" ry="130" fill="#fbfbfb" />
      {/* 눈 패치 */}
      <ellipse cx="192" cy="300" rx="34" ry="44" fill="#1d1d1f" transform="rotate(-18 192 300)" />
      <ellipse cx="288" cy="300" rx="34" ry="44" fill="#1d1d1f" transform="rotate(18 288 300)" />
      <circle cx="196" cy="300" r="13" fill="#fff" />
      <circle cx="284" cy="300" r="13" fill="#fff" />
      <circle cx="196" cy="302" r="7" fill="#16110a" />
      <circle cx="284" cy="302" r="7" fill="#16110a" />
      {/* 코 */}
      <path d="M222 358 Q240 372 258 358 Q258 376 240 380 Q222 376 222 358 Z" fill="#1d1d1f" />
      {/* 입 */}
      <path d="M240 380 L240 396 M240 396 Q222 410 210 400 M240 396 Q258 410 270 400" stroke="#1d1d1f" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function Penguin() {
  return (
    <svg viewBox={VB} xmlns="http://www.w3.org/2000/svg">
      <Bg id="bg-peng" from="#dff1ff" to="#9fc6e8" />
      {/* 몸통(검정) */}
      <path d="M240 110 C322 110 360 190 360 300 C360 420 320 500 240 500 C160 500 120 420 120 300 C120 190 158 110 240 110 Z" fill="#222831" />
      {/* 배(흰) */}
      <path d="M240 180 C296 180 314 250 314 330 C314 420 286 470 240 470 C194 470 166 420 166 330 C166 250 184 180 240 180 Z" fill="#f7fbff" />
      {/* 눈 */}
      <circle cx="208" cy="240" r="13" fill="#222831" />
      <circle cx="272" cy="240" r="13" fill="#222831" />
      <circle cx="212" cy="235" r="4" fill="#fff" />
      <circle cx="276" cy="235" r="4" fill="#fff" />
      {/* 부리 */}
      <path d="M214 272 L266 272 L240 304 Z" fill="#f5a524" />
      <path d="M214 272 L266 272 L240 286 Z" fill="#d6831a" />
      {/* 날개 */}
      <path d="M124 280 C104 320 110 380 142 410 L150 400 C128 370 126 320 138 286 Z" fill="#1b2128" />
      <path d="M356 280 C376 320 370 380 338 410 L330 400 C352 370 354 320 342 286 Z" fill="#1b2128" />
      {/* 발 */}
      <path d="M196 496 q-18 24 -4 30 q26 6 38 -10 Z" fill="#f5a524" />
      <path d="M284 496 q18 24 4 30 q-26 6 -38 -10 Z" fill="#f5a524" />
    </svg>
  )
}

function Tiger() {
  return (
    <svg viewBox={VB} xmlns="http://www.w3.org/2000/svg">
      <Bg id="bg-tiger" from="#fff0d6" to="#e0a25a" />
      {/* 귀 */}
      <circle cx="150" cy="205" r="42" fill="#ec8a2e" />
      <circle cx="330" cy="205" r="42" fill="#ec8a2e" />
      <circle cx="150" cy="205" r="20" fill="#3a2418" />
      <circle cx="330" cy="205" r="20" fill="#3a2418" />
      {/* 얼굴 */}
      <ellipse cx="240" cy="305" rx="142" ry="132" fill="#f29a37" />
      {/* 흰 볼/이마 */}
      <ellipse cx="240" cy="360" rx="86" ry="70" fill="#fcefe0" />
      <path d="M196 250 Q240 232 284 250 Q240 280 196 250 Z" fill="#fcefe0" />
      {/* 줄무늬 */}
      <g fill="#2a1a12">
        <path d="M240 188 q-10 24 0 44 q10 -20 0 -44 Z" />
        <path d="M205 196 q-6 22 4 40 q-14 -16 -4 -40 Z" />
        <path d="M275 196 q6 22 -4 40 q14 -16 4 -40 Z" />
        <path d="M118 270 q34 8 56 22 q-36 0 -56 -22 Z" />
        <path d="M118 320 q34 4 56 14 q-36 2 -56 -14 Z" />
        <path d="M362 270 q-34 8 -56 22 q36 0 56 -22 Z" />
        <path d="M362 320 q-34 4 -56 14 q36 2 56 -14 Z" />
      </g>
      {/* 눈 */}
      <ellipse cx="198" cy="300" rx="17" ry="20" fill="#fff" />
      <ellipse cx="282" cy="300" rx="17" ry="20" fill="#fff" />
      <circle cx="198" cy="302" r="9" fill="#2a1a12" />
      <circle cx="282" cy="302" r="9" fill="#2a1a12" />
      {/* 코 + 입 */}
      <path d="M224 346 L256 346 L240 362 Z" fill="#9a4a3a" />
      <path d="M240 362 L240 384 M240 384 Q220 400 206 390 M240 384 Q260 400 274 390" stroke="#5a3424" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function Owl() {
  return (
    <svg viewBox={VB} xmlns="http://www.w3.org/2000/svg">
      <Bg id="bg-owl" from="#eef0e6" to="#b7ad8e" />
      {/* 귀 깃 */}
      <polygon points="150,200 130,120 200,178" fill="#6b4f33" />
      <polygon points="330,200 350,120 280,178" fill="#6b4f33" />
      {/* 몸/머리 */}
      <path d="M240 160 C336 160 372 250 372 340 C372 450 318 500 240 500 C162 500 108 450 108 340 C108 250 144 160 240 160 Z" fill="#8a6a45" />
      {/* 배 무늬 */}
      <path d="M240 300 C300 300 326 360 322 420 C318 470 286 490 240 490 C194 490 162 470 158 420 C154 360 180 300 240 300 Z" fill="#c8b083" />
      <g fill="#8a6a45" opacity="0.6">
        <ellipse cx="210" cy="400" rx="8" ry="14" /><ellipse cx="240" cy="420" rx="8" ry="14" />
        <ellipse cx="270" cy="400" rx="8" ry="14" /><ellipse cx="225" cy="440" rx="8" ry="14" />
        <ellipse cx="255" cy="440" rx="8" ry="14" />
      </g>
      {/* 얼굴 원반 */}
      <circle cx="194" cy="270" r="62" fill="#efe6cf" />
      <circle cx="286" cy="270" r="62" fill="#efe6cf" />
      {/* 눈 */}
      <circle cx="194" cy="270" r="40" fill="#fff" stroke="#6b4f33" strokeWidth="4" />
      <circle cx="286" cy="270" r="40" fill="#fff" stroke="#6b4f33" strokeWidth="4" />
      <circle cx="194" cy="272" r="24" fill="#f5a524" />
      <circle cx="286" cy="272" r="24" fill="#f5a524" />
      <circle cx="194" cy="272" r="13" fill="#16110a" />
      <circle cx="286" cy="272" r="13" fill="#16110a" />
      <circle cx="200" cy="266" r="4" fill="#fff" />
      <circle cx="292" cy="266" r="4" fill="#fff" />
      {/* 부리 */}
      <path d="M240 292 L256 312 L240 332 L224 312 Z" fill="#f5a524" />
      {/* 발 */}
      <path d="M210 498 l-6 26 m6 -26 l6 26 m-6 -26 l0 28" stroke="#d68a2e" strokeWidth="6" strokeLinecap="round" />
      <path d="M270 498 l-6 26 m6 -26 l6 26 m-6 -26 l0 28" stroke="#d68a2e" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

export const ANIMALS = [
  { id: 'fox', name: '여우', aliases: ['fox', '불여우'], Art: Fox },
  { id: 'cat', name: '고양이', aliases: ['cat', '냥이', '야옹이', '고양'], Art: Cat },
  { id: 'dog', name: '개', aliases: ['dog', '강아지', '멍멍이', '댕댕이'], Art: Dog },
  { id: 'rabbit', name: '토끼', aliases: ['rabbit', 'bunny', '래빗'], Art: Rabbit },
  { id: 'panda', name: '판다', aliases: ['panda', '팬더'], Art: Panda },
  { id: 'penguin', name: '펭귄', aliases: ['penguin', '펭'], Art: Penguin },
  { id: 'tiger', name: '호랑이', aliases: ['tiger', '범', '호랑', '호랭이'], Art: Tiger },
  { id: 'owl', name: '부엉이', aliases: ['owl', '올빼미', '부엉'], Art: Owl },
]

const byId = Object.fromEntries(ANIMALS.map((a) => [a.id, a]))

export function getAnimal(id) {
  return byId[id] ?? ANIMALS[0]
}

// 매 판 무작위 1종 선택. — PRD §4.6
export function randomAnimal(seed = Math.random()) {
  return ANIMALS[Math.floor(seed * ANIMALS.length) % ANIMALS.length]
}
