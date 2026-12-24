import { useEffect, useRef, useState } from 'react'
import { quietForMicrophone } from './audio'
import { story } from './story'

// TypeScript's DOM library includes recognition results but not the recognizer.
interface Recognizer {
  lang: string
  onresult: ((event: { results: SpeechRecognitionResultList }) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start(): void
  abort(): void
}
type RecognitionConstructor = new () => Recognizer
const browser = window as Window & {
  SpeechRecognition?: RecognitionConstructor
  webkitSpeechRecognition?: RecognitionConstructor
}
const Recognition =
  window.isSecureContext && (browser.SpeechRecognition ?? browser.webkitSpeechRecognition)

export function AnswerForm({ onCheck }: { onCheck: (value: string) => void }) {
  const [answer, setAnswer] = useState('')
  const [listening, setListening] = useState(false)
  const [status, setStatus] = useState('')
  const active = useRef<Recognizer | null>(null)

  function disconnect() {
    const session = active.current
    if (!session) return
    active.current = null
    session.onresult = session.onerror = session.onend = null
    quietForMicrophone(false)
    session.abort()
  }

  function finish(message: string) {
    disconnect()
    setListening(false)
    setStatus(message)
  }

  useEffect(() => {
    function stopWhenHidden() {
      if (document.hidden && active.current) finish('Microphone off.')
    }
    document.addEventListener('visibilitychange', stopWhenHidden)
    return () => {
      document.removeEventListener('visibilitychange', stopWhenHidden)
      disconnect()
    }
  }, [])

  function speak() {
    if (active.current) {
      finish('Microphone off.')
      return
    }
    if (!Recognition) return
    try {
      const session = new Recognition()
      session.lang = 'en-IN'
      active.current = session
      session.onresult = ({ results }) => {
        const text = results[0]?.[0]?.transcript.trim()
        if (!text) return
        setAnswer(text.slice(0, 160))
        finish('Check what I heard, then tap Check.')
      }
      session.onerror = ({ error }) => {
        const messages: Record<string, string> = {
          'not-allowed': 'Microphone access is off. Allow it in your browser or type your answer.',
          'service-not-allowed': 'Voice input is unavailable here. You can type your answer.',
          'audio-capture': 'No microphone found. Connect one or type your answer.',
          network: 'Voice input could not connect. Try again or type your answer.',
          'no-speech': 'I didn’t hear an answer. Tap Speak to try again.',
        }
        finish(messages[error] ?? 'Voice input stopped. Try again or type your answer.')
      }
      session.onend = () => finish('I didn’t hear an answer. Tap Speak to try again.')
      setListening(true)
      setStatus('Listening… Say your answer.')
      quietForMicrophone(true)
      session.start()
    } catch {
      finish('The microphone could not start. Try again or type your answer.')
    }
  }

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!answer.trim()) return
          finish('')
          onCheck(answer)
          setAnswer('')
        }}
      >
        <input
          aria-labelledby="clue"
          placeholder={story.ui.answer}
          value={answer}
          onChange={(e) => {
            finish('')
            setAnswer(e.target.value)
          }}
          required
          maxLength={160}
          autoComplete="off"
        />
        {Recognition && (
          <button
            type="button"
            className="voice-button"
            onClick={speak}
            aria-pressed={listening}
            aria-label={listening ? 'Stop listening' : 'Speak your answer'}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            >
              <rect x="9" y="2" width="6" height="13" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0m-7 7v4m-3 0h6" />
            </svg>
            {listening ? 'Stop' : 'Speak'}
          </button>
        )}
        <button className="submit check-answer" aria-label="Check answer">
          Check
        </button>
      </form>
      <p className="voice-status" role="status">
        {status}
      </p>
    </>
  )
}
