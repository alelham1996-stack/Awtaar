// The traveler's clock measures proper time between events on the traveler's worldline.
// The lab clock measures the larger coordinate time for those same two events.
// OpenStax College Physics 2e, §28.2:
// https://openstax.org/books/college-physics-2e/pages/28-2-simultaneity-and-time-dilation

export function lorentzFactor(speedFraction) {
    if (!(speedFraction >= 0 && speedFraction < 1)) {
        throw new Error('Speed must be a fraction of light speed below 1.')
    }

    return 1 / Math.sqrt(1 - speedFraction * speedFraction)
}

export function clockTimes(speedFraction, travelerSeconds) {
    return {
        traveler: travelerSeconds,
        lab: lorentzFactor(speedFraction) * travelerSeconds
    }
}

export function gradeTravelerClock(choice) {
    return choice === 'traveler'
}
