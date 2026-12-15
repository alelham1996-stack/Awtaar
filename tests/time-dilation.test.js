import test from 'node:test'
import assert from 'node:assert/strict'
import Experiment from '../src/relativity/TimeDilationExperiment.js'

// Use the model without constructing WebGL meshes or listening for mouse input.
for (const [speed, expected] of [[0, 10], [0.6, 8], [0.8, 6], [0.99, Math.sqrt(1.99)]]) {
    test('ten observer years at ' + speed + 'c', () => {
        const model = Object.create(Experiment.prototype)
        model.setVelocity(speed)
        model.observerTime = 0
        model.properTime = 0
        const prediction = model.travelerDuration(10)
        assert.ok(Math.abs(prediction - expected) < 1e-10)
        assert.equal(model.properTime, 0)
        for (let i = 0; i < 40; i++) model.updateClocks(0.25)
        assert.equal(model.observerTime, 10)
        assert.ok(Math.abs(model.properTime - prediction) < 1e-10)
    })
}
