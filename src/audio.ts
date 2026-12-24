import { Howl, Howler } from 'howler'

type Cue = 'bells' | 'crunch' | 'ice' | 'chime'
const base = import.meta.env.BASE_URL + 'audio/'
let music: Howl | undefined
let musicId: number | undefined
const sounds: Partial<Record<Cue, Howl>> = {}
export function playMusic() {
  music ??= new Howl({ src: [base + 'music-box.wav'], loop: true, volume: 0.48 })
  if (musicId === undefined) musicId = music.play()
}
export function playCue(name: Cue) {
  sounds[name] ??= new Howl({ src: [base + name + '.wav'], volume: 0.76 })
  sounds[name].play()
}
export function muteAudio(value: boolean) {
  Howler.mute(value)
}
export function stopMusic() {
  music?.stop()
  musicId = undefined
}

export function quietForMicrophone(listening: boolean) {
  Howler.volume(listening ? 0 : 1)
}
