import assert from 'node:assert/strict'
import test from 'node:test'
import {
    gradeNotEclipse,
    gradeQuarters,
    phaseAt
} from '../src/astronomy/moonPhaseModel.js'

test('first quarter lights the right half and a phase is not Earth shadow', () => {
    assert.equal(phaseAt(0).name, 'new')
    assert.equal(phaseAt(90).lit, 'right-half')
    assert.equal(phaseAt(180).lit, 'all')
    assert.equal(phaseAt(270).lit, 'left-half')
    assert.equal(gradeQuarters('right-then-left'), true)
    assert.equal(gradeQuarters('left-then-right'), false)
    assert.equal(gradeNotEclipse('not-earth-shadow'), true)
    assert.equal(gradeNotEclipse('earth-shadow'), false)
})
