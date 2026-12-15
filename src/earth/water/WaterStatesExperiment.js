import { getLanguage } from '../../locales/i18n.js'
import { keepFocusIn } from '../../ui/focusTrap.js'
import {
    gradePlateau,
    heatingPoint
} from './waterStateModel.js'
import './water-states.css'

export default class WaterStatesExperiment {

    constructor(parent) {
        this.parent = parent
        this.heat = null
        this.guess = null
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

        root.className = 'water-states'
        root.hidden = true
        root.setAttribute('role', 'dialog')
        root.setAttribute('aria-modal', 'true')
        root.addEventListener('keydown', event => keepFocusIn(event, root))

        this.closeButton = document.createElement('button')
        this.closeButton.type = 'button'
        this.closeButton.addEventListener('click', () => this.hide())

        this.ask = document.createElement('h2')
        this.heats = document.createElement('div')
        this.choices = document.createElement('div')
        this.result = document.createElement('p')

        this.heats.addEventListener('click', event => {
            const heat = Number(event.target?.dataset?.heat)

            if (!Number.isFinite(heat)) {
                return
            }

            this.heat = heat
            this.render()
        })

        this.choices.addEventListener('click', event => {
            const choice = event.target?.dataset?.choice

            if (!choice) {
                return
            }

            this.guess = choice
            this.render()
        })

        root.append(this.closeButton, this.ask, this.heats, this.choices, this.result)
        document.body.append(root)

        window.addEventListener('awtaar-language-change', () => {
            if (this.root?.isConnected && !this.root.hidden) {
                this.render()
            }
        })

        this.root = root
    }

    render() {
        const arabic = getLanguage() !== 'en'
        const point = this.heat === null ? null : heatingPoint(this.heat)

        this.root.dir = arabic ? 'rtl' : 'ltr'
        this.root.lang = arabic ? 'ar' : 'en'
        this.closeButton.textContent = arabic ? 'العودة إلى عالم المياه' : 'Back to Water'

        this.ask.textContent = arabic
            ? 'كيلوغرام من الجليد النقي يبدأ عند -10 °س تحت ضغط ثابت. لماذا تثبت درجة الحرارة عند 0 °س أثناء الانصهار؟'
            : 'One kilogram of pure ice starts at -10 °C under constant pressure. Why does the temperature stay at 0 °C while it melts?'

        this.heats.replaceChildren()

        ;[10, 100, 400].forEach(heat => {
            const button = document.createElement('button')

            button.type = 'button'
            button.dataset.heat = String(heat)
            button.textContent = arabic ? `${heat} كيلوجول` : `${heat} kJ`
            this.heats.append(button)
        })

        this.choices.replaceChildren()

        ;[
            ['latent-heat', arabic ? 'الطاقة تغيّر الحالة لا درجة الحرارة' : 'The energy changes the state, not the temperature'],
            ['heat-failed', arabic ? 'التسخين توقف' : 'The heating stopped'],
            ['impure', arabic ? 'الجليد غير نقي' : 'The ice is impure']
        ].forEach(([id, label]) => {
            const button = document.createElement('button')

            button.type = 'button'
            button.dataset.choice = id
            button.textContent = label
            this.choices.append(button)
        })

        if (!this.guess || !point) {
            this.result.textContent = arabic
                ? 'اختر كمية الحرارة ثم سبب الثبات. القيم التعليمية: 2.09 و334 و4.18 كيلوجول. المرجع: OpenStax Chemistry 2e، القسم 10.3.'
                : 'Choose a heat amount, then the reason for the pause. Teaching values: 2.09, 334, and 4.18 kJ. Reference: OpenStax Chemistry 2e, §10.3.'

            return
        }

        const correct = gradePlateau(this.guess)
        const state = {
            ice: arabic ? 'جليد' : 'ice',
            melting: arabic ? 'انصهار' : 'melting',
            liquid: arabic ? 'ماء سائل' : 'liquid water'
        }[point.state]

        this.result.textContent = arabic
            ? `${correct ? 'صحيح.' : 'أثناء انصهار الجليد النقي تذهب الطاقة إلى تغيير الحالة.'} عند ${this.heat} كيلوجول: ${state}، ودرجة الحرارة ${point.temperature.toFixed(1)} °س${point.plateau ? '، وهذا جزء من الثبات.' : '.'}`
            : `${correct ? 'Right.' : 'While pure ice melts, the energy changes the state.'} At ${this.heat} kJ: ${state}, temperature ${point.temperature.toFixed(1)} °C${point.plateau ? ', on the plateau.' : '.'}`
    }
}
