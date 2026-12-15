// In a eukaryotic cell, transcription happens in the nucleus.
// Translation happens later at a ribosome in the cytoplasm.
// OpenStax Biology 2e, §15.3 and §15.5:
// https://openstax.org/books/biology-2e/pages/15-3-eukaryotic-transcription
// https://openstax.org/books/biology-2e/pages/15-5-ribosomes-and-protein-synthesis

export const GENE_STAGES = [
    { id: 'transcription', place: 'nucleus' },
    { id: 'translation', place: 'cytoplasmic-ribosome' }
]

export function gradeGeneOrder(choice) {
    return choice === 'transcription-nucleus-then-ribosome'
}
