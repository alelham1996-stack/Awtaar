import assert from 'node:assert/strict'
import test from 'node:test'
import {
    boundaryFor,
    gradeBoundary
} from '../src/earth/geology/plateModel.js'

test('motion direction names the boundary and its landforms', () => {
    assert.deepEqual(boundaryFor('apart'), { type: 'divergent', landforms: ['ridge', 'rift'] })
    assert.deepEqual(boundaryFor('together').landforms, ['trench', 'mountains'])
    assert.deepEqual(boundaryFor('past'), { type: 'transform', landforms: ['fault'] })
    assert.equal(gradeBoundary('apart', 'divergent'), true)
    assert.equal(gradeBoundary('apart', 'convergent'), false)
})
