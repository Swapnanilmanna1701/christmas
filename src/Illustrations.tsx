import frostCorner from './assets/frost-corner.svg'
import { story } from './story'

function Deer() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g fill="none" stroke="#dfc29b" strokeWidth="5">
        <path d="M71 98Q53 82 45 53l-4-23m6 31L29 48l-8-18m16 24-13-4m26 23 9-12 2-20m4 47 4-12M72 95q12-25 8-58m0 18 13-18 1-15m-15 42-10-13-1-11m10 33 12-7 7-12" />
      </g>
      <path
        d="M50 103q3-15 23-14l17 4 13-5-4 13-10 4 11 23 18 12q25-5 50 9l18-6-5 12q-1 19-11 29l-3 35-8 3-2-8 2-31-10-3-1 21-11 20-7-1 10-24-2-17-20-1-9 22-4 22-8-1 2-26 7-23-9-6-9 18-6 35-8 2 4-40 9-27-10-21-7-23-15 1q-13-2-11-11z"
        fill="#b58e67"
        stroke="#694e3e"
        strokeWidth="2"
      />
      <path d="m58 107 13 3 18 44-12-7-10-23-12-4-12-1z" fill="#e3ceac" />
      <path d="m85 127 9-5 4 7-9 7z" fill="#a5423c" />
      <circle cx="90" cy="139" r="5" fill="#edbe68" />
      <circle cx="68" cy="101" r="2.4" fill="#273637" />
      <circle cx="44" cy="112" r="3" fill="#543d32" />
      {[117, 125, 132, 140, 148, 156].map((x, i) => (
        <path key={x} d={`m${x} ${144 + (i % 2) * 4} 4 3`} stroke="#dfc9a4" strokeWidth="2" />
      ))}
    </g>
  )
}
function Sleigh() {
  return (
    <g>
      <g transform="translate(435 16) scale(-.65 .65)">
        <Deer />
      </g>
      <path d="M225 108q37 28 79-4" stroke="#cfb78a" fill="none" strokeWidth="2" />
      <g transform="translate(49 48)">
        <path d="M29 93q-10-31 13-44-4-8 5-10l19 0q7 2 2 10 20 13 11 39" fill="#c5a268" />
        <path d="M67 103q-4-61 34-60 27 1 33 42" fill="#b94d42" />
        <ellipse cx="100" cy="44" rx="14" ry="16" fill="#dfb696" />
        <path d="m84 41-3-7 19-23 23 16-12 1-13-6-7 14z" fill="#af4941" />
        <path d="m83 36 22-7 5 7-24 7zm7 11 9 4 13-5-4 19-9 5-10-12z" fill="#e8e0c9" />
        <path
          d="M12 78q43 14 87 8l47-2q21-1 24-24 14 18 2 34l-23 20H51Q24 111 12 78Z"
          fill="#a84339"
          stroke="#d3b17c"
          strokeWidth="3"
        />
        <path
          d="M47 116q7 12 15 16m70-18q2 9-7 16M25 132h117q26 0 40-13"
          fill="none"
          stroke="#d2bb94"
          strokeWidth="5"
        />
      </g>
    </g>
  )
}
export function ChristmasFlight() {
  return (
    <>
      <svg
        className="frost-sprigs"
        viewBox="0 0 600 450"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <image id="frost-sprig" href={frostCorner} width="120" height="120" />
        </defs>
        <use href="#frost-sprig" />
        <use href="#frost-sprig" transform="translate(600 0) scale(-1 1)" />
        <use href="#frost-sprig" transform="translate(0 450) scale(1 -1)" />
        <use href="#frost-sprig" transform="translate(600 450) scale(-1 -1)" />
      </svg>
      <img className="christmas-flight sleigh-arrival" src={import.meta.env.BASE_URL + story.christmasPhoto}
        alt={story.christmasPhotoAlt} width="736" height="1104" />
    </>
  )
}
export const colors = ['#ecc67b', '#a9e5c5', '#c7b3ea']
export function StoryArt({
  scene,
  lights,
  glow,
}: {
  scene: number
  lights: number[]
  glow: boolean
}) {
  const illustration = story.scenes[scene].illustration
  return (
    <svg
      viewBox="0 0 450 290"
      className={'story-art art-' + scene + (glow ? ' glowing' : '')}
      aria-hidden="true"
    >
      {illustration && (
        <image
          href={import.meta.env.BASE_URL + illustration}
          width="450"
          height="290"
          preserveAspectRatio={scene === 2 ? 'xMidYMax slice' : 'xMidYMid slice'}
          className={scene === 1 ? 'flight' : undefined}
        />
      )}
      {scene === 1 && (
        <>
          {colors.map((c, i) => (
            <g key={c} className="falling-light" style={{ animationDelay: i * 0.37 + 's' }}>
              <path
                d={`M${156 + i * 42} 170q-15 21 4 42`}
                fill="none"
                stroke={c}
                opacity=".6"
                strokeDasharray="2 6"
              />
              <circle cx={160 + i * 42} cy={222 + (i % 2) * 15} r="6" fill={c} />
            </g>
          ))}
        </>
      )}
      {scene === 3 && (
        <g transform="translate(71 -9) scale(1.3)">
          <ellipse cx="117" cy="216" rx="85" ry="8" fill="#a3b8b4" />
          <Deer />
        </g>
      )}
      {scene === 5 && (
        <g transform="translate(225 230)">
          <ellipse cy="15" rx="111" ry="13" fill="#b4c5bd" />
          <path d="M-8-45H9v64H-8z" fill="#766246" />
          <use href="#fir" color="#16483f" transform="scale(2.05 1.85)" />
          <path
            d="m0-174-17 34 11-6m7 12 25 27-13-3m-18 12-24 25 13-4m19 9 30 20-14-3"
            fill="none"
            stroke="#8dae98"
            strokeWidth="4"
            opacity=".74"
          />
          {lights.map((n) => (
            <g key={n} fill={colors[n]}>
              {Array.from({ length: 4 }, (_, i) => (
                <circle
                  key={i}
                  cx={-12 * (n + 1) + 8 * (n + 1) * i}
                  cy={-128 + n * 34 + Math.sin(i) * 7}
                  r="4.5"
                  className="orb-glow"
                />
              ))}
            </g>
          ))}
          {lights.length === 3 && (
            <path
              d="m0-222 5 14 15 1-12 9 4 15-12-9-13 9 5-15-12-9 15-1z"
              fill="#ffdd8a"
              className="orb-glow"
            />
          )}
        </g>
      )}
      {scene === 6 && (
        <>
          <g transform="translate(129 -20) scale(.58)">
            <Sleigh />
          </g>
          <g transform="rotate(-6 224 200)">
            <path d="m136 163 130-12 31 14-132 17Z" fill="#c58366" />
            <path d="m137 166 128-11v95l-128 7z" fill="#ac4b40" />
            <path d="m265 155 31 11v79l-31 5z" fill="#843d37" />
            <path d="m128 153 137-11 39 14-139 15z" fill="#dc8065" />
            <path d="m128 153 137-11v20l-137 10z" fill="#bf5b4b" />
            <path d="m265 142 39 14v17l-39-11z" fill="#a14a3f" />
            <path d="m187 149 20-2v106l-19 1z" fill="#e4c788" />
            <path d="m187 149 20-2 39 12-20 2z" fill="#efdb9d" />
            <path
              d="M200 147q-56-3-50-27 6-23 50 27zm0 0q14-48 33-37 19 12-33 37z"
              fill="none"
              stroke="#e8cc8b"
              strokeWidth="7"
            />
          </g>
        </>
      )}
    </svg>
  )
}
