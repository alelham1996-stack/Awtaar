// Two weathering paths can end as the same sedimentary rock.
// Granite and schist can both become sediment, then sandstone.
// National Geographic Education, The rock cycle:
// https://education.nationalgeographic.org/resource/rock-cycle/

export const SANDSTONE_PATHS = [
    ['granite', 'sediment', 'sandstone'],
    ['schist', 'sediment', 'sandstone']
]

export function pathsEndTogether(paths = SANDSTONE_PATHS) {
    const ending = paths[0]?.at(-1)

    return Boolean(ending) && paths.every(path => path.at(-1) === ending)
}

export function gradeSharedRock(choice) {
    return choice === 'same-sandstone' && pathsEndTogether()
}
