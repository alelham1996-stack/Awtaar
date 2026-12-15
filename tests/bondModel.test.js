import assert from 'node:assert/strict'
import test from 'node:test'
import {
    BOND_PAIR,
    DRAWING_LIMIT,
    gradeBondContrast
} from '../src/chemistry/bonds/bondModel.js'

test('H2 shares electrons and NaCl is drawn as a transfer, with a drawing limit', () => {
    assert.equal(BOND_PAIR.covalent.electrons, 'shared')
    assert.equal(BOND_PAIR.ionic.electrons, 'transferred')
    assert.equal(DRAWING_LIMIT, 'not-a-probability-density')
    assert.equal(gradeBondContrast('share-versus-transfer'), true)
    assert.equal(gradeBondContrast('same-picture'), false)
})
