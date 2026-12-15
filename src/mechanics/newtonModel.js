/*
 * Newton's second law for the mechanics scene.
 *
 * OpenStax College Physics 2e, §4.3 Newton's Second Law of Motion:
 * https://openstax.org/books/college-physics-2e/pages/4-3-newtons-second-law-of-motion-concept-of-a-system
 * a = F_net / m
 *
 * Awtaar 1.0 content plan, 15 Dec 2026, physics galaxy:
 * keep the force fixed, double the mass, and compare the
 * acceleration with friction absent.
 *
 * The scene's friction is a teaching stand-in,
 * f = coefficient * mass * 0.5.
 * The 0.5 is the scene scale already used by NewtonLawsExperiment.
 * It is not g = 9.81 m/s². At coefficient 0, a = F / m,
 * so doubling the mass halves the acceleration.
 */

export const SCENE_FRICTION_SCALE = 0.5


export function netForceAndAcceleration({
    force,
    mass,
    friction
}) {

    if (
        !(mass > 0)
    ) {

        throw new Error(
            'Mass must be positive.'
        )
    }

    const frictionForce =
        friction * mass * SCENE_FRICTION_SCALE

    const rawNet =
        force - frictionForce

    const netForce =
        rawNet > 0
            ? rawNet
            : 0

    return {
        frictionForce,
        netForce,
        acceleration: netForce / mass
    }
}


export function doubledMassComparison(
    force,
    mass
) {

    const first =
        netForceAndAcceleration({
            force,
            mass,
            friction: 0
        })

    const second =
        netForceAndAcceleration({
            force,
            mass: mass * 2,
            friction: 0
        })

    return {
        mass,
        doubledMass: mass * 2,
        first: first.acceleration,
        second: second.acceleration,
        ratio: second.acceleration === 0
            ? null
            : first.acceleration / second.acceleration
    }
}
