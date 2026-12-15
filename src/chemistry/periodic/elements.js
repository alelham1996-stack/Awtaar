/*
 * Educational sample of the first 18 elements.
 *
 * Awtaar 1.0 content plan, 15 Dec 2026, production model 2:
 * bilingual names, symbols, atomic numbers, and table positions.
 * Symbols are Latin and are rendered left to right.
 *
 * Science references:
 *   OpenStax Chemistry 2e, §2.3 Atomic Structure and Symbolism
 *   https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism
 *   OpenStax Chemistry 2e, §2.5 The Periodic Table
 *   https://openstax.org/books/chemistry-2e/pages/2-5-the-periodic-table
 *   IUPAC groups, and CIAAW standard atomic weights (2024 table):
 *   https://ciaaw.org/atomic-weights.htm
 *   Where CIAAW gives an interval, the value shown is a conventional
 *   figure inside that interval. It is not a new measurement.
 *
 * relativeAtomicMass is the weighted-mean standard atomic weight.
 * abundantMassNumber is the mass number of one common isotope
 * (protons + neutrons). They are not the same quantity.
 * Electron shells [2, 8, 8] are a simplification for these 18
 * elements and are not an orbital model.
 */

export const SHELL_CAPACITIES = [2, 8, 8]


/*
 * CIAAW standard atomic weights, 2024 definitive table.
 * A pair is an interval for normal materials. A number is
 * the standard atomic weight.
 * https://ciaaw.org/atomic-weights.htm
 */
export const CIAAW_2024 = {
    1: [1.00784, 1.00811],
    2: 4.002602,
    3: [6.938, 6.997],
    4: 9.0121831,
    5: [10.806, 10.821],
    6: [12.0096, 12.0116],
    7: [14.00643, 14.00728],
    8: [15.99903, 15.99977],
    9: 18.998403162,
    10: 20.1797,
    11: 22.98976928,
    12: [24.304, 24.307],
    13: 26.9815384,
    14: [28.084, 28.086],
    15: 30.973761998,
    16: [32.059, 32.076],
    17: [35.446, 35.457],
    18: [39.792, 39.963]
}


export function matchesCiaaw(
    z,
    value
) {

    const reference =
        CIAAW_2024[z]

    if (
        Array.isArray(reference)
    ) {

        return (
            value >= reference[0] &&
            value <= reference[1]
        )
    }

    return Math.abs(value - reference) < 0.001
}


/*
 * Text names for the colours on the table.
 * A colour alone is not the category.
 */
export const CATEGORY_LABELS = {
    nonmetal: {
        ar: 'لافلز',
        en: 'Nonmetal'
    },
    noble: {
        ar: 'غاز نبيل',
        en: 'Noble gas'
    },
    alkali: {
        ar: 'فلز قلوي',
        en: 'Alkali metal'
    },
    alkaline: {
        ar: 'فلز قلوي ترابي',
        en: 'Alkaline earth metal'
    },
    metalloid: {
        ar: 'شبه فلز',
        en: 'Metalloid'
    },
    postTransition: {
        ar: 'فلز بعد انتقالي',
        en: 'Post-transition metal'
    }
}


export const ELEMENTS = [
    {
        z: 1,
        symbol: 'H',
        nameAr: 'هيدروجين',
        nameEn: 'Hydrogen',
        period: 1,
        group: 1,
        category: 'nonmetal',
        relativeAtomicMass: 1.008,
        abundantMassNumber: 1
    },
    {
        z: 2,
        symbol: 'He',
        nameAr: 'هيليوم',
        nameEn: 'Helium',
        period: 1,
        group: 18,
        category: 'noble',
        relativeAtomicMass: 4.0026,
        abundantMassNumber: 4
    },
    {
        z: 3,
        symbol: 'Li',
        nameAr: 'ليثيوم',
        nameEn: 'Lithium',
        period: 2,
        group: 1,
        category: 'alkali',
        relativeAtomicMass: 6.94,
        abundantMassNumber: 7
    },
    {
        z: 4,
        symbol: 'Be',
        nameAr: 'بيريليوم',
        nameEn: 'Beryllium',
        period: 2,
        group: 2,
        category: 'alkaline',
        relativeAtomicMass: 9.0122,
        abundantMassNumber: 9
    },
    {
        z: 5,
        symbol: 'B',
        nameAr: 'بورون',
        nameEn: 'Boron',
        period: 2,
        group: 13,
        category: 'metalloid',
        relativeAtomicMass: 10.81,
        abundantMassNumber: 11
    },
    {
        z: 6,
        symbol: 'C',
        nameAr: 'كربون',
        nameEn: 'Carbon',
        period: 2,
        group: 14,
        category: 'nonmetal',
        relativeAtomicMass: 12.011,
        abundantMassNumber: 12
    },
    {
        z: 7,
        symbol: 'N',
        nameAr: 'نيتروجين',
        nameEn: 'Nitrogen',
        period: 2,
        group: 15,
        category: 'nonmetal',
        relativeAtomicMass: 14.007,
        abundantMassNumber: 14
    },
    {
        z: 8,
        symbol: 'O',
        nameAr: 'أكسجين',
        nameEn: 'Oxygen',
        period: 2,
        group: 16,
        category: 'nonmetal',
        relativeAtomicMass: 15.9994,
        abundantMassNumber: 16
    },
    {
        z: 9,
        symbol: 'F',
        nameAr: 'فلور',
        nameEn: 'Fluorine',
        period: 2,
        group: 17,
        category: 'nonmetal',
        relativeAtomicMass: 18.998,
        abundantMassNumber: 19
    },
    {
        z: 10,
        symbol: 'Ne',
        nameAr: 'نيون',
        nameEn: 'Neon',
        period: 2,
        group: 18,
        category: 'noble',
        relativeAtomicMass: 20.180,
        abundantMassNumber: 20
    },
    {
        z: 11,
        symbol: 'Na',
        nameAr: 'صوديوم',
        nameEn: 'Sodium',
        period: 3,
        group: 1,
        category: 'alkali',
        relativeAtomicMass: 22.990,
        abundantMassNumber: 23
    },
    {
        z: 12,
        symbol: 'Mg',
        nameAr: 'مغنيسيوم',
        nameEn: 'Magnesium',
        period: 3,
        group: 2,
        category: 'alkaline',
        relativeAtomicMass: 24.305,
        abundantMassNumber: 24
    },
    {
        z: 13,
        symbol: 'Al',
        nameAr: 'ألومنيوم',
        nameEn: 'Aluminium',
        period: 3,
        group: 13,
        category: 'postTransition',
        relativeAtomicMass: 26.982,
        abundantMassNumber: 27
    },
    {
        z: 14,
        symbol: 'Si',
        nameAr: 'سيليكون',
        nameEn: 'Silicon',
        period: 3,
        group: 14,
        category: 'metalloid',
        relativeAtomicMass: 28.085,
        abundantMassNumber: 28
    },
    {
        z: 15,
        symbol: 'P',
        nameAr: 'فوسفور',
        nameEn: 'Phosphorus',
        period: 3,
        group: 15,
        category: 'nonmetal',
        relativeAtomicMass: 30.974,
        abundantMassNumber: 31
    },
    {
        z: 16,
        symbol: 'S',
        nameAr: 'كبريت',
        nameEn: 'Sulfur',
        period: 3,
        group: 16,
        category: 'nonmetal',
        relativeAtomicMass: 32.06,
        abundantMassNumber: 32
    },
    {
        z: 17,
        symbol: 'Cl',
        nameAr: 'كلور',
        nameEn: 'Chlorine',
        period: 3,
        group: 17,
        category: 'nonmetal',
        relativeAtomicMass: 35.45,
        abundantMassNumber: 35
    },
    {
        z: 18,
        symbol: 'Ar',
        nameAr: 'آرجون',
        nameEn: 'Argon',
        period: 3,
        group: 18,
        category: 'noble',
        relativeAtomicMass: 39.95,
        abundantMassNumber: 40
    }
]


export function shellCounts(
    electrons
) {

    const shells = []

    let remaining =
        Math.max(0, electrons)

    SHELL_CAPACITIES.forEach(
        cap => {

            const count =
                Math.min(cap, remaining)

            shells.push(count)

            remaining -= count
        }
    )

    return {
        shells,
        overflow: remaining
    }
}
