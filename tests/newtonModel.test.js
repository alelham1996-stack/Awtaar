import assert from 'node:assert/strict'
import test from 'node:test'

import {
    doubledMassComparison,
    netForceAndAcceleration
} from '../src/mechanics/newtonModel.js'


test(
    'without friction, doubling the mass halves the acceleration',
    () => {

        const comparison =
            doubledMassComparison(4, 2)

        assert.equal(comparison.first, 2)
        assert.equal(comparison.second, 1)
        assert.equal(comparison.ratio, 2)
    }
)


test(
    'the scene friction matches the existing F - c m 0.5 model',
    () => {

        const moving =
            netForceAndAcceleration({
                force: 4,
                mass: 2,
                friction: 0.12
            })

        assert.equal(
            moving.frictionForce,
            0.12 * 2 * 0.5
        )
        assert.equal(
            moving.acceleration,
            (4 - moving.frictionForce) / 2
        )

        const stuck =
            netForceAndAcceleration({
                force: 0.01,
                mass: 2,
                friction: 1
            })

        assert.equal(stuck.netForce, 0)
        assert.equal(stuck.acceleration, 0)
    }
)
