import assert from 'node:assert/strict'
import test from 'node:test'
import {
    fringeSpacing,
    gradeNodeMovement,
    nodePosition,
    nodeShiftForPhase
} from '../src/waves/interferenceModel.js'

const wavelength = 500e-9
const screenDistance = 2
const separation = 0.001

test('a marked node moves by half a fringe when the phase changes by pi', () => {
    const spacing = fringeSpacing(wavelength, screenDistance, separation)
    const before = nodePosition({
        wavelength,
        screenDistance,
        separation,
        phaseRadians: 0
    })
    const after = nodePosition({
        wavelength,
        screenDistance,
        separation,
        phaseRadians: Math.PI
    })

    assert.equal(spacing, 0.001)
    assert.equal(before, 0.0005)
    assert.equal(after, 0)
    assert.ok(Math.abs(after - before - nodeShiftForPhase(Math.PI, spacing)) < 1e-12)
    assert.equal(gradeNodeMovement('negative', Math.PI), true)
    assert.equal(gradeNodeMovement('stays', Math.PI), false)
})
