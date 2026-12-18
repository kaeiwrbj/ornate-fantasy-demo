import assert from 'node:assert/strict'
import { test } from 'node:test'
import { angle, hang, swing } from '../src/pendulum.ts'

test('hangs still until the hinge moves, then trails behind, swings past centre and settles', () => {
  const still = { x: 100, y: 100 }
  let p = hang(still)
  for (let i = 0; i < 120; i++) p = swing(p, still)
  assert.ok(Math.abs(angle(p, still)) < 1e-9)

  // hinge jerks right: the blade trails to the left, which is a clockwise (positive) turn
  let hinge = still
  for (let i = 0; i < 12; i++) p = swing(p, (hinge = { x: hinge.x + 20, y: hinge.y }))
  assert.ok(angle(p, hinge) > 0.2)

  let lowest = 0
  for (let i = 0; i < 120; i++) lowest = Math.min(lowest, angle((p = swing(p, hinge)), hinge))
  assert.ok(lowest < -0.1)

  for (let i = 0; i < 1200; i++) p = swing(p, hinge)
  assert.ok(Math.abs(angle(p, hinge)) < 0.01)
})
