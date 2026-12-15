import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, globSync } from 'node:fs'
import { PerspectiveCamera } from 'three'
import CameraSystem from '../src/systems/CameraSystem.js'
import ar from '../src/locales/ar.js'
import en from '../src/locales/en.js'

function flatten(dict, path = '') {
    return Object.entries(dict).flatMap(([key, value]) => {
        const name = path + key
        if (typeof value === 'object') return flatten(value, name + '.')
        assert.ok(typeof value === 'string' && value.trim(), name)
        return [name]
    }).sort()
}

test('Arabic and English contain the same nonempty labels', () => {
    assert.deepEqual(flatten(ar), flatten(en))
})

test('all literal t() calls resolve to translated text', () => {
    const labels = new Set(flatten(ar))
    for (const file of globSync('src/**/*.js')) {
        for (const [, key] of readFileSync(file, 'utf8').matchAll(/\bt\(\s*['"]([\w.]+)['"]/g)) {
            assert.ok(labels.has(key), file + ': ' + key)
        }
    }
})

for (const hz of [30, 60, 120]) {
    test('camera path at ' + hz + ' Hz', () => {
        const camera = new PerspectiveCamera()
        const system = new CameraSystem(camera)
        for (let i = 0; i < hz * 10 / 3; i++) system.update(1 / hz)
        assert.ok(Math.abs(camera.position.z - 11.5) < 1e-8)
        for (let i = 0; i < hz * 4; i++) system.update(1 / hz)
        assert.equal(camera.position.z, 5)
        assert.ok(system.finished)
    })
}
