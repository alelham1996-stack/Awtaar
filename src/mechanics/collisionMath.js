// One-dimensional elastic impact, with body 1 approaching from the left.
export function elasticVelocities(m1, m2, u1, u2) {
    const impulse = 2 * m1 * m2 * (u1 - u2) / (m1 + m2)
    return [u1 - impulse / m1, u2 + impulse / m2]
}

export function timeToContact(leftEdge, rightEdge, u1, u2) {
    if (u1 <= u2) return Infinity
    return Math.max(0, rightEdge - leftEdge) / (u1 - u2)
}
