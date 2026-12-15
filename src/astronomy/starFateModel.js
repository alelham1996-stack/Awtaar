// Two initial masses, one approximate boundary.
// Below about 8 solar masses the remnant in this model is a white dwarf.
// Above it the model only says the core collapses; the remnant can be a neutron star or a black hole.
// Metallicity and mass transfer in binaries are left out.
// OpenStax Astronomy 2e, §22.5 and §23.1:
// https://openstax.org/books/astronomy-2e/pages/22-5-the-evolution-of-more-massive-stars
// https://openstax.org/books/astronomy-2e/pages/23-1-the-death-of-low-mass-stars

export const MASS_BOUNDARY_SOLAR = 8

export function fateFor(solarMasses) {
    if (!(solarMasses > 0)) {
        throw new Error('The initial mass must be positive.')
    }

    if (solarMasses < MASS_BOUNDARY_SOLAR) {
        return {
            path: 'white-dwarf',
            remnant: 'white-dwarf'
        }
    }

    return {
        path: 'core-collapse',
        remnant: 'neutron-star-or-black-hole'
    }
}

export const SIMPLIFICATION = 'ignores-metallicity-and-binaries'

export function gradeMassContrast(choice) {
    return choice === 'different-remnants'
}
