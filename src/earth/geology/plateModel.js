// Motion direction names the boundary and the landforms this model expects.
// USGS, Understanding plate motions:
// https://pubs.usgs.gov/gip/dynamic/understanding.html

export function boundaryFor(motion) {
    if (motion === 'apart') {
        return { type: 'divergent', landforms: ['ridge', 'rift'] }
    }

    if (motion === 'together') {
        return { type: 'convergent', landforms: ['trench', 'mountains'] }
    }

    if (motion === 'past') {
        return { type: 'transform', landforms: ['fault'] }
    }

    throw new Error('Motion must be apart, together, or past.')
}

export function gradeBoundary(motion, choice) {
    return choice === boundaryFor(motion).type
}
