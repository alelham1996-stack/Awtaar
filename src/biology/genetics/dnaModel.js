// The helix shows the sugar-phosphate twist. The base-pair card shows A-T and C-G and hides that twist.
// Both are the same molecule. The card is a simplification.
// OpenStax Biology 2e, §3.5:
// https://openstax.org/books/biology-2e/pages/3-5-nucleic-acids

export const DNA_VIEWS = {
    helix: { shows: 'backbone-twist', hides: 'flat-letters' },
    pairs: { shows: 'base-pairs', hides: 'backbone-twist' }
}

export function gradeViewSwitch(choice) {
    return choice === 'pairs-hide-twist'
}
