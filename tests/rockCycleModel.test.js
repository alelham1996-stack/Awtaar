import assert from 'node:assert/strict'
import test from 'node:test'
import {
    SANDSTONE_PATHS,
    gradeSharedRock,
    pathsEndTogether
} from '../src/earth/geology/rockCycleModel.js'

test('granite and schist can both end as sandstone', () => {
    assert.equal(pathsEndTogether(), true)
    assert.notEqual(SANDSTONE_PATHS[0][0], SANDSTONE_PATHS[1][0])
    assert.equal(gradeSharedRock('same-sandstone'), true)
    assert.equal(gradeSharedRock('must-differ'), false)
})
