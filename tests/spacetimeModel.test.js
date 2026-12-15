import assert from 'node:assert/strict'
import test from 'node:test'
import {
    SHEET,
    gradeSheetMeaning
} from '../src/relativity/spacetimeModel.js'

test('the curved sheet stands for a spatial slice and hides two kinds of dimension', () => {
    assert.equal(SHEET.represents, 'spatial-slice')
    assert.deepEqual(SHEET.hidden, ['time', 'one-spatial-dimension'])
    assert.equal(gradeSheetMeaning('hidden-dimensions'), true)
    assert.equal(gradeSheetMeaning('literal-space'), false)
})
