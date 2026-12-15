import assert from 'node:assert/strict'
import test from 'node:test'
import {
    gradePlateau,
    heatingPoint
} from '../src/earth/water/waterStateModel.js'

test('pure ice warms, pauses at 0 C while it melts, then the liquid warms', () => {
    const cold = heatingPoint(10)
    const melting = heatingPoint(100)
    const liquid = heatingPoint(400)

    assert.equal(cold.state, 'ice')
    assert.ok(cold.temperature < 0)
    assert.equal(cold.plateau, false)
    assert.equal(melting.state, 'melting')
    assert.equal(melting.temperature, 0)
    assert.equal(melting.plateau, true)
    assert.equal(liquid.state, 'liquid')
    assert.ok(liquid.temperature > 0)
    assert.equal(gradePlateau('latent-heat'), true)
    assert.equal(gradePlateau('heat-failed'), false)
})
