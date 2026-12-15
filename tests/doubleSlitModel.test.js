import assert from 'node:assert/strict'
import test from 'node:test'
import {
    gradeScreenReading,
    screenReading
} from '../src/quantum/doubleSlitModel.js'

test('one detection is a single event and many detections build the pattern', () => {
    assert.equal(screenReading(1), 'one-event')
    assert.equal(screenReading(1000), 'accumulated-pattern')
    assert.equal(gradeScreenReading('one-event', 1), true)
    assert.equal(gradeScreenReading('accumulated-pattern', 1), false)
    assert.equal(gradeScreenReading('split', 1), false)
    assert.equal(gradeScreenReading('accumulated-pattern', 1000), true)
})
