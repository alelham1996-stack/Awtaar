// One raindrop, two paths. Only the second enters groundwater.
// NASA Earth Observatory, The Water Cycle:
// https://earthobservatory.nasa.gov/features/Water

export const DROP_PATHS = {
    runoff: ['rain', 'surface', 'river', 'ocean'],
    ground: ['rain', 'soil', 'groundwater']
}

export function entersGroundwater(path) {
    return path.includes('groundwater')
}

export function gradeDropPath(choice) {
    return choice === 'ground' && entersGroundwater(DROP_PATHS.ground) && !entersGroundwater(DROP_PATHS.runoff)
}
