import assert from 'node:assert/strict'
import test from 'node:test'
import {
    gradeHigherObserver,
    oppositeObservers
} from '../src/waves/dopplerModel.js'

test('opposite observers hear a higher pitch ahead of the source', () => {
    const pair = oppositeObservers({
        frequency: 400,
        waveSpeed: 340,
        sourceSpeed: 40
    })

    assert.ok(Math.abs(pair.ahead - 400 * 340 / 300) < 1e-9)
    assert.ok(Math.abs(pair.behind - 400 * 340 / 380) < 1e-9)
    assert.equal(gradeHigherObserver('ahead', pair), true)
    assert.equal(gradeHigherObserver('behind', pair), false)
    assert.ok(pair.ahead > 400)
    assert.ok(pair.behind < 400)
})
