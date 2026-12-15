import assert from 'node:assert/strict'
import test from 'node:test'
import {
    SECRETORY_PATH,
    gradeSecretory
} from '../src/biology/secretoryModel.js'

test('a secreted protein leaves the rough ER for the Golgi and then the membrane', () => {
    assert.deepEqual(SECRETORY_PATH, ['rough-er', 'golgi', 'vesicle', 'membrane'])
    assert.equal(gradeSecretory('er-golgi-membrane'), true)
    assert.equal(gradeSecretory('golgi-first'), false)
})
