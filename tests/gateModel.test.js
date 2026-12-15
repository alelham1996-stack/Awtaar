import assert from 'node:assert/strict'
import test from 'node:test'
import {
    crossesFreely,
    gradeSelectivity
} from '../src/biology/gateModel.js'

test('oxygen crosses the bilayer freely and a sodium ion does not', () => {
    assert.equal(crossesFreely('oxygen'), true)
    assert.equal(crossesFreely('sodium'), false)
    assert.equal(gradeSelectivity('oxygen-not-sodium'), true)
    assert.equal(gradeSelectivity('both-free'), false)
})
