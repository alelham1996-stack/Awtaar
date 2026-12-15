/*
 * One-dimensional collision.
 *
 * OpenStax College Physics 2e, §8.3 Conservation of Momentum:
 * https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum
 * With no external force, p = m1 v1 + m2 v2 is the same
 * before and after.
 *
 * Elastic final velocities, OpenStax College Physics 2e §8.4:
 * https://openstax.org/books/college-physics-2e/pages/8-4-elastic-collisions-in-one-dimension
 *
 * Awtaar 1.0 content plan, 15 Dec 2026, physics galaxy:
 * ask for the direction of the motion, then show the
 * momentum sum before and after.
 *
 * Positive velocity is the positive direction on the line.
 */

export function totalMomentum(
    mass1,
    velocity1,
    mass2,
    velocity2
) {

    return (
        mass1 * velocity1 +
        mass2 * velocity2
    )
}


export function elasticVelocities(
    mass1,
    velocity1,
    mass2,
    velocity2
) {

    const totalMass =
        mass1 + mass2

    if (
        !(totalMass > 0)
    ) {

        throw new Error(
            'Masses must be positive.'
        )
    }

    return {
        velocity1: (
            (mass1 - mass2) * velocity1 +
            2 * mass2 * velocity2
        ) / totalMass,

        velocity2: (
            2 * mass1 * velocity1 +
            (mass2 - mass1) * velocity2
        ) / totalMass
    }
}


export function momentumDirection(
    momentum
) {

    if (
        Math.abs(momentum) < 1e-9
    ) {

        return 'none'
    }

    return momentum > 0
        ? 'positive'
        : 'negative'
}


export function gradeMomentumDirection(
    choice,
    momentum
) {

    return choice === momentumDirection(momentum)
}
