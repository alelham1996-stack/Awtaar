// A source, a lens, and an observer.
// Perfect alignment makes a ring. A small offset makes arcs. A large offset leaves a weak distortion.
// Light deflection by mass: OpenStax Astronomy 2e, §24.3.
// https://openstax.org/books/astronomy-2e/pages/24-3-tests-of-general-relativity
// The ring, arc, and weak classes are this experiment's alignment model.

export function imageClass(offset) {
    const value = Math.abs(offset)

    if (!(value <= 1)) {
        throw new Error('Alignment offset must stay between 0 and 1.')
    }

    if (value < 0.02) {
        return 'ring'
    }

    if (value < 0.35) {
        return 'arcs'
    }

    return 'weak'
}

export function gradeAlignment(choice) {
    return choice === 'ring'
}
