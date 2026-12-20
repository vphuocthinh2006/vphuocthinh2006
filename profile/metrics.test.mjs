import test from 'node:test'
import assert from 'node:assert/strict'
import { streaks, languages } from './metrics.mjs'

test('longest run and current run distinguish an unfinished day', () => {
  const series = counts => counts.map((n,i)=>[i,n])
  assert.deepEqual(streaks(series([3,2,1,0,4,2,0])), {best:3, start:0, end:2, current:2})
  assert.equal(streaks(series([4,0,0])).current,0)
  assert.equal(streaks(series([0,0])).best,0)
  assert.equal(streaks(series([0,1,2,3])).current,3)
})

test('100 cells with long tail, tied sizes and empty repositories', () => {
  for (const counts of [[1,1,1],[999,1],[24,20,30,10,1,1,1],[1]]) {
    const parts = languages({...counts})
    assert.equal(parts.reduce((s,p)=>s+p.pct,0),100)
    assert.ok(parts.length <= 5)
  }
  assert.deepEqual(languages({}),[])
})
