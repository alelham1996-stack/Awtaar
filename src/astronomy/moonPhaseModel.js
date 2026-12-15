// Phases are the sunlit portion an Earth observer sees.
// They are not Earth's shadow. A lunar eclipse is a different event.
// The northern-hemisphere view used here matches an observer in the UAE.
// Sizes and distances in the drawing are not to scale.
// NASA, Moon Phases:
// https://science.nasa.gov/moon/moon-phases/

export const PHASES = {
    0: { name: 'new', lit: 'none' },
    90: { name: 'first-quarter', lit: 'right-half' },
    180: { name: 'full', lit: 'all' },
    270: { name: 'third-quarter', lit: 'left-half' }
}

export function phaseAt(angle) {
    const phase = PHASES[angle]

    if (!phase) {
        throw new Error('Use 0, 90, 180, or 270 degrees from the Sun.')
    }

    return phase
}

export function isEarthShadow() {
    return false
}

export function gradeQuarters(choice) {
    return choice === 'right-then-left'
}

export function gradeNotEclipse(choice) {
    return choice === 'not-earth-shadow' && isEarthShadow() === false
}
