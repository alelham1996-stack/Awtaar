/*
 * Pendulum in different worlds — small-angle model.
 *
 * Production card (Awtaar 1.0 content plan, 15 Dec 2026, model 1):
 *   T ≈ 2π√(L/g) for a small angle.
 *   g = 9.81 m/s² on Earth and 1.62 m/s² on the Moon.
 *   Release angle 5°, friction and string mass neglected.
 *   Compute ten cycles before rounding.
 *   Published periods (rounded to 0.01 s): 2.01, 2.01, 1.00, 4.94.
 *   Acceptance: model stays within 1% of those figures, and the
 *   reported period does not change with playback speed.
 *
 * Science reference:
 *   OpenStax College Physics 2e, §16.4 The Simple Pendulum.
 *   https://openstax.org/books/college-physics-2e/pages/16-4-pendulum
 * Inquiry shape (not the numbers): PhET Pendulum Lab, NGSS practice
 * of developing and using models.
 * Motion control: W3C WCAG 2.2 — pause non-essential motion
 * (Understanding SC 2.2.2 and 2.3.3).
 */

export const EARTH_GRAVITY = 9.81

export const MOON_GRAVITY = 1.62

export const RELEASE_ANGLE_DEG = 5

export const GRAVITY = {
    earth: EARTH_GRAVITY,
    moon: MOON_GRAVITY
}


/*
 * Published single-period figures from the content plan.
 * Mass is recorded only to show that it is not in the relation.
 */
export const PLAN_TRIALS = [
    {
        id: 'earth-1m',
        lengthMeters: 1,
        gravity: EARTH_GRAVITY,
        massKg: 1,
        publishedPeriod: 2.01
    },
    {
        id: 'double-mass',
        lengthMeters: 1,
        gravity: EARTH_GRAVITY,
        massKg: 2,
        publishedPeriod: 2.01
    },
    {
        id: 'quarter-length',
        lengthMeters: 0.25,
        gravity: EARTH_GRAVITY,
        massKg: 1,
        publishedPeriod: 1.00
    },
    {
        id: 'moon-1m',
        lengthMeters: 1,
        gravity: MOON_GRAVITY,
        massKg: 1,
        publishedPeriod: 4.94
    }
]


export function periodSeconds(
    lengthMeters,
    gravity
) {

    if (
        !(lengthMeters > 0) ||
        !(gravity > 0)
    ) {

        throw new Error(
            'Length and gravity must be positive.'
        )
    }

    return (
        2 *
        Math.PI *
        Math.sqrt(
            lengthMeters / gravity
        )
    )
}


/*
 * Ten cycles are accumulated from the exact period,
 * then rounded. 10 × round(T, 2) is a different number.
 */
export function tenCycleSeconds(
    lengthMeters,
    gravity
) {

    return (
        10 *
        periodSeconds(
            lengthMeters,
            gravity
        )
    )
}


export function roundTo(
    value,
    digits
) {

    const factor =
        10 ** digits

    return (
        Math.round(
            (value + Number.EPSILON) * factor
        ) / factor
    )
}


export function reportedPeriod(
    state
) {

    return periodSeconds(
        state.lengthMeters,
        state.gravity
    )
}


export function withinRelativePercent(
    actual,
    reference,
    percent = 1
) {

    if (
        reference === 0
    ) {

        return actual === 0
    }

    return (
        Math.abs(actual - reference) /
            Math.abs(reference)
    ) <= percent / 100
}


/*
 * Doubling the period at the same g requires four times the length,
 * because T scales with √L.
 */
export function lengthForPeriodRatio(
    baseLength,
    ratio
) {

    if (
        !(baseLength > 0) ||
        !(ratio > 0)
    ) {

        throw new Error(
            'Length and ratio must be positive.'
        )
    }

    return baseLength * ratio * ratio
}


export function gradeMassPrediction(
    choice
) {

    const correct =
        choice === 'same'

    return {
        correct,
        revealEquation: correct,
        askWhatStayedConstant: !correct
    }
}


export function gradeConstantChoice(
    choice
) {

    return choice === 'length-and-gravity'
}


export function gradeTransferChoice(
    choice
) {

    return choice === 'four-times'
}


/*
 * Playback speed changes how fast the picture moves.
 * The clock used for the period is simulation time per cycle,
 * which stays equal to T.
 */
export function advancePendulum({
    lengthMeters,
    gravity,
    simTime = 0,
    phase = 0,
    wallDelta,
    playbackSpeed = 1
}) {

    const modelPeriod =
        periodSeconds(
            lengthMeters,
            gravity
        )

    const omega =
        (2 * Math.PI) / modelPeriod

    const speed =
        playbackSpeed > 0
            ? playbackSpeed
            : 0

    const simDelta =
        wallDelta * speed

    const nextPhase =
        phase + omega * simDelta

    const nextSim =
        simTime + simDelta

    const cycles =
        nextPhase / (2 * Math.PI)

    const periodFromClock =
        cycles === 0
            ? modelPeriod
            : nextSim / cycles

    return {
        simTime: nextSim,
        phase: nextPhase,
        modelPeriod,
        periodFromClock
    }
}
