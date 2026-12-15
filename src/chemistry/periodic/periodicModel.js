/*
 * Identity, mass number, and charge for the first 18 elements.
 *
 * Awtaar 1.0 content plan, 15 Dec 2026, production model 2.
 * The place in the table follows the proton count (atomic number).
 * Neutrons change the mass number and leave period and group fixed.
 * A hypothetical added electron changes charge by −1 and leaves
 * the element unchanged.
 *
 * References: see elements.js (OpenStax Chemistry 2e §2.3 and §2.5).
 */

import {
    ELEMENTS
} from './elements.js'


export const OXYGEN_SAMPLE = {
    protons: 8,
    neutrons: 8,
    electrons: 8
}


export const CARBON_12 = {
    protons: 6,
    neutrons: 6,
    electrons: 6
}


export const CARBON_14 = {
    protons: 6,
    neutrons: 8,
    electrons: 6
}


const COMPACT_COLUMNS = {
    1: 0,
    2: 1,
    13: 2,
    14: 3,
    15: 4,
    16: 5,
    17: 6,
    18: 7
}


export function elementByZ(
    z
) {

    return (
        ELEMENTS.find(
            element => element.z === z
        ) || null
    )
}


export function elementBySymbol(
    symbol
) {

    return (
        ELEMENTS.find(
            element => element.symbol === symbol
        ) || null
    )
}


export function massNumber(
    atom
) {

    return atom.protons + atom.neutrons
}


/*
 * Charge in units of e: protons minus electrons.
 * One added electron changes it by −1.
 */
export function charge(
    atom
) {

    return atom.protons - atom.electrons
}


export function describeAtom(
    atom
) {

    const element =
        elementByZ(atom.protons)

    if (
        !element
    ) {

        throw new Error(
            'Proton count is outside the first 18 elements.'
        )
    }

    return {
        element,
        massNumber: massNumber(atom),
        charge: charge(atom),
        period: element.period,
        group: element.group
    }
}


export function addNeutron(
    atom
) {

    return {
        ...atom,
        neutrons: atom.neutrons + 1
    }
}


export function neutronDelta(atom) {

    const before = describeAtom(atom)
    const after = describeAtom(addNeutron(atom))

    return {
        identityStayed: before.element.z === after.element.z,
        symbol: before.element.symbol,
        massBefore: before.massNumber,
        massAfter: after.massNumber,
        chargeStayed: before.charge === after.charge
    }
}


export function gradeNeutronDelta(choice) {

    return choice === 'mass-only'
}


export function addElectron(
    atom
) {

    return {
        ...atom,
        electrons: atom.electrons + 1
    }
}


export function periodAndGroupHold(
    before,
    after
) {

    const first =
        describeAtom(before)

    const second =
        describeAtom(after)

    return (
        first.element.z === second.element.z &&
        first.period === second.period &&
        first.group === second.group &&
        second.massNumber === first.massNumber + 1
    )
}


/*
 * Choosing the element whose atomic number matches the electron
 * count, when that count is not the proton count, is the planned
 * error. The response is to hide the electron cloud and ask which
 * number fixes the place in the table.
 */
export function gradeElementChoice(
    atom,
    chosenZ
) {

    if (
        chosenZ === atom.protons
    ) {

        return {
            ok: true,
            hideElectronCloud: false,
            reason: 'protons'
        }
    }

    if (
        chosenZ === atom.electrons &&
        atom.electrons !== atom.protons
    ) {

        return {
            ok: false,
            hideElectronCloud: true,
            reason: 'electrons'
        }
    }

    return {
        ok: false,
        hideElectronCloud: false,
        reason: 'other'
    }
}


export function areIsotopes(
    first,
    second
) {

    return (
        first.protons === second.protons &&
        first.neutrons !== second.neutrons &&
        elementByZ(first.protons) !== null
    )
}


export function gradeIsotopeRelation(
    choice
) {

    return choice === 'isotopes'
}


export function gradeIsotopeReason(
    choice
) {

    return choice === 'same-protons'
}


/*
 * Compact 8-column layout for groups 1, 2, and 13–18.
 * Column index increases left to right, including in an RTL page.
 */
export function compactCell(
    element
) {

    return {
        row: element.period - 1,
        column: COMPACT_COLUMNS[element.group]
    }
}


export function neighborZ(
    z,
    direction
) {

    const current =
        elementByZ(z)

    if (
        !current
    ) {

        return null
    }

    const here =
        compactCell(current)

    const delta = {
        right: [0, 1],
        left: [0, -1],
        down: [1, 0],
        up: [-1, 0]
    }[direction]

    if (
        !delta
    ) {

        return z
    }

    let row =
        here.row + delta[0]

    let column =
        here.column + delta[1]

    while (
        row >= 0 &&
        row <= 2 &&
        column >= 0 &&
        column <= 7
    ) {

        const match =
            ELEMENTS.find(
                element => {

                    const cell =
                        compactCell(element)

                    return (
                        cell.row === row &&
                        cell.column === column
                    )
                }
            )

        if (
            match
        ) {

            return match.z
        }

        row += delta[0]
        column += delta[1]
    }

    return z
}
