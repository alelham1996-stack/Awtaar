import assert from 'node:assert/strict'
import test from 'node:test'
import {
    clockTimes,
    gradeTravelerClock,
    lorentzFactor
} from '../src/relativity/timeDilationModel.js'

test('at 0.8c the lab clock and the traveler clock belong to different frames', () => {
    const gamma = lorentzFactor(0.8)
    const times = clockTimes(0.8, 10)

    assert.ok(Math.abs(gamma - 1 / 0.6) < 1e-12)
    assert.ok(Math.abs(times.lab - 16.666666666666668) < 1e-9)
    assert.equal(times.traveler, 10)
    assert.ok(times.lab > times.traveler)
    assert.equal(gradeTravelerClock('traveler'), true)
    assert.equal(gradeTravelerClock('lab'), false)
})
