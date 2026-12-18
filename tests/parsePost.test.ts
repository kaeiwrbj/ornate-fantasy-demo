import assert from 'node:assert/strict'
import { test } from 'node:test'
import { newestFirst, parsePost } from '../src/parsePost.ts'

test('reads title, date and body, including Windows line endings', () => {
  const raw = '---\r\ntitle: "Part 1: the start"\r\ndate: 2026-12-18\r\n---\r\n\r\nhi\r\n\r\n---\r\n\r\nbye\r\n'
  assert.deepEqual(parsePost('a', raw), {
    slug: 'a',
    title: 'Part 1: the start',
    date: '2026-12-18',
    body: 'hi\r\n\r\n---\r\n\r\nbye',
  })
})

test('a file with no header still works', () => {
  assert.deepEqual(parsePost('my-post', 'just text'), { slug: 'my-post', title: 'my-post', date: '', body: 'just text' })
})

test('sorts newest first, undated last', () => {
  const posts = ['', '2025-01-02', '2026-01-01'].map((date) => ({ slug: date, title: '', date, body: '' }))
  assert.deepEqual(posts.sort(newestFirst).map((p) => p.date), ['2026-01-01', '2025-01-02', ''])
})
