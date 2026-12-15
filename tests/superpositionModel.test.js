import assert from 'node:assert/strict'
import test from 'node:test'
import {
    equalSuperposition,
    gradeOneMeasurement
} from '../src/quantum/superpositionModel.js'

test('one measurement returns one outcome while the probability is one half', () => {
    const outcomes = equalSuperposition()

    assert.ok(Math.abs(outcomes.up - 0.5) < 1e-12)
    assert.ok(Math.abs(outcomes.down - 0.5) < 1e-12)
    assert.equal(gradeOneMeasurement('one-outcome'), true)
    assert.equal(gradeOneMeasurement('both'), false)
    assert.equal(gradeOneMeasurement('probability-on-the-meter'), false)
})
