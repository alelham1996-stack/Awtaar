import assert from 'node:assert/strict'
import test from 'node:test'
import {
    gradeTransferRole,
    stageRole
} from '../src/energy/energyTransferModel.js'

test('each circuit stage names a source, a path, and a receiver', () => {
    assert.equal(stageRole(0, 'source'), 'battery')
    assert.equal(stageRole(0, 'path'), 'wires')
    assert.equal(stageRole(0, 'receiver'), 'lamp')
    assert.equal(gradeTransferRole(0, 'wires'), true)
    assert.equal(gradeTransferRole(0, 'room'), false)

    assert.equal(stageRole(1, 'source'), 'lamp')
    assert.equal(stageRole(1, 'receiver'), 'room')
    assert.equal(gradeTransferRole(1, 'room'), true)
    assert.equal(gradeTransferRole(1, 'battery'), false)
})
