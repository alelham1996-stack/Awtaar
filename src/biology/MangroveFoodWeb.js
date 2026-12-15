import { getLanguage } from '../locales/i18n.js'
import { keepFocusIn } from '../ui/focusTrap.js'
import {
    gradeIndirect,
    webAt
} from './mangroveModel.js'
import './mangrove-food-web.css'

export default class MangroveFoodWeb {

    constructor(parent) {
        this.parent = parent
        this.mangrove = null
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

        if (this.parent) {
            this.parent.transitioning = false
            this.parent.show?.()
        }
    }

    build() {
        const root = document.createElement('section')

        root.className = 'mangrove-web'
        root.hidden = true
        root.setAttribute('role', 'dialog')
        root.setAttribute('aria-modal', 'true')
        root.addEventListener('keydown', event => keepFocusIn(event, root))

        this.closeButton = document.createElement('button')
        this.closeButton.type = 'button'
        this.closeButton.addEventListener('click', () => this.hide())

        this.ask = document.createElement('h2')
        this.levels = document.createElement('div')
        this.choices = document.createElement('div')
        this.result = document.createElement('p')

        this.levels.addEventListener('click', event => {
            const amount = Number(event.target?.dataset?.mangrove)

            if (!Number.isFinite(amount)) {
                return
            }

            this.mangrove = amount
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

        root.append(this.closeButton, this.ask, this.levels, this.choices, this.result)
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
        const web = this.mangrove === null ? null : webAt(this.mangrove)

        this.root.dir = arabic ? 'rtl' : 'ltr'
        this.root.lang = arabic ? 'ar' : 'en'
        this.closeButton.textContent = arabic ? 'العودة إلى مجرة الأحياء' : 'Back to Life'

        this.ask.textContent = arabic
            ? 'نموذج مبسّط لشاطئ قرم في الإمارات: قرم رمادي، ثم سلطعون، ثم طائر مخوض. إذا قلّ القرم، ماذا يحدث للطائر عبر رابطين؟'
            : 'A simplified UAE shore: grey mangrove, then a crab, then a wading bird. If the mangroves fall, what happens to the bird across two links?'

        this.levels.replaceChildren()

        ;[100, 50].forEach(amount => {
            const button = document.createElement('button')

            button.type = 'button'
            button.dataset.mangrove = String(amount)
            button.textContent = arabic ? `قرم ${amount}` : `Mangrove ${amount}`
            this.levels.append(button)
        })

        this.choices.replaceChildren()

        ;[
            ['bird-falls', arabic ? 'الطائر يقل هو أيضًا' : 'The bird falls too'],
            ['bird-unchanged', arabic ? 'الطائر لا يتأثر' : 'The bird is unchanged'],
            ['field', arabic ? 'هذا تعداد ميداني' : 'This is a field count']
        ].forEach(([id, label]) => {
            const button = document.createElement('button')

            button.type = 'button'
            button.dataset.choice = id
            button.textContent = label
            this.choices.append(button)
        })

        if (!this.guess || !web) {
            this.result.textContent = arabic
                ? 'اختر وفرة القرم ثم الأثر. الأرقام وحدات في النموذج لا تعدادًا في الموقع. المرجع: OpenStax Biology 2e، القسم 46.2.'
                : 'Choose the mangrove abundance, then the effect. The numbers are model units, not a count at a site. Reference: OpenStax Biology 2e, §46.2.'

            return
        }

        const correct = gradeIndirect(this.guess)

        this.result.textContent = arabic
            ? `${correct ? 'صحيح.' : 'الأثر يعبر رابطين: القرم ثم السلطعون ثم الطائر.'} القرم ${web.mangrove}، والسلطعون ${web.crab}، والطائر ${web.bird}. هذا نموذج مبسّط وليس نتيجة ميدانية. المنتج هو القرم الرمادي Avicennia marina.`
            : `${correct ? 'Right.' : 'The effect crosses two links: mangrove, crab, then bird.'} Mangrove ${web.mangrove}, crab ${web.crab}, bird ${web.bird}. This is a simplified model, not a field result. The producer is the grey mangrove, Avicennia marina.`
    }
}
