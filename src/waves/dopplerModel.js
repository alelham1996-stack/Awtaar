// Two stationary observers on opposite sides of one moving source.
// The observer the source approaches hears the higher frequency.
// OpenStax College Physics 2e, §17.4:
// https://openstax.org/books/college-physics-2e/pages/17-4-doppler-effect-and-sonic-booms

export function observedFrequency({
    frequency,
    waveSpeed,
    sourceSpeed,
    towardObserver
}) {
    if (!(waveSpeed > Math.abs(sourceSpeed))) {
        throw new Error('The source must stay slower than the wave.')
    }

    const denominator = towardObserver
        ? waveSpeed - sourceSpeed
        : waveSpeed + sourceSpeed

    return frequency * waveSpeed / denominator
}

export function oppositeObservers(input) {
    return {
        ahead: observedFrequency({ ...input, towardObserver: true }),
        behind: observedFrequency({ ...input, towardObserver: false })
    }
}

export function higherObserver(pair) {
    if (Math.abs(pair.ahead - pair.behind) < 1e-9) {
        return 'same'
    }

    return pair.ahead > pair.behind ? 'ahead' : 'behind'
}

export function gradeHigherObserver(choice, pair) {
    return choice === higherObserver(pair)
}
