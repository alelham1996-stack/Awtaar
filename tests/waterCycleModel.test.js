import assert from 'node:assert/strict'
import test from 'node:test'
import {
    DROP_PATHS,
    entersGroundwater,
    gradeDropPath
} from '../src/earth/water/waterCycleModel.js'

test('one raindrop path reaches the ocean and the other enters groundwater', () => {
    assert.equal(entersGroundwater(DROP_PATHS.runoff), false)
    assert.equal(entersGroundwater(DROP_PATHS.ground), true)
    assert.equal(DROP_PATHS.runoff.at(-1), 'ocean')
    assert.equal(gradeDropPath('ground'), true)
    assert.equal(gradeDropPath('runoff'), false)
})
