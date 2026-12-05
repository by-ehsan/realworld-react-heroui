/// <reference types="node" />

import assert from 'node:assert/strict'
import { test } from 'node:test'
import { formatDate } from '../src/utility/date.ts'

test('formatDate formats valid dates using UTC', () => {
  assert.equal(formatDate('2026-12-05T23:30:00-03:00'), '6 Dec 2026')
})

test('formatDate returns an empty string for invalid dates', () => {
  assert.equal(formatDate('not-a-date'), '')
})
