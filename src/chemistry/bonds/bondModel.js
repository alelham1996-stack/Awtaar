// H2 keeps a shared electron pair. NaCl is modeled as a transferred electron and then ion attraction.
// The drawings are not molecular orbitals and do not show an electron probability density.
// OpenStax Chemistry 2e, §7.1 and §7.2:
// https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding
// https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding

export const BOND_PAIR = {
    covalent: { example: 'H2', electrons: 'shared' },
    ionic: { example: 'NaCl', electrons: 'transferred' }
}

export const DRAWING_LIMIT = 'not-a-probability-density'

export function gradeBondContrast(choice) {
    return choice === 'share-versus-transfer'
}
