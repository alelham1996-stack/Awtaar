// The contact shape belongs to the liquid-solid pair.
// Waxed steel beads water. Clean glass lets water spread. Weight does not rewrite that shape.
// OpenStax College Physics 2e, §11.8:
// https://openstax.org/books/college-physics-2e/pages/11-8-cohesion-and-adhesion-in-liquids-surface-tension-and-capillary-action

export function contactShape(material) {
    if (material === 'waxed-steel') {
        return 'beads'
    }

    if (material === 'clean-glass') {
        return 'spreads'
    }

    throw new Error('That material is not in the model.')
}

export function gradeContact(choice) {
    return choice === 'fixed-by-materials'
}
