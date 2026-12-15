import assert from 'node:assert/strict'
import test from 'node:test'
import {
    DNA_VIEWS,
    gradeViewSwitch
} from '../src/biology/genetics/dnaModel.js'

test('the base-pair card hides the backbone twist that the helix shows', () => {
    assert.equal(DNA_VIEWS.helix.shows, 'backbone-twist')
    assert.equal(DNA_VIEWS.pairs.hides, 'backbone-twist')
    assert.equal(DNA_VIEWS.pairs.shows, 'base-pairs')
    assert.equal(gradeViewSwitch('pairs-hide-twist'), true)
    assert.equal(gradeViewSwitch('same-picture'), false)
})
