// A three-step teaching web for a UAE grey-mangrove shore.
// Mangrove (Avicennia marina) -> crab -> wading bird.
// The numbers are relative units in the model, not a field count.
// OpenStax Biology 2e, §46.2:
// https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems

export function webAt(mangrove) {
    if (!(mangrove >= 0)) {
        throw new Error('Producer abundance must be zero or positive.')
    }

    const crab = 0.5 * mangrove

    return {
        mangrove,
        crab,
        bird: 0.4 * crab
    }
}

export function gradeIndirect(choice) {
    return choice === 'bird-falls'
}
