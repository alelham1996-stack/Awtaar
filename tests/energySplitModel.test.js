import assert from 'node:assert/strict'
import test from 'node:test'
import {
    gradeMissingEnergy,
    splitInput
} from '../src/energy/energySplitModel.js'

test('an 82 percent conversion leaves the rest as heat', () => {
    const split = splitInput(100, 0.82)

    assert.equal(split.useful, 82)
    assert.equal(split.heat, 18)
    assert.equal(split.useful + split.heat, 100)
    assert.equal(gradeMissingEnergy('heat'), true)
    assert.equal(gradeMissingEnergy('vanishes'), false)
})
