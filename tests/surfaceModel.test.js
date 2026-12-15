import assert from 'node:assert/strict'
import test from 'node:test'
import {
    contactShape,
    gradeContact
} from '../src/earth/water/surfaceModel.js'

test('the contact shape stays with the materials', () => {
    assert.equal(contactShape('waxed-steel'), 'beads')
    assert.equal(contactShape('clean-glass'), 'spreads')
    assert.notEqual(contactShape('waxed-steel'), contactShape('clean-glass'))
    assert.equal(gradeContact('fixed-by-materials'), true)
    assert.equal(gradeContact('weight-rewrites-it'), false)
})
