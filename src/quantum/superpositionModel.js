// An equal superposition gives each outcome probability 1/2.
// One measurement returns one outcome. The probability describes repeated independent preparations.
// OpenStax College Physics 2e, §29.7:
// https://openstax.org/books/college-physics-2e/pages/29-7-probability-the-heisenberg-uncertainty-principle

export function outcomeProbability(amplitude) {
    return amplitude * amplitude
}

export function equalSuperposition() {
    const amplitude = 1 / Math.sqrt(2)

    return {
        up: outcomeProbability(amplitude),
        down: outcomeProbability(amplitude)
    }
}

export function gradeOneMeasurement(choice) {
    return choice === 'one-outcome'
}
