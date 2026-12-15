// One trial is one localized detection.
// The interference pattern is the distribution built by many independent trials.
// OpenStax College Physics 2e, §29.6 and §29.7:
// https://openstax.org/books/college-physics-2e/pages/29-6-the-wave-nature-of-matter
// https://openstax.org/books/college-physics-2e/pages/29-7-probability-the-heisenberg-uncertainty-principle

export function screenReading(trials) {
    if (!(Number.isInteger(trials) && trials >= 1)) {
        throw new Error('The trial count must be a positive integer.')
    }

    return trials === 1 ? 'one-event' : 'accumulated-pattern'
}

export function gradeScreenReading(choice, trials) {
    return choice === screenReading(trials)
}
