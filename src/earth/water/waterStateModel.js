// One kilogram of pure ice starts at -10 C and is heated at constant pressure.
// Ice heat capacity 2.09 kJ/kg·C, fusion 334 kJ/kg, liquid water 4.18 kJ/kg·C.
// These are classroom values. During melting the temperature stays at 0 C.
// OpenStax Chemistry 2e, §10.3:
// https://openstax.org/books/chemistry-2e/pages/10-3-phase-transitions

export const ICE_START_C = -10
export const ICE_HEAT = 2.09
export const FUSION = 334
export const LIQUID_HEAT = 4.18

export function heatingPoint(heatKJ, massKg = 1) {
    if (!(heatKJ >= 0) || !(massKg > 0)) {
        throw new Error('Heat and mass must be usable.')
    }

    const warm = (0 - ICE_START_C) * ICE_HEAT * massKg
    const meltEnd = warm + FUSION * massKg

    if (heatKJ < warm) {
        return {
            state: 'ice',
            temperature: ICE_START_C + heatKJ / (ICE_HEAT * massKg),
            plateau: false
        }
    }

    if (heatKJ <= meltEnd) {
        return {
            state: 'melting',
            temperature: 0,
            plateau: true
        }
    }

    return {
        state: 'liquid',
        temperature: (heatKJ - meltEnd) / (LIQUID_HEAT * massKg),
        plateau: false
    }
}

export function gradePlateau(choice) {
    return choice === 'latent-heat'
}
