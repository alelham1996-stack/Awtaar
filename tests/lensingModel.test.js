import assert from 'node:assert/strict'
import test from 'node:test'
import {
    gradeAlignment,
    imageClass
} from '../src/astronomy/lensingModel.js'

test('moving the source off the line changes a ring into arcs and then a weak image', () => {
    assert.equal(imageClass(0), 'ring')
    assert.equal(imageClass(0.2), 'arcs')
    assert.equal(imageClass(0.8), 'weak')
    assert.equal(gradeAlignment('ring'), true)
    assert.equal(gradeAlignment('arcs'), false)
})
