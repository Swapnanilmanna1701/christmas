import { useEffect, useRef } from 'react'
import santaPostmark from './assets/santa-postmark.svg'
import frostCorner from './assets/frost-corner.svg'
import { story } from './story'

export function Star({ size = 22, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m20 1 2.4 13.6 8.5-6-6 8.3L39 20l-14.1 2.1 6 8.9-8.5-6L20 39l-2.4-14-8.5 6 6-8.9L1 20l14.1-3.1-6-8.3 8.5 6z"
        fill="currentColor"
      />
      <path d="m20 5 .1 15 9-9L20 20l14 .2L20 20v14" stroke="#fff4ce" strokeWidth=".65" />
    </svg>
  )
}
export function PressedDaisy() {
  return (
    <svg className="pressed-daisy" viewBox="0 0 80 108" aria-hidden="true">
      <path d="M54 29Q49 61 21 99" fill="none" stroke="#637140" strokeWidth="2.4" />
      <path d="M37 74Q17 69 17 52Q32 58 37 74ZM41 65Q48 49 64 47Q58 61 41 65Z" fill="#78824d" />
      <g transform="translate(53 28)">
        {Array.from({ length: 15 }, (_, i) => (
          <g key={i} transform={`rotate(${24 * i})`}>
            <path d="M-2 0C-6-7-7-18-4-22Q0-27 3-22C6-16 4-6 2 0Z" fill={i % 2 ? '#fff7dd' : '#f4ebca'} stroke="#c6b78f" strokeWidth=".7" />
            <path d="M0-7Q-2-14-1-20" stroke="#d8cdb0" strokeWidth=".7" fill="none" />
          </g>
        ))}
        <circle r="7.7" fill="#c99139" />
        <path d="m-4-2 1-1m4 0 1 1m-4 2 1 1m4-1 1 1m-5 3 1-1" stroke="#f1c768" strokeWidth="2" strokeLinecap="round" />
      </g>
      <path d="m14 77 26-8 4 11-27 8z" fill="#f6d9a4" fillOpacity=".65" />
    </svg>
  )
}
const random = (n: number) => {
  const v = Math.sin(n * 475.23 + 87.1) * 9384.52
  return v - Math.floor(v)
}
function Forest({
  count,
  y,
  height,
  color,
  seed,
}: {
  count: number
  y: number
  height: number
  color: string
  seed: number
}) {
  return (
    <g color={color}>
      {Array.from({ length: count }, (_, i) => {
        const h = height * (0.44 + random(i + seed) * 0.68)
        const x = (1600 * (i + 0.6 * random(i + 2 * seed))) / count
        return (
          <use
            key={i}
            href="#fir"
            transform={`translate(${x} ${y + 18 * Math.sin(x / 140 + seed)}) scale(${h / 110})`}
          />
        )
      })}
    </g>
  )
}
export function Landscape({ scene }: { scene: number }) {
  const backdrop = story.scenes[scene].backdrop
  if (backdrop) {
    return (
      <div className="landscape photo-landscape" aria-hidden="true">
        <img src={import.meta.env.BASE_URL + backdrop} alt="" />
        <div className="shade" />
      </div>
    )
  }
  return (
    <div
      className="landscape"
      aria-hidden="true"
      style={{ '--pan': `${(scene - 3) * 0.45}%` } as React.CSSProperties}
    >
      <div className="aurora" />
      <svg className="panorama" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="snowfield" x2=".8" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="#98afa9" />
            <stop offset=".45" stopColor="#65868a" />
            <stop offset="1" stopColor="#213e4d" />
          </linearGradient>
          <linearGradient id="ridge" x2="1" y2=".8">
            <stop stopColor="#708d92" />
            <stop offset="1" stopColor="#264354" />
          </linearGradient>
          <g id="fir">
            <path
              fill="currentColor"
              d="m0-110-3 15 2-2-8 17 5-2-11 17 8-3-15 20 9-3-19 22 13-4-19 17 18-4-15 11 32-5 3 8 2-9 29 4-12-10 16 4-21-19 13 4-18-21 9 2-16-18 7 2-12-16 5 2-9-15 3 1z"
            />
            <path
              d="m0-94-1 69m-2-48-6 9m4 1-9 12m7 2-13 15m10 1-13 10m25-48 5 9m-4 4 8 11m-6 2 12 12m-11 2 13 12"
              fill="none"
              stroke="#a9c6bd"
              opacity=".23"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </g>
          <g id="glint">
            <path d="m0-6 1.2 4.8L6 0 1.2 1.2 0 6-1.2 1.2-6 0l4.8-1.2z" fill="#f8e7bb" />
          </g>
          <pattern
            id="hatch"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(22)"
          >
            <path d="M1 0v6" stroke="#b7c8bd" opacity=".17" />
          </pattern>
        </defs>
        {Array.from({ length: 116 }, (_, i) => (
          <circle
            key={i}
            cx={random(i + 33) * 1600}
            cy={random(i + 307) * 420}
            r={0.55 + random(i + 778) * 1.15}
            fill="#e0e2cb"
            opacity={0.35 + random(i + 102) * 0.55}
          />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <use
            key={i}
            href="#glint"
            transform={`translate(${random(i + 67) * 1450 + 55} ${45 + random(i + 38) * 300}) scale(${0.48 + 0.4 * random(i + 63)})`}
          />
        ))}
        <g transform="translate(1275 96) rotate(-18)">
          <path d="M0-29a29 29 0 1 0 25 41A28 28 0 0 1 0-29" fill="#e3ddbc" />
          <circle r="39" fill="none" stroke="#dedab8" opacity=".12" strokeDasharray="2 6" />
        </g>
        <path
          d="M0 415 110 369 210 391 326 322 450 381 590 332 695 365 856 296 942 338 1092 245 1185 310 1280 264 1395 342 1498 284 1600 349V590H0Z"
          fill="#335665"
        />
        <path
          d="m0 468 101-67 64 14 96-88 125 104 92-52 69 35 124-67 119 55 116-103 75 48 105-93 41 27 48-52 99 91 89-43 137 111V590H0Z"
          fill="url(#ridge)"
        />
        <path
          d="m88 413 77 2 96-88-31 46-18 10-24 32 23-8-36 24zm721-23 97-91-33 49-13 4-24 30 12-3-26 23zm185-51 92-85-26 38-12 4-26 28 17-9-27 28zm99-13 82-97-22 40-14 7-20 25 14-4-23 28zm82-97 99 91-32-15-25-27 7 17-28-26z"
          fill="#adc1bc"
          opacity=".8"
        />
        <path
          d="m0 445 261-118-26 47-24 32-36 28 204 29 292-116-34 44 153 11 116-103-44 61-31 37 255-143-31 53 120-78-73 110 172-19 89-43-49 63 186 93v75H0Z"
          fill="url(#hatch)"
        />
        <path
          d="M0 461Q156 407 331 464T690 445Q862 395 990 429T1290 399Q1497 352 1600 398V700H0Z"
          fill="#385e65"
        />
        <Forest count={145} y={479} height={40} color="#395e64" seed={23} />
        <path d="M0 515Q210 452 378 511T789 494Q969 429 1139 484T1600 444V700H0Z" fill="#45676c" />
        <Forest count={105} y={529} height={77} color="#2b5056" seed={71} />
        <path
          d="M0 560Q212 512 460 558T850 540Q1010 492 1240 528T1600 498V700H0Z"
          fill="url(#snowfield)"
        />
        <path
          d="M1020 515q204 28 44 45t12 34q-143-9-45-33t-11-46M653 607q177-39 314-2t242 19q-171 31-299-3t-257-14"
          fill="#b4c6bb"
          opacity=".54"
        />
        {Array.from({ length: 90 }, (_, i) => {
          let x = random(i + 83) * 1600,
            y = 552 + random(i + 215) * 145
          return (
            <path key={i} d={`M${x} ${y}q12 -3 30 -1`} fill="none" stroke="#cee0ce" opacity=".23" />
          )
        })}
        <g color="#163b42">
          {[
            [25, 640, 1.65],
            [123, 610, 0.87],
            [168, 621, 0.64],
            [276, 595, 0.61],
            [822, 577, 0.43],
            [1250, 556, 0.55],
            [1310, 571, 0.85],
            [1443, 587, 1.26],
            [1510, 650, 1.46],
            [1575, 622, 1.75],
          ].map(([x, y, s]) => (
            <use key={x} href="#fir" transform={`translate(${x} ${y}) scale(${s})`} />
          ))}
        </g>
        <path d="M-40 634q225-58 490 9t532 10q320-83 658-54v120H-40z" fill="#213f49" />
        <g color="#112f38">
          {[
            [-8, 675, 2.8],
            [75, 686, 1.85],
            [169, 687, 0.97],
            [214, 685, 1.18],
            [355, 686, 0.76],
            [1110, 680, 0.77],
            [1219, 665, 1.05],
            [1311, 667, 1.65],
            [1390, 671, 1.27],
            [1484, 695, 2.3],
            [1571, 680, 2.87],
          ].map(([x, y, s]) => (
            <use key={x} href="#fir" transform={`translate(${x} ${y}) scale(${s})`} />
          ))}
        </g>
        <path d="M0 681q260-26 559 2t585-8q269-25 456-6v51H0z" fill="#112e36" />
      </svg>
      <div className="shade" />
      <div className="paper-grain" />
    </div>
  )
}
export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext('2d')
    if (!ctx) return
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0,
      last = 0
    function draw(now: number) {
      if (!ctx) return
      if (now - last >= 40 || !frame) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        for (let i = 0; i < 48; i++) {
          const t = media.matches ? 0 : now * 0.000018
          const x = ((random(i + 99) + 0.025 * Math.sin(t * 4 + i) + 1) % 1) * canvas.width
          const y = ((random(i + 206) + t * (0.35 + random(i))) % 1) * canvas.height
          ctx.beginPath()
          ctx.arc(x, y, random(i + 3) * 1.4 + 0.55, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(229,239,228,' + (0.2 + random(i + 24) * 0.45) + ')'
          ctx.fill()
        }
        last = now
      }
      if (!media.matches) frame = requestAnimationFrame(draw)
    }
    function resize() {
      cancelAnimationFrame(frame)
      frame = 0
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight
      draw(performance.now())
    }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    media.addEventListener('change', resize)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      media.removeEventListener('change', resize)
    }
  }, [])
  return <canvas ref={ref} className="snow" aria-hidden="true" />
}

export function Envelope({ clear }: { clear: boolean }) {
  return (
    <svg className={'envelope ' + (clear ? 'clear' : '')} viewBox="0 0 520 380" aria-hidden="true">
      <defs>
        <linearGradient id="ivory" x2="1" y2="1">
          <stop stopColor="#f3e7c6" />
          <stop offset=".6" stopColor="#dacfad" />
          <stop offset="1" stopColor="#baaf93" />
        </linearGradient>
        <linearGradient id="flap" x2=".5" y2="1">
          <stop stopColor="#fff1ce" />
          <stop offset=".8" stopColor="#ecdbb7" />
          <stop offset="1" stopColor="#d4bf96" />
        </linearGradient>
        <radialGradient id="wax" cx=".3" cy=".2" r=".9">
          <stop stopColor="#cf6854" />
          <stop offset=".48" stopColor="#ad4338" />
          <stop offset="1" stopColor="#672622" />
        </radialGradient>
        <pattern id="fibres" width="15" height="13" patternUnits="userSpaceOnUse">
          <path d="m2 3 2-.5m6 4 1 .5m-6 4 2 .3" stroke="#816945" strokeWidth=".65" opacity=".36" />
        </pattern>
        <g id="sprig" fill="none" stroke="#546858" strokeWidth="1.3">
          <path d="M0 0q19-15 32-55M8-9q0-9-5-18m9 15q10-4 16-3M14-18q-1-10-4-15m9 6q10-3 16-2M23-34q0-7-4-14m6 9q8-2 13-2M28-44q0-8-2-12" />
        </g>
        <g id="needle" stroke="#b3c3ab" fill="none" strokeLinecap="round">
          <path d="M0 0Q-13-56-3-129" strokeWidth="2.8" />
          {Array.from({ length: 25 }, (_, i) => {
            let y = -5 * i - 2,
              x = -8 * Math.sin(((i + 1) / 25) * Math.PI)
            return (
              <path
                key={i}
                d={`M${x} ${y}q-14 -8 -22 -23 M${x} ${y - 2}q12 -14 18 -28`}
                strokeWidth={1.2 + (i % 3) * 0.4}
              />
            )
          })}
        </g>
      </defs>
      <g transform="rotate(-9 260 192)">
        <g transform="translate(368 108) rotate(28)">
          <use href="#needle" />
          <use href="#needle" transform="rotate(34) scale(.84)" />
          <use href="#needle" transform="rotate(64) scale(.79)" />
        </g>
        <g transform="translate(81 262) rotate(227) scale(.8)">
          <use href="#needle" />
          <use href="#needle" transform="rotate(35) scale(.82)" />
        </g>
        <g className="letter-paper">
          <rect
            x="56"
            y="87"
            width="405"
            height="235"
            rx="5"
            fill="url(#ivory)"
            stroke="#afaa91"
            strokeWidth="2"
          />
          <path
            d="m57 316 160-123q39-32 77-1l165 125"
            fill="#ddcfac"
            stroke="#b6a688"
            strokeWidth="2"
          />
          <path d="m58 312 158-120m81-1 157 121" fill="none" stroke="#f3e5c4" strokeWidth="2" />
          <path
            d="m57 89 184 135q14 10 29 0L460 89"
            fill="#74644e"
            opacity=".35"
            transform="translate(0 4)"
          />
          <path
            d="M57 89q0-2 3-2h396q4 0 4 3L273 220q-14 10-28 0z"
            fill="url(#flap)"
            stroke="#bcac8e"
            strokeWidth="1.5"
          />
          <path
            d="m68 94 181 120q9 6 19 0L449 94M65 306l1 7h382"
            stroke="#9c8a6e"
            strokeWidth="1"
            fill="none"
            strokeDasharray="3 4"
            opacity=".75"
          />
          <rect x="57" y="87" width="403" height="234" fill="url(#fibres)" rx="4" />
          <g transform="translate(95 113)" fill="#807e66">
            <path d="m0 0 5-10 5 10h-3l3 4H0l3-4zm13 0 4-8 4 8h-2l3 4h-9l3-4z" />
            <text x="0" y="17" fontSize="7" letterSpacing="2" fontFamily="Georgia">
              NORD
            </text>
          </g>
          <image href={santaPostmark} x="369" y="93" width="61" height="61" transform="rotate(8 400 124)" />
          <g transform="translate(256 216)">
            <path
              d="M-39-8q-4-13 8-20 8-14 22-10 14-8 25 0 17-1 20 14 12 9 5 23 5 15-9 24-5 16-22 14-13 8-24-2-17-1-18-16-12-10-7-27z"
              transform="translate(1 5)"
              fill="#68533d"
              opacity=".4"
            />
            <path
              d="M-39-8q-4-13 8-20 8-14 22-10 14-8 25 0 17-1 20 14 12 9 5 23 5 15-9 24-5 16-22 14-13 8-24-2-17-1-18-16-12-10-7-27z"
              fill="url(#wax)"
              stroke="#87362e"
              strokeWidth="2"
            />
            <circle r="30" fill="none" stroke="#e89576" strokeWidth="2" />
            <circle r="27" fill="none" stroke="#7f332e" />
            <g stroke="#f2ba91" strokeWidth="2" strokeLinecap="round">
              {[0, 60, 120, 180, 240, 300].map((n) => (
                <path key={n} transform={`rotate(${n})`} d="M0 0v-18m0 8-5-5m5 5 5-5" fill="none" />
              ))}
            </g>
          </g>
          <g transform="translate(389 297) rotate(-64)">
            <use href="#sprig" />
            <use href="#sprig" transform="rotate(35) scale(.68)" />
          </g>
          <text
            x="87"
            y="286"
            fontFamily="Georgia,serif"
            fontStyle="italic"
            fontSize="20"
            fill="#6c6859"
          >
            For {story.nickname}
          </text>
          <g className="frost-marks">
            {['translate(58 88)', 'translate(458 88) scale(-1 1)', 'translate(58 319) scale(1 -1)', 'translate(458 319) scale(-1 -1)'].map(transform => (
              <image key={transform} href={frostCorner} width="76" height="76" transform={transform} />
            ))}
          </g>
        </g>
      </g>
    </svg>
  )
}
