import assert from 'node:assert/strict'
import test from 'node:test'

import {
    elasticVelocities,
    gradeMomentumDirection,
    momentumDirection,
    totalMomentum
} from '../src/mechanics/collisionModel.js'


test(
    'elastic collision keeps the momentum sum',
    () => {

        const before =
            totalMomentum(2, 2.4, 1, -1.2)

        const afterVelocities =
            elasticVelocities(2, 2.4, 1, -1.2)

        const after =
            totalMomentum(
                2,
                afterVelocities.velocity1,
                1,
                afterVelocities.velocity2
            )

        assert.ok(Math.abs(before - after) < 1e-12)
        assert.equal(
            momentumDirection(before),
            'positive'
        )
        assert.equal(
            gradeMomentumDirection('positive', before),
            true
        )
        assert.equal(
            gradeMomentumDirection('negative', before),
            false
        )
    }
)


test(
    'equal masses exchange velocities and can cancel',
    () => {

        const swapped =
            elasticVelocities(1, 3, 1, -1)

        assert.ok(Math.abs(swapped.velocity1 + 1) < 1e-12)
        assert.ok(Math.abs(swapped.velocity2 - 3) < 1e-12)

        assert.equal(
            momentumDirection(totalMomentum(2, 1, 2, -1)),
            'none'
        )
    }
)
