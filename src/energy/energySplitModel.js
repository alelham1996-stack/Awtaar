// One input splits into useful output and heat. Nothing in this accounting is stored or lost.
// OpenStax College Physics 2e, §7.6:
// https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy

export function splitInput(input, usefulFraction) {
    if (!(input >= 0)) {
        throw new Error('Input energy must be zero or positive.')
    }

    if (!(usefulFraction >= 0 && usefulFraction <= 1)) {
        throw new Error('The useful fraction must stay between 0 and 1.')
    }

    const useful = input * usefulFraction

    return {
        useful,
        heat: input - useful
    }
}

export function gradeMissingEnergy(choice) {
    return choice === 'heat'
}
