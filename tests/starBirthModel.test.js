import assert from 'node:assert/strict'
import test from 'node:test'
import {
    COLLAPSE_UNTIL_FUSION,
    fusionComesLast,
    gradeCollapseOrder
} from '../src/astronomy/starBirthModel.js'

test('fusion is the last collapse stage, after the cloud, collapse, and protostar', () => {
    assert.deepEqual(COLLAPSE_UNTIL_FUSION, ['cloud', 'collapse', 'protostar', 'fusion'])
    assert.equal(fusionComesLast(), true)
    assert.equal(fusionComesLast(['fusion', 'cloud']), false)
    assert.equal(gradeCollapseOrder('cloud-collapse-protostar-fusion'), true)
    assert.equal(gradeCollapseOrder('fusion-first'), false)
})
