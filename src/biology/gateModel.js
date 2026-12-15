// The bilayer lets small nonpolar oxygen through and holds a sodium ion back.
// A protein can move the ion. The gate drawing is a symbol, not a literal door.
// OpenStax Biology 2e, §5.2:
// https://openstax.org/books/biology-2e/pages/5-2-passive-transport

export function crossesFreely(material) {
    return material === 'oxygen'
}

export function gradeSelectivity(choice) {
    return choice === 'oxygen-not-sodium'
}
