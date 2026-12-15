// Teaching Hubble law: recession speed = H0 times distance.
// H0 = 70 km/s/Mpc is a round classroom value, not a measured constant.
// Every galaxy can be the reference. The drawing has no center.
// OpenStax Astronomy 2e, §26.5:
// https://openstax.org/books/astronomy-2e/pages/26-5-the-expanding-universe

export const H0_TEACHING = 70

export const TEACHING_GALAXIES = [
    { id: 'A', position: 0 },
    { id: 'B', position: 10 },
    { id: 'C', position: 30 }
]

export function recessionSpeed(distanceMpc, h0 = H0_TEACHING) {
    if (!(distanceMpc >= 0)) {
        throw new Error('Distance must be zero or positive.')
    }

    return h0 * distanceMpc
}

export function viewFrom(referenceId, galaxies = TEACHING_GALAXIES, h0 = H0_TEACHING) {
    const origin = galaxies.find(galaxy => galaxy.id === referenceId)

    if (!origin) {
        throw new Error('The reference galaxy is not in the drawing.')
    }

    return galaxies
        .filter(galaxy => galaxy.id !== referenceId)
        .map(galaxy => {
            const distance = Math.abs(galaxy.position - origin.position)

            return {
                id: galaxy.id,
                distance,
                speed: recessionSpeed(distance, h0)
            }
        })
}

export function drawingHasCenter() {
    return false
}

export function gradeCenter(choice) {
    return choice === 'no-center' && drawingHasCenter() === false
}
