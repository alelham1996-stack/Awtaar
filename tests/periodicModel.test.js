import assert from 'node:assert/strict'
import test from 'node:test'

import {
    CATEGORY_LABELS,
    ELEMENTS,
    matchesCiaaw,
    shellCounts
} from '../src/chemistry/periodic/elements.js'

import {
    CARBON_12,
    CARBON_14,
    OXYGEN_SAMPLE,
    addElectron,
    addNeutron,
    areIsotopes,
    charge,
    compactCell,
    describeAtom,
    elementByZ,
    gradeElementChoice,
    gradeIsotopeReason,
    gradeIsotopeRelation,
    gradeNeutronDelta,
    massNumber,
    neutronDelta,
    neighborZ,
    periodAndGroupHold
} from '../src/chemistry/periodic/periodicModel.js'


test(
    'the sample contains each of the first 18 elements once',
    () => {

        assert.equal(ELEMENTS.length, 18)

        ELEMENTS.forEach(
            (element, index) => {

                assert.equal(element.z, index + 1)
                assert.match(
                    element.symbol,
                    /^[A-Z][a-z]?$/
                )
                assert.ok(element.nameAr.length > 0)
                assert.ok(element.nameEn.length > 0)
                assert.ok(element.period >= 1)
                assert.ok(element.group >= 1)
            }
        )

        assert.equal(
            elementByZ(8).symbol,
            'O'
        )

        assert.equal(
            elementByZ(2).group,
            18
        )

        assert.equal(
            elementByZ(4).group,
            2
        )

        assert.equal(
            elementByZ(5).group,
            13
        )

        ELEMENTS.forEach(
            element => {

                const labels =
                    CATEGORY_LABELS[element.category]

                assert.ok(labels)
                assert.ok(labels.ar.length > 0)
                assert.ok(labels.en.length > 0)
            }
        )
    }
)


test(
    'eight protons reveal oxygen, and neutrons do not move it',
    () => {

        const named =
            describeAtom(OXYGEN_SAMPLE)

        assert.equal(named.element.symbol, 'O')
        assert.equal(named.massNumber, 16)
        assert.equal(named.charge, 0)
        assert.equal(named.period, 2)
        assert.equal(named.group, 16)

        const heavier =
            addNeutron(OXYGEN_SAMPLE)

        assert.equal(
            periodAndGroupHold(
                OXYGEN_SAMPLE,
                heavier
            ),
            true
        )

        assert.equal(
            massNumber(heavier),
            17
        )
    }
)


test(
    'a hypothetical electron changes charge and not identity',
    () => {

        const ion =
            addElectron(OXYGEN_SAMPLE)

        const described =
            describeAtom(ion)

        assert.equal(described.element.z, 8)
        assert.equal(charge(ion), -1)
        assert.equal(
            charge(ion) - charge(OXYGEN_SAMPLE),
            -1
        )

        assert.deepEqual(
            gradeElementChoice(ion, 8),
            {
                ok: true,
                hideElectronCloud: false,
                reason: 'protons'
            }
        )

        assert.equal(
            gradeElementChoice(ion, 9).hideElectronCloud,
            true
        )

        assert.equal(
            gradeElementChoice(ion, 9).reason,
            'electrons'
        )
    }
)


test(
    'carbon-12 and carbon-14 are isotopes because the proton count matches',
    () => {

        assert.equal(
            areIsotopes(CARBON_12, CARBON_14),
            true
        )

        assert.equal(
            describeAtom(CARBON_12).element.symbol,
            'C'
        )

        assert.equal(
            describeAtom(CARBON_14).element.symbol,
            'C'
        )

        assert.notEqual(
            massNumber(CARBON_12),
            massNumber(CARBON_14)
        )

        assert.equal(
            gradeIsotopeRelation('isotopes'),
            true
        )

        assert.equal(
            gradeIsotopeReason('same-protons'),
            true
        )

        assert.equal(
            gradeIsotopeReason('same-neutrons'),
            false
        )
    }
)


test(
    'arrow keys move in left-to-right table order',
    () => {

        assert.equal(neighborZ(1, 'right'), 2)
        assert.equal(neighborZ(2, 'left'), 1)
        assert.equal(neighborZ(3, 'right'), 4)
        assert.equal(neighborZ(4, 'right'), 5)
        assert.equal(neighborZ(8, 'down'), 16)
        assert.equal(neighborZ(11, 'up'), 3)

        assert.deepEqual(
            compactCell(elementByZ(2)),
            { row: 0, column: 7 }
        )
    }
)


test(
    'relative atomic masses sit inside the CIAAW 2024 table',
    () => {

        ELEMENTS.forEach(
            element => {

                assert.equal(
                    matchesCiaaw(
                        element.z,
                        element.relativeAtomicMass
                    ),
                    true,
                    element.symbol
                )
            }
        )

        assert.equal(
            matchesCiaaw(3, 7),
            false
        )
    }
)


test(
    'shell counts are a capped 2-8-8 simplification',
    () => {

        assert.deepEqual(
            shellCounts(8),
            {
                shells: [2, 6, 0],
                overflow: 0
            }
        )

        assert.equal(
            shellCounts(19).overflow,
            1
        )
    }
)


test('adding a neutron to carbon-12 changes the mass number only', () => {
    const delta = neutronDelta(CARBON_12)

    assert.equal(delta.identityStayed, true)
    assert.equal(delta.symbol, 'C')
    assert.equal(delta.massBefore, 12)
    assert.equal(delta.massAfter, 13)
    assert.equal(delta.chargeStayed, true)
    assert.equal(gradeNeutronDelta('mass-only'), true)
    assert.equal(gradeNeutronDelta('new-element'), false)
})
