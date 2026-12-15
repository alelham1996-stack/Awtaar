// Two-source nodes on a distant screen.
// A dark fringe sits where the path difference is a half-integer wavelength.
// An extra phase at one source shifts that fringe by the same fraction of the spacing.
// OpenStax College Physics 2e, §27.3:
// https://openstax.org/books/college-physics-2e/pages/27-3-youngs-double-slit-experiment

export function fringeSpacing(wavelength, screenDistance, separation) {
    if (!(separation > 0)) {
        throw new Error('The source separation must be positive.')
    }

    return wavelength * screenDistance / separation
}

export function nodePosition({
    order = 0,
    wavelength,
    screenDistance,
    separation,
    phaseRadians = 0
}) {
    const spacing = fringeSpacing(wavelength, screenDistance, separation)
    const pathInWavelengths = (order + 0.5) - phaseRadians / (2 * Math.PI)

    return pathInWavelengths * spacing
}

export function nodeShiftForPhase(phaseRadians, spacing) {
    return -(phaseRadians / (2 * Math.PI)) * spacing
}

export function gradeNodeMovement(choice, phaseRadians) {
    if (Math.abs(phaseRadians) < 1e-12) {
        return choice === 'stays'
    }

    return choice === (phaseRadians > 0 ? 'negative' : 'positive')
}
