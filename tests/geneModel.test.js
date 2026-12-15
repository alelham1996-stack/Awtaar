import assert from 'node:assert/strict'
import test from 'node:test'
import {
    GENE_STAGES,
    gradeGeneOrder
} from '../src/biology/genetics/geneModel.js'

test('eukaryotic transcription is in the nucleus and translation is later at a ribosome', () => {
    assert.equal(GENE_STAGES[0].place, 'nucleus')
    assert.equal(GENE_STAGES[1].place, 'cytoplasmic-ribosome')
    assert.equal(gradeGeneOrder('transcription-nucleus-then-ribosome'), true)
    assert.equal(gradeGeneOrder('translation-first'), false)
})
