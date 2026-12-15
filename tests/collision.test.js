import test from 'node:test'
import assert from 'node:assert/strict'
import { elasticVelocities, timeToContact } from '../src/mechanics/collisionMath.js'

test('equal masses exchange velocities', () => {
    assert.deepEqual(elasticVelocities(2, 2, 3, -1), [-1, 3])
})

test('elastic collisions conserve momentum and kinetic energy across slider limits', () => {
    for (const a of [0.5, 2, 5]) for (const b of [0.5, 1, 5]) {
        for (const u of [0.5, 2.4, 4]) for (const v of [-3, -1.2, -0.2]) {
            const [x, y] = elasticVelocities(a, b, u, v)
            assert.ok(Math.abs(a*x + b*y - (a*u + b*v)) < 1e-10)
            assert.ok(Math.abs(a*x*x + b*y*y - (a*u*u + b*v*v)) < 1e-10)
            assert.ok(y > x)
        }
    }
})

test('unequal speeds meet away from the origin even within a long frame', () => {
    const t = timeToContact(-3, 3, 2, -1)
    assert.equal(t, 2)
    assert.equal(-3 + 2*t, 1)
    assert.equal(3 - t, 1)
    assert.equal(timeToContact(1, 1, 2, -1), 0)
    assert.equal(timeToContact(0, 1, -1, 1), Infinity)
})
