import { huntQuestions } from './story.ts'

export interface Progress {
  scene: number
  answered: number
  misses: number
  recovered: boolean
  tiles: number[]
  lights: number[]
  gift: boolean
}
export const initial = (): Progress => ({
  scene: 0,
  answered: 0,
  misses: 0,
  recovered: false,
  tiles: [2, 0, 3, 1],
  lights: [],
  gift: false,
})
export const normalize = (value: string) =>
  value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s.,:/–-]+/gu, '')
export const matches = (value: string, answers: string[]) =>
  !!normalize(value) && answers.some((answer) => normalize(answer) === normalize(value))
export function swap(tiles: number[], a: number, b: number) {
  const next = [...tiles]
  ;[next[a], next[b]] = [next[b], next[a]]
  return next
}
export function restore(raw: string | null, previousHunt = false): Progress {
  const fresh = initial()
  if (!raw) return fresh
  try {
    const data = JSON.parse(raw)
    if (!data || !Number.isInteger(data.scene) || data.scene < 0 || data.scene > 6) return fresh
    if (previousHunt && Number.isInteger(data.answered) && data.answered >= 0 && data.answered <= 10) {
      // The shorter hunt keeps the first four answers and the old tenth answer.
      const oldCount = data.answered
      data.answered = oldCount === 10 ? 5 : Math.min(oldCount, 4)
      if (data.scene === 2 && oldCount > 2) data.scene = 3
      if (oldCount >= 4 && oldCount < 9) data.misses = 0
    }
    const tiles =
      Array.isArray(data.tiles) &&
      data.tiles.length === 4 &&
      [0, 1, 2, 3].every((n) => data.tiles.includes(n))
        ? data.tiles
        : fresh.tiles
    // Older saves have no question history. Resume those at the first new clue.
    const answered =
      Number.isInteger(data.answered) && data.answered >= 0 && data.answered <= huntQuestions.length
        ? data.answered
        : 0
    const mirrorSolved = tiles.every((piece: number, index: number) => piece === index)
    const lights = [0, 1, 2].filter((n) => Array.isArray(data.lights) && data.lights.includes(n))
    const furthest =
      huntQuestions[answered]?.scene ?? (!mirrorSolved ? 4 : lights.length < 3 ? 5 : 6)
    const scene = Math.min(data.scene, furthest)
    const completed = huntQuestions.filter((q) => q.scene <= scene).length
    const validAnswers = Math.min(answered, completed)
    return {
      scene,
      answered: validAnswers,
      tiles: validAnswers === huntQuestions.length ? tiles : fresh.tiles,
      recovered:
        scene >= 2 && scene <= 4 && completed === validAnswers && (scene !== 4 || mirrorSolved),
      gift: data.gift === true && scene === 6,
      misses:
        scene === data.scene &&
        data.answered !== undefined &&
        Number.isSafeInteger(data.misses) &&
        data.misses >= 0
          ? data.misses
          : 0,
      lights: scene >= 5 ? lights : [],
    }
  } catch {
    return fresh
  }
}
