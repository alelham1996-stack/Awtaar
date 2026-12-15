import assert from 'node:assert/strict'
import test from 'node:test'
import {
    gradeIndirect,
    webAt
} from '../src/biology/mangroveModel.js'

test('halving the mangroves halves the bird two links away', () => {
    const full = webAt(100)
    const half = webAt(50)

    assert.equal(full.crab, 50)
    assert.equal(full.bird, 20)
    assert.equal(half.crab, 25)
    assert.equal(half.bird, 10)
    assert.equal(gradeIndirect('bird-falls'), true)
    assert.equal(gradeIndirect('bird-unchanged'), false)
})
