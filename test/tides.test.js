import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mergePredictions } from '../src/lib/noaa.js'
import { tideState } from '../src/lib/tides.js'
import { searchStations } from '../src/lib/search.js'
import { sampleTides } from '../src/lib/sample.js'

const gmt = [
  { t: '2026-12-25 01:42', v: '-1.828', type: 'L' },
  { t: '2026-12-25 09:05', v: '5.055', type: 'H' },
]
const local = [
  { t: '2026-12-24 17:42', v: '-1.828', type: 'L' },
  { t: '2026-12-25 01:05', v: '5.055', type: 'H' },
]

test('finds tides more than 6 hours apart, on the station clock', () => {
  const events = mergePredictions(gmt, local, -8)
  const state = tideState(events, (events[0].time + events[1].time) / 2)
  assert.equal(state.next.local, '2026-12-25 01:05')
  assert.equal(state.percentage, 50)
  assert.equal(state.stationNow, '2026-12-24 21:23')
})

test('has no state outside the predictions', () => {
  assert.equal(tideState([], 0), null)
})

test('searches by words and survives punctuation', () => {
  const stations = [{ id: '1', name: 'San Francisco (Golden Gate)', state: 'CA' }]
  assert.equal(searchStations('san fran', stations).length, 1)
  assert.equal(searchStations('(golden', stations).length, 1)
  assert.equal(searchStations('boston', stations).length, 0)
})

test('sample tides cover now, on the station clock', () => {
  const now = Date.parse('2026-07-01T18:00:00Z')
  const state = tideState(sampleTides('America/Los_Angeles', now), now)
  assert.equal(state.stationNow, '2026-07-01 11:00')
  assert.notEqual(state.previous.type, state.next.type)
})
