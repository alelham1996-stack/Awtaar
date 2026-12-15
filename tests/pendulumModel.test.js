import assert from 'node:assert/strict'
import test from 'node:test'

import {
    PLAN_TRIALS,
    advancePendulum,
    gradeConstantChoice,
    gradeMassPrediction,
    gradeTransferChoice,
    lengthForPeriodRatio,
    periodSeconds,
    reportedPeriod,
    roundTo,
    tenCycleSeconds,
    withinRelativePercent
} from '../src/mechanics/pendulum/pendulumModel.js'


test(
    'plan trials stay within 1% of the published periods',
    () => {

        PLAN_TRIALS.forEach(
            trial => {

                const period =
                    reportedPeriod(trial)

                assert.equal(
                    withinRelativePercent(
                        period,
                        trial.publishedPeriod,
                        1
                    ),
                    true,
                    trial.id
                )

                assert.equal(
                    roundTo(period, 2),
                    trial.publishedPeriod
                )
            }
        )
    }
)


test(
    'mass is absent from the period, and a quarter length halves it',
    () => {

        const light =
            periodSeconds(1, 9.81)

        const heavy =
            reportedPeriod({
                lengthMeters: 1,
                gravity: 9.81,
                massKg: 4
            })

        assert.equal(light, heavy)

        const quarter =
            periodSeconds(0.25, 9.81)

        assert.ok(
            Math.abs(quarter - light / 2) < 1e-12
        )
    }
)


test(
    'ten cycles are rounded from the exact total',
    () => {

        const exact =
            tenCycleSeconds(1, 9.81)

        assert.equal(
            roundTo(exact, 2),
            20.06
        )

        assert.notEqual(
            roundTo(exact, 2),
            roundTo(
                10 * roundTo(exact / 10, 2),
                2
            )
        )
    }
)


test(
    'doubling the Earth period needs four times the length',
    () => {

        assert.equal(
            lengthForPeriodRatio(1, 2),
            4
        )

        const base =
            periodSeconds(1, 9.81)

        const doubled =
            periodSeconds(4, 9.81)

        assert.ok(
            Math.abs(doubled / base - 2) < 1e-12
        )

        assert.equal(
            gradeTransferChoice('four-times'),
            true
        )

        assert.equal(
            gradeTransferChoice('double'),
            false
        )
    }
)


test(
    'a shorter-time mass prediction asks what stayed constant',
    () => {

        const missed =
            gradeMassPrediction('shorter')

        assert.equal(missed.correct, false)
        assert.equal(missed.revealEquation, false)
        assert.equal(missed.askWhatStayedConstant, true)
        assert.equal(
            gradeConstantChoice('length-and-gravity'),
            true
        )
        assert.equal(
            gradeMassPrediction('same').revealEquation,
            true
        )
    }
)


test(
    'playback speed does not change the period read from the clock',
    () => {

        const model =
            periodSeconds(1, 1.62)

        ;[0.5, 1, 2].forEach(
            playbackSpeed => {

                let state = {
                    lengthMeters: 1,
                    gravity: 1.62,
                    simTime: 0,
                    phase: 0,
                    wallDelta: 0,
                    playbackSpeed
                }

                for (
                    let step = 0;
                    step < 90;
                    step += 1
                ) {

                    state = {
                        ...advancePendulum({
                            ...state,
                            wallDelta: 1 / 60
                        }),
                        lengthMeters: 1,
                        gravity: 1.62,
                        playbackSpeed
                    }
                }

                assert.ok(
                    withinRelativePercent(
                        state.periodFromClock,
                        model,
                        1
                    )
                )

                assert.ok(
                    Math.abs(
                        state.periodFromClock - model
                    ) < 1e-9
                )
            }
        )
    }
)
