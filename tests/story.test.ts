import assert from 'node:assert/strict'
import { test } from 'node:test'
import { initial, matches, restore, swap } from '../src/progress.ts'
import { huntQuestions } from '../src/story.ts'

test('five distinct clues accept the personal memories and puzzle solutions', () => {
  const inputs = [
    ' Gushkara ',
    '02/11',
    'at Shantiniketan',
    'BLUE',
    'GSB-0211',
  ]
  assert.equal(huntQuestions.length, 5)
  assert.equal(new Set(huntQuestions.map((q) => q.prompt)).size, 5)
  inputs.forEach((answer, i) => {
    assert.ok(matches(answer, huntQuestions[i].answers))
    assert.ok(!matches('incorrect', huntQuestions[i].answers))
  })
  assert.ok(matches('2nd NOV', huntQuestions[1].answers))
  assert.ok(matches('The second of November.', huntQuestions[1].answers))
  assert.ok(matches('G S B zero two one one.', huntQuestions[4].answers))
  assert.ok(!matches(' ', ['']))
})

test('reload respects unfinished clues, picture and lights, including older saves', () => {
  for (const raw of [null, 'bad', 'null', '{"scene":99}']) assert.deepEqual(restore(raw), initial())
  const save = { ...initial(), scene: 3, answered: 3, misses: 2 }
  assert.deepEqual(restore(JSON.stringify(save)), save)
  const restoreFinal = (fields: object) =>
    restore(JSON.stringify({ ...initial(), scene: 6, recovered: true, gift: true, ...fields }))
  assert.equal(restoreFinal({ answered: undefined }).scene, 2)
  assert.equal(restoreFinal({ answered: 3 }).scene, 3)
  assert.equal(restoreFinal({ answered: 4 }).gift, false)
  assert.equal(restoreFinal({ answered: 5 }).scene, 4)
  assert.equal(restoreFinal({ answered: 5, tiles: [0, 1, 2, 3], lights: [0, 1] }).scene, 5)
  assert.equal(restoreFinal({ answered: 5, tiles: [0, 1, 2, 3], lights: [0, 1, 2] }).gift, true)
})

test('existing players keep their answers and completed gifts in the shorter hunt', () => {
  const previous = (scene: number, answered: number) => restore(JSON.stringify({
    ...initial(), scene, answered, gift: true, tiles: [0, 1, 2, 3], lights: [0, 1, 2],
  }), true)
  assert.equal(previous(2, 3).answered, 3)
  assert.equal(previous(2, 3).scene, 3)
  assert.equal(previous(4, 5).answered, 4)
  assert.equal(previous(4, 9).recovered, false)
  assert.equal(previous(6, 10).gift, true)
})

test('every piece can be placed by tapping two tiles', () => {
  let tiles = initial().tiles
  for (let i = 0; i < 4; i++) tiles = swap(tiles, i, tiles.indexOf(i))
  assert.deepEqual(tiles, [0, 1, 2, 3])
})
