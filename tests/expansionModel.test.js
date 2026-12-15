import assert from 'node:assert/strict'
import test from 'node:test'
import {
    gradeCenter,
    viewFrom
} from '../src/astronomy/expansionModel.js'

test('switching the reference galaxy leaves the drawing without a center', () => {
    const fromA = viewFrom('A')
    const fromB = viewFrom('B')

    assert.deepEqual(fromA.map(row => row.speed), [700, 2100])
    assert.deepEqual(fromB.map(row => [row.id, row.speed]), [['A', 700], ['C', 1400]])
    assert.equal(gradeCenter('no-center'), true)
    assert.equal(gradeCenter('galaxy-a'), false)
})
