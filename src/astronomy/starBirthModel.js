// Collapse order until hydrogen fusion can start in the core.
// The later main-sequence star is outside this question.
// OpenStax Astronomy 2e, §21.1:
// https://openstax.org/books/astronomy-2e/pages/21-1-star-formation

export const COLLAPSE_UNTIL_FUSION = [
    'cloud',
    'collapse',
    'protostar',
    'fusion'
]

export function gradeCollapseOrder(choice) {
    return choice === 'cloud-collapse-protostar-fusion'
}

export function fusionComesLast(order = COLLAPSE_UNTIL_FUSION) {
    return order.at(-1) === 'fusion' && order[0] === 'cloud'
}
