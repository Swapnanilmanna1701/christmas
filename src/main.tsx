import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useReducedMotion } from 'framer-motion'
import { Envelope, Landscape, PressedDaisy, Snow, Star } from './Art'
import { colors, StoryArt, ChristmasFlight } from './Illustrations'
import { muteAudio, playCue, playMusic, stopMusic } from './audio'
import { initial, matches, restore, swap } from './progress'
import { story, huntQuestions } from './story'
import santaPostmark from './assets/santa-postmark.svg'
import { AnswerForm } from './AnswerForm'
import './style.css'

const previousKey = 'our-treasure-hunt.v1'
const saveKey = 'our-treasure-hunt.v2'
const muteKey = previousKey + '.mute'
function read(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* Private browsing can disable storage. */
  }
}
const romans = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
function Arrow() {
  return (
    <svg
      width="20"
      height="16"
      viewBox="0 0 24 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M2 9h18m-7-7 7 7-7 7" />
    </svg>
  )
}
function SoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 9h4l5-4v14l-5-4H3z" />
      {muted ? <path d="m16 9 5 6m0-6-5 6" /> : <path d="M16 8q4 4 0 8m3-11q6 7 0 14" />}
    </svg>
  )
}
function Photo({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={import.meta.env.BASE_URL + src}
      alt={alt}
      onError={(e) => {
        const fallback = new URL(import.meta.env.BASE_URL + 'photos/cabin.svg', document.baseURI)
          .href
        if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback
      }}
    />
  )
}
function PicturePuzzle({
  tiles,
  photo,
  onSwap,
}: {
  tiles: number[]
  photo: string
  onSwap: (from: number, to: number) => void
}) {
  const [selected, setSelected] = useState<number | null>(null)
  const [moving, setMoving] = useState<{ index: number; dx: number; dy: number } | null>(null)
  const press = useRef<{ id: number; x: number; y: number } | null>(null)
  const dragged = useRef(false)

  function cancelPointer(id: number) {
    if (press.current?.id !== id) return
    press.current = null
    setMoving(null)
  }

  return (
    <div className="puzzle" role="group" aria-label="Restore the four picture pieces">
      {tiles.map((piece, index) => (
        <button
          key={index}
          data-position={index}
          aria-pressed={selected === index}
          aria-label={`Position ${index + 1}, piece ${piece + 1}`}
          className={moving?.index === index ? 'moving-piece' : undefined}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0 || press.current) return
            dragged.current = false
            press.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            const start = press.current
            if (!start || start.id !== e.pointerId) return
            const dx = e.clientX - start.x,
              dy = e.clientY - start.y
            if (!dragged.current && Math.hypot(dx, dy) < 6) return
            dragged.current = true
            setMoving({ index, dx, dy })
          }}
          onPointerUp={(e) => {
            if (press.current?.id !== e.pointerId) return
            cancelPointer(e.pointerId)
            if (!dragged.current) return
            const target = document
              .elementFromPoint(e.clientX, e.clientY)
              ?.closest<HTMLButtonElement>('button[data-position]')
            if (
              target &&
              target.parentElement === e.currentTarget.parentElement &&
              target !== e.currentTarget
            ) {
              setSelected(null)
              onSwap(index, Number(target.dataset.position))
            }
          }}
          onPointerCancel={(e) => cancelPointer(e.pointerId)}
          onLostPointerCapture={(e) => cancelPointer(e.pointerId)}
          onClick={(e) => {
            // Browsers may send a click to the captured button after a drag.
            if (e.detail > 0 && dragged.current) return
            if (selected === null) setSelected(index)
            else {
              setSelected(null)
              if (selected !== index) onSwap(selected, index)
            }
          }}
        >
          <span
            className="piece-face"
            style={
              moving?.index === index
                ? { transform: `translate(${moving.dx}px, ${moving.dy}px)` }
                : undefined
            }
          >
            <span
              className="tile-image"
              style={{ left: -(piece % 2) * 100 + '%', top: -Math.floor(piece / 2) * 100 + '%' }}
            >
              <Photo src={photo} alt="" />
            </span>
            <span className="tile-number">{piece + 1}</span>
          </span>
        </button>
      ))}
    </div>
  )
}

function App() {
  const [state, setState] = useState(() => {
    const saved = read(saveKey)
    return saved === null ? restore(read(previousKey), true) : restore(saved)
  })
  const [muted, setMuted] = useState(() => read(muteKey) === 'true')
  const [clear, setClear] = useState(false)
  const [drag, setDrag] = useState<{ orb: number; x: number; y: number } | null>(null)
  const scene = state.scene,
    chapter = story.scenes[scene],
    memory = story.memories[scene - 2]
  const pending = huntQuestions[state.answered]
  const question = pending?.scene === scene ? pending : undefined
  const celebration = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (scene === 6 && !state.gift && !celebration.current?.open) celebration.current?.showModal()
  }, [scene, state.gift])
  const count = Math.min(3, Math.max(0, scene - 2) + (memory && state.recovered ? 1 : 0))
  const mutedRef = useRef(muted),
    tree = useRef<HTMLDivElement>(null),
    heading = useRef<HTMLHeadingElement>(null)
  const [revealReady, setRevealReady] = useState(false)
  const prevScene = useRef(scene),
    touching = useRef<{ x: number; y: number } | null>(null),
    dragging = useRef(false)
  const reduced = useReducedMotion()
  useEffect(() => write(saveKey, JSON.stringify(state)), [state])
  useEffect(() => {
    muteAudio(muted)
    mutedRef.current = muted
    write(muteKey, String(muted))
  }, [muted])
  useEffect(() => {
    if (scene !== prevScene.current) {
      heading.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
      prevScene.current = scene
    }
    if (scene === 0) return
    const resume = () => {
      if (!mutedRef.current) playMusic()
    }
    document.addEventListener('pointerup', resume)
    document.addEventListener('keydown', resume)
    return () => {
      document.removeEventListener('pointerup', resume)
      document.removeEventListener('keydown', resume)
    }
  }, [scene])
  function cue(name: Parameters<typeof playCue>[0]) {
    if (!muted) {
      playMusic()
      playCue(name)
    }
  }
  function reveal() {
    if (!reduced) navigator.vibrate?.(30)
  }
  useEffect(() => {
    setRevealReady(false)
    if (!state.recovered) return
    const timer = window.setTimeout(() => setRevealReady(true), reduced ? 0 : 440)
    return () => clearTimeout(timer)
  }, [state.recovered, reduced])
  function next() {
    if (scene === 6 || (memory && !state.recovered) || (scene === 5 && state.lights.length < 3))
      return
    cue(scene === 0 ? 'bells' : 'crunch')
    setState((s) => ({ ...s, scene: s.scene + 1, misses: 0, recovered: false }))
  }
  function recover() {
    cue(scene === 3 ? 'bells' : scene === 4 ? 'ice' : 'chime')
    reveal()
    setState((s) => ({ ...s, recovered: true }))
  }
  function check(value: string) {
    if (!question || !value.trim()) return
    if (!matches(value, question.answers)) {
      playMiss()
      return
    }
    const answered = state.answered + 1
    const recovered = scene !== 4 && huntQuestions[answered]?.scene !== scene
    cue(recovered && scene === 3 ? 'bells' : 'chime')
    reveal()
    setState((s) => ({ ...s, answered, misses: 0, recovered }))
  }
  function playMiss() {
    cue('crunch')
    setState((s) => ({ ...s, misses: s.misses + 1 }))
  }
  function swapPieces(from: number, to: number) {
    const tiles = swap(state.tiles, from, to)
    setState((s) => ({ ...s, tiles }))
    if (tiles.every((id, i) => id === i)) recover()
    else playMiss()
  }
  function light(n: number) {
    if (state.lights.includes(n)) return
    cue('chime')
    reveal()
    setState((s) => {
      if (s.scene !== 5 || s.lights.includes(n) || s.answered !== huntQuestions.length) return s
      const lights = [...s.lights, n]
      return { ...s, lights, scene: lights.length === 3 ? 6 : 5 }
    })
  }
  function openGift() {
    cue('chime')
    reveal()
    setState((s) => ({ ...s, gift: true }))
  }
  function restart() {
    stopMusic()
    setClear(false)
    setState(initial())
  }
  function toggleSound() {
    const value = !muted
    muteAudio(value)
    setMuted(value)
    if (!value && scene > 0) playMusic()
  }
  const primary = (label: string, onClick: () => void) => (
    <button className="primary" onClick={onClick}>
      {label}
      <Arrow />
    </button>
  )
  const recovered = !!memory && state.recovered
  return (
    <div className="book">
      <header>
        <div className="brand">
          <span className="brand-mark">
            <Star size={30} />
          </span>
          {story.title}
        </div>
        <button
          className="sound"
          aria-pressed={!muted}
          aria-label={muted ? 'Unmute sound' : 'Mute sound'}
          onClick={toggleSound}
        >
          <SoundIcon muted={muted} />
          <span>Sound {muted ? 'off' : 'on'}</span>
        </button>
      </header>
      <main className={'stage scene-' + scene + (state.gift ? ' gift-open' : '')}>
        <Landscape scene={scene} />
        <Snow />
        {scene === 6 && !state.gift && (
          <dialog
            className="christmas-popup"
            aria-labelledby="christmas-greeting"
            ref={celebration}
            onCancel={(e) => {
              e.preventDefault()
              openGift()
            }}
          >
            <div className="christmas-card">
              <Snow />
              <ChristmasFlight />
              <h2 id="christmas-greeting">
                Merry Christmas,<span>{story.nickname}!</span>
              </h2>
              <p>
                From our first hello in Gushkara to this little Christmas sky, every light led me
                back to you.
              </p>
              {primary(chapter.action, openGift)}
              <button
                className="sound celebration-sound"
                onClick={toggleSound}
                aria-label={muted ? 'Unmute sound' : 'Mute sound'}
              >
                <SoundIcon muted={muted} />
              </button>
            </div>
          </dialog>
        )}
        {scene > 0 && <div key={scene} className="snow-gust" aria-hidden="true" />}
        <div className="frame" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <motion.div
          key={scene}
          className="spread"
          initial={scene === 0 ? false : { opacity: 0, x: reduced ? 0 : 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduced ? 0.15 : 0.55 }}
        >
          <section className="copy">
            <div className="kicker">
              <span />
              Chapter {romans[scene]}
              <b>✦</b>
              {chapter.chapter}
            </div>
            <h1 ref={heading} tabIndex={-1}>
              {chapter.title}
              <em>{chapter.accent}</em>
            </h1>
            <div className="ornament" aria-hidden="true">
              <i />
              <Star size={15} />
              <i />
            </div>
            <p className="story-line">{chapter.line}</p>
            {scene === 0 && (
              <p className="dedication">{story.dedication.replace('{nickname}', story.nickname)}</p>
            )}
          </section>
          <div
            className={'illustration ' + (state.misses && !recovered ? 'shake' : '')}
            key={scene + '-' + (recovered ? 'found' : 'seeking')}
          >
            {scene === 0 ? (
              <div className="mail-art">
                <svg className="post-trail" viewBox="0 0 520 380" aria-hidden="true">
                  <path
                    d="M-5 218q38 39 45 15t-33-5q-15 22 43 17m370-126q83-15 65-69-13-30-29-13-16 24 23 28t49-36"
                    fill="none"
                    stroke="#dbcda6"
                    strokeWidth="1.5"
                    opacity=".62"
                    strokeDasharray="3 6"
                    strokeLinecap="round"
                  />
                </svg>
                <button
                  className="envelope-button"
                  aria-label={clear ? story.ui.opened : story.ui.frost}
                  onPointerDown={(e) => {
                    touching.current = { x: e.clientX, y: e.clientY }
                  }}
                  onPointerMove={(e) => {
                    if (
                      touching.current &&
                      Math.hypot(e.clientX - touching.current.x, e.clientY - touching.current.y) >
                        15
                    ) {
                      setClear(true)
                      touching.current = null
                      dragging.current = true
                    }
                  }}
                  onPointerCancel={() => {
                    touching.current = null
                    dragging.current = false
                  }}
                  onPointerUp={() => {
                    touching.current = null
                  }}
                  onClick={() => {
                    if (dragging.current) {
                      dragging.current = false
                      return
                    }
                    if (clear) next()
                    else setClear(true)
                  }}
                >
                  <Envelope clear={clear} />
                </button>
                <div className="post-caption">
                  <i /> {story.ui.envelope} <i />
                </div>
              </div>
            ) : recovered && (scene !== 2 || revealReady) ? (
              <figure className="snapshot">
                <Photo src={memory.photo} alt={memory.alt} />
                <figcaption>{memory.name}</figcaption>
              </figure>
            ) : scene === 4 && question ? (
              <figure className="snapshot iced-picture">
                <Photo src={memory.photo} alt={memory.alt} />
              </figure>
            ) : scene === 4 ? (
              <PicturePuzzle tiles={state.tiles} photo={memory.photo} onSwap={swapPieces} />
            ) : scene === 6 && state.gift ? (
              <article className="letter" aria-labelledby="letter-salutation">
                <PressedDaisy />
                <h2 id="letter-salutation">To {story.nickname},</h2>
                {story.letter.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <div className="gift-detail">
                  <small>{story.ui.gift}</small>
                  <h3>{story.surprise}</h3>
                  <p>{story.surpriseDetail}</p>
                </div>
                <figure className="closing-wish">
                  <Photo src={story.christmasPhoto} alt={story.christmasPhotoAlt} />
                  <figcaption>
                    <h3>Merry Christmas, {story.nickname}!</h3>
                    <p>{story.christmasWish}</p>
                    <div className="signed-letter">
                      <img className="santa-postmark" src={santaPostmark} alt="Santa Claus on a North Pole postmark" width="80" height="80" />
                      <em>All my love,<br />{story.signature}</em>
                    </div>
                  </figcaption>
                </figure>
              </article>
            ) : (
              <div
                ref={tree}
                key={state.misses}
                className={
                  'art-box ' +
                  (state.misses && !state.recovered ? 'snow-shake ' : '') +
                  (scene === 5 ? 'tree-target' : '')
                }
              >
                <StoryArt scene={scene} lights={state.lights} glow={state.recovered} />
                {scene === 6 && <em className="aurora-name">{story.nickname}</em>}
              </div>
            )}
          </div>
          <div className="interaction">
            {scene < 2 ? (
              primary(chapter.action, next)
            ) : recovered ? (
              <div className="response" role="status">
                <small>✦ {story.ui.recovered}</small>
                <p>{memory.note}</p>
                {primary(story.ui.next, next)}
              </div>
            ) : memory ? (
              <>
                {question ? (
                  <>
                    <div className="clue-heading" aria-live="polite" aria-atomic="true">
                      <small>
                        Question {state.answered + 1} of {huntQuestions.length}
                      </small>
                      <h2 className="question" id="clue">
                        {question.prompt}
                      </h2>
                    </div>
                    <AnswerForm key={state.answered} onCheck={check} />
                  </>
                ) : (
                  <h2 className="question">
                    Drag one piece onto another, or tap two pieces to swap them. Put the numbers in
                    order from 1 to 4.
                  </h2>
                )}
                {!!state.misses && (
                  <div className="feedback" role="status" key={state.misses}>
                    {story.wrong[(state.misses - 1) % 2]}
                  </div>
                )}
                {state.misses >= 2 && (
                  <p className="hint">
                    <strong>{story.ui.hint}.</strong>{' '}
                    {question?.hint ??
                      'Start with piece 1 at the top left and read across each row.'}
                  </p>
                )}
                {state.misses >= 4 &&
                  (question ? (
                    <details className="clue-help" key={state.answered}>
                      <summary>{story.ui.skip}</summary>
                      <p>
                        Try typing <strong>{question.answers[0]}</strong>.
                      </p>
                    </details>
                  ) : (
                    <button
                      className="text-button"
                      onClick={() => {
                        setState((s) => ({ ...s, tiles: [0, 1, 2, 3] }))
                        recover()
                      }}
                    >
                      {story.ui.skip} →
                    </button>
                  ))}
              </>
            ) : scene === 5 ? (
              <>
                <div className="orbs" aria-label="Memory lights">
                  {colors.map((c, i) => (
                    <button
                      key={i}
                      disabled={state.lights.includes(i)}
                      aria-label={'Light the tree with ' + story.memories[i].name}
                      style={{ '--orb': c } as React.CSSProperties}
                      onPointerDown={(e) => {
                        dragging.current = false
                        touching.current = { x: e.clientX, y: e.clientY }
                        e.currentTarget.setPointerCapture(e.pointerId)
                      }}
                      onPointerMove={(e) => {
                        if (
                          touching.current &&
                          Math.hypot(
                            e.clientX - touching.current.x,
                            e.clientY - touching.current.y,
                          ) > 6
                        ) {
                          dragging.current = true
                          setDrag({ orb: i, x: e.clientX, y: e.clientY })
                        }
                      }}
                      onPointerUp={(e) => {
                        const r = tree.current?.getBoundingClientRect()
                        if (
                          dragging.current &&
                          r &&
                          e.clientX >= r.left &&
                          e.clientX <= r.right &&
                          e.clientY >= r.top &&
                          e.clientY <= r.bottom
                        )
                          light(i)
                        touching.current = null
                        setDrag(null)
                      }}
                      onPointerCancel={() => {
                        touching.current = null
                        setDrag(null)
                        dragging.current = false
                      }}
                      onClick={() => {
                        if (!dragging.current) light(i)
                        dragging.current = false
                      }}
                    >
                      {state.lights.includes(i) ? '✓' : '✦'}
                    </button>
                  ))}
                  <span role="status">{state.lights.length} / 3 lights</span>
                </div>
                {state.lights.length === 3 && primary(chapter.action, next)}
              </>
            ) : state.gift ? (
              <button className="text-button" onClick={restart}>
                {story.ui.replay} ↺
              </button>
            ) : (
              primary(chapter.action, openGift)
            )}
          </div>
        </motion.div>
        {drag && (
          <i
            className="drag-orb"
            style={{ left: drag.x, top: drag.y, background: colors[drag.orb] }}
          />
        )}
      </main>
      <footer>
        <div className="journey">
          <small>The journey</small>
          <ol aria-label="Story progress">
            {story.scenes.map((c, i) => (
              <li
                key={c.chapter}
                className={i === scene ? 'current' : i < scene ? 'past' : ''}
                aria-current={i === scene ? 'step' : undefined}
                aria-label={'Chapter ' + romans[i] + ', ' + c.chapter}
              >
                <span />
              </li>
            ))}
          </ol>
          <span className="page-count">
            {String(scene + 1).padStart(2, '0')} <b>/</b> 07
          </span>
        </div>
        <div className="memories">
          <span className="memory-icon">
            <Star size={16} />
          </span>
          {count} of 3 memories
        </div>
      </footer>
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
