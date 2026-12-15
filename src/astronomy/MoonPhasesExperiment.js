import { getLanguage } from '../locales/i18n.js'
import { keepFocusIn } from '../ui/focusTrap.js'
import {
    gradeNotEclipse,
    gradeQuarters,
    phaseAt
} from './moonPhaseModel.js'
import './moon-phases.css'

const LIT = {
    none: { ar: 'لا يظهر جزء مضاء', en: 'no lit portion' },
    'right-half': { ar: 'النصف الأيمن', en: 'the right half' },
    all: { ar: 'القرص كله', en: 'the whole disc' },
    'left-half': { ar: 'النصف الأيسر', en: 'the left half' }
}

export default class MoonPhasesExperiment {

    constructor(parent) {
        this.parent = parent
        this.angle = null
        this.quarterGuess = null
        this.shadowGuess = null
        this.root = null
    }

    show() {
        if (!this.root) {
            this.build()
        }

        this.root.hidden = false
        this.render()
        this.root.querySelector('button')?.focus()
    }

    hide() {
        if (this.root) {
            this.root.hidden = true
        }

        this.parent?.show?.()
    }

    build() {
        const root = document.createElement('section')

        root.className = 'moon-phases'
        root.hidden = true
        root.setAttribute('role', 'dialog')
        root.setAttribute('aria-modal', 'true')

        root.addEventListener('keydown', event => {
            keepFocusIn(event, root)
        })

        this.ask = document.createElement('h2')
        this.positions = document.createElement('div')
        this.quarterChoices = document.createElement('div')
        this.shadowChoices = document.createElement('div')
        this.result = document.createElement('p')

        const close = document.createElement('button')

        close.type = 'button'
        close.addEventListener('click', () => this.hide())
        this.closeButton = close

        root.append(close, this.ask, this.positions, this.quarterChoices, this.shadowChoices, this.result)
        document.body.append(root)

        this.positions.addEventListener('click', event => {
            const angle = Number(event.target?.dataset?.angle)

            if (!Number.isFinite(angle)) {
                return
            }

            this.angle = angle
            this.render()
        })

        this.quarterChoices.addEventListener('click', event => {
            const choice = event.target?.dataset?.choice

            if (!choice) {
                return
            }

            this.quarterGuess = choice
            this.render()
        })

        this.shadowChoices.addEventListener('click', event => {
            const choice = event.target?.dataset?.choice

            if (!choice) {
                return
            }

            this.shadowGuess = choice
            this.render()
        })

        window.addEventListener('awtaar-language-change', () => {
            if (this.root?.isConnected && !this.root.hidden) {
                this.render()
            }
        })

        this.root = root
    }

    render() {
        const arabic = getLanguage() !== 'en'
        const phase = this.angle === null ? null : phaseAt(this.angle)

        this.root.dir = arabic ? 'rtl' : 'ltr'
        this.root.lang = arabic ? 'ar' : 'en'
        this.closeButton.textContent = arabic ? 'العودة إلى عالم الفلك' : 'Back to Astronomy'

        this.ask.textContent = arabic
            ? 'من الإمارات، في نصف الكرة الشمالي: أي نصف يضيء في الربع الأول، وأي نصف في الربع الثالث؟'
            : 'From the UAE, in the northern hemisphere: which half is lit at first quarter, and which at third quarter?'

        this.positions.replaceChildren()

        ;[
            [0, arabic ? 'محاق' : 'New'],
            [90, arabic ? 'الربع الأول' : 'First quarter'],
            [180, arabic ? 'بدر' : 'Full'],
            [270, arabic ? 'الربع الثالث' : 'Third quarter']
        ].forEach(([angle, label]) => {
            const button = document.createElement('button')

            button.type = 'button'
            button.dataset.angle = String(angle)
            button.textContent = label
            this.positions.append(button)
        })

        this.quarterChoices.replaceChildren()

        ;[
            ['right-then-left', arabic ? 'الأيمن ثم الأيسر' : 'Right, then left'],
            ['left-then-right', arabic ? 'الأيسر ثم الأيمن' : 'Left, then right'],
            ['both-full', arabic ? 'القرص كامل في الاثنين' : 'The whole disc both times']
        ].forEach(([id, label]) => {
            const button = document.createElement('button')

            button.type = 'button'
            button.dataset.choice = id
            button.textContent = label
            this.quarterChoices.append(button)
        })

        this.shadowChoices.replaceChildren()

        ;[
            ['not-earth-shadow', arabic ? 'هذا ليس ظل الأرض' : 'This is not Earth’s shadow'],
            ['earth-shadow', arabic ? 'الجزء المظلم ظل الأرض' : 'The dark part is Earth’s shadow']
        ].forEach(([id, label]) => {
            const button = document.createElement('button')

            button.type = 'button'
            button.dataset.choice = id
            button.textContent = label
            this.shadowChoices.append(button)
        })

        const lit = phase ? LIT[phase.lit][arabic ? 'ar' : 'en'] : ''
        const quartersRight = this.quarterGuess && gradeQuarters(this.quarterGuess)
        const shadowRight = this.shadowGuess && gradeNotEclipse(this.shadowGuess)

        if (!this.quarterGuess || !this.shadowGuess || !phase) {
            this.result.textContent = arabic
                ? 'اختر موضع القمر، ثم أجب عن نصفي الربع وعن ظل الأرض. الأحجام والمسافات في أي رسم هنا توضيحية وليست بمقياس. المرجع: NASA، أطوار القمر.'
                : 'Choose the Moon’s position, then answer the quarter halves and the shadow question. Sizes and distances in any drawing here are illustrative, not to scale. Reference: NASA, Moon Phases.'

            return
        }

        this.result.textContent = arabic
            ? `${quartersRight ? 'نصفا الربع صحيحان.' : 'من نصف الكرة الشمالي يضيء اليمين أولًا ثم اليسار.'} ${shadowRight ? 'والطور ليس ظل الأرض.' : 'الجزء المظلم ليس ظل الأرض؛ الخسوف حدث آخر.'} عند ${this.angle}° الجزء المضاء هو ${lit}.`
            : `${quartersRight ? 'The quarter halves are right.' : 'From the northern hemisphere the right half lights first, then the left.'} ${shadowRight ? 'And the phase is not Earth’s shadow.' : 'The dark portion is not Earth’s shadow; an eclipse is a different event.'} At ${this.angle}° the lit portion is ${lit}.`
    }
}
