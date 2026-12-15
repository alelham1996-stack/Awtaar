import assert from 'node:assert/strict'
import test from 'node:test'
import {
    SIMPLIFICATION,
    fateFor,
    gradeMassContrast
} from '../src/astronomy/starFateModel.js'

test('one solar mass and twenty solar masses do not share a remnant', () => {
    assert.equal(fateFor(1).remnant, 'white-dwarf')
    assert.equal(fateFor(20).path, 'core-collapse')
    assert.equal(fateFor(20).remnant, 'neutron-star-or-black-hole')
    assert.equal(SIMPLIFICATION, 'ignores-metallicity-and-binaries')
    assert.equal(gradeMassContrast('different-remnants'), true)
    assert.equal(gradeMassContrast('same-fate'), false)
})
