import assert from 'node:assert/strict'
import test from 'node:test'
import { JSDOM } from 'jsdom'

test(
    'periodic grid rows, roving tabindex, and dialog focus',
    async () => {

        const dom =
            new JSDOM(
                '<!doctype html><html><body></body></html>',
                {
                    pretendToBeVisual: true,
                    url: 'http://localhost/'
                }
            )

        const { window } = dom

        globalThis.window = window
        globalThis.document = window.document
        globalThis.localStorage = window.localStorage
        globalThis.HTMLElement = window.HTMLElement
        globalThis.KeyboardEvent = window.KeyboardEvent

        window.matchMedia = () => ({
            matches: true,
            addEventListener() {},
            removeEventListener() {}
        })

        window.HTMLCanvasElement.prototype.getContext =
            () => new Proxy(
                {},
                {
                    get(target, property) {

                        if (property in target) {
                            return target[property]
                        }

                        return () => {}
                    }
                }
            )

        const { default: PeriodicTable } =
            await import(
                '../src/chemistry/periodic/PeriodicTableExperiment.js'
            )

        const { default: Pendulum } =
            await import(
                '../src/mechanics/pendulum/PendulumExperiment.js'
            )

        const periodic =
            new PeriodicTable({
                show() {}
            })

        periodic.show()

        const dialog =
            document.querySelector(
                '.awtaar-periodic:not([hidden])'
            )

        assert.equal(
            dialog.querySelectorAll('[role="row"]').length,
            3
        )

        const cells =
            [...dialog.querySelectorAll('[role="gridcell"]')]

        assert.equal(cells.length, 18)
        assert.equal(
            cells.filter(cell => cell.tabIndex === 0).length,
            1
        )

        const oxygen =
            dialog.querySelector('[data-z="8"]')

        oxygen.dispatchEvent(
            new window.KeyboardEvent(
                'keydown',
                {
                    key: 'ArrowRight',
                    bubbles: true,
                    cancelable: true
                }
            )
        )

        assert.equal(
            document.activeElement.dataset.z,
            '9'
        )
        assert.equal(oxygen.tabIndex, -1)
        assert.equal(
            document.activeElement.tabIndex,
            0
        )
        assert.match(
            oxygen.getAttribute('aria-label'),
            /لافلز/
        )

        dialog.querySelector('[data-z="11"]').click()

        const facts =
            dialog.querySelector('dl').textContent

        assert.match(facts, /أكسجين/)
        assert.doesNotMatch(facts, /صوديوم/)
        assert.doesNotMatch(facts, /22\.99/)
        assert.match(
            dialog.querySelector(
                '.awtaar-periodic-feedback'
            ).textContent,
            /صوديوم/
        )
        assert.ok(
            dialog.querySelector(
                '.awtaar-periodic-legend'
            ).textContent.includes('لافلز')
        )

        const back =
            dialog.querySelector(
                '.awtaar-periodic-back'
            )

        back.focus()

        const shiftTab =
            new window.KeyboardEvent(
                'keydown',
                {
                    key: 'Tab',
                    shiftKey: true,
                    bubbles: true,
                    cancelable: true
                }
            )

        dialog.dispatchEvent(shiftTab)

        assert.equal(shiftTab.defaultPrevented, true)
        assert.notEqual(document.activeElement, back)
        assert.equal(dialog.contains(document.activeElement), true)

        const pendulum =
            new Pendulum({
                isExperimentOpen: false,
                show() {}
            })

        pendulum.show()

        const canvas =
            document.querySelector(
                '.awtaar-pendulum-canvas'
            )

        assert.equal(
            canvas.getAttribute('aria-hidden'),
            'true'
        )

        const pendulumDialog =
            document.querySelector(
                '.awtaar-pendulum:not([hidden])'
            )

        const pendulumBack =
            pendulumDialog.querySelector(
                '.awtaar-pendulum-back'
            )

        pendulumBack.focus()

        const leave =
            new window.KeyboardEvent(
                'keydown',
                {
                    key: 'Tab',
                    shiftKey: true,
                    bubbles: true,
                    cancelable: true
                }
            )

        pendulumDialog.dispatchEvent(leave)

        assert.equal(leave.defaultPrevented, true)
        assert.equal(
            pendulumDialog.contains(document.activeElement),
            true
        )

        periodic.destroy()
        pendulum.destroy()
    }
)
