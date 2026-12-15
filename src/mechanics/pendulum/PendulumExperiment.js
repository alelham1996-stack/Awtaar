/*
 * =========================================================
 * AWTAAR — PENDULUM IN DIFFERENT WORLDS
 * البندول في عوالم مختلفة
 * =========================================================
 *
 * Mechanics world experiment. Two pendulums, one clock.
 * The reported period comes from the small-angle model and
 * does not follow playback speed.
 *
 * Reference: OpenStax College Physics 2e, §16.4.
 * Content plan: Awtaar 1.0, 15 Dec 2026, production model 1.
 */

import './pendulum.css'

import {
    getLanguage
} from '../../locales/i18n.js'

import {
    keepFocusIn
} from '../../ui/focusTrap.js'

import {
    EARTH_GRAVITY,
    GRAVITY,
    RELEASE_ANGLE_DEG,
    advancePendulum,
    gradeConstantChoice,
    gradeMassPrediction,
    gradeTransferChoice,
    periodSeconds,
    roundTo,
    tenCycleSeconds
} from './pendulumModel.js'


const COPY = {

    ar: {
        eyebrow: 'عالم الميكانيكا',
        title: 'البندول في عوالم مختلفة',
        back: 'العودة إلى عالم الميكانيكا',
        question: 'لو انتقلت أرجوحتك نفسها إلى القمر، هل تستغرق الرحلة ذهابًا وإيابًا وقتًا أطول؟',
        lead: 'بندولان متجاوران ومؤقت واحد. زاوية البدء 5 درجات. نهمل الاحتكاك وكتلة الخيط.',
        reference: 'المرجع',
        yours: 'تجربتك',
        length: 'طول الخيط',
        mass: 'الكتلة',
        world: 'العالم',
        earth: 'الأرض',
        moon: 'القمر',
        speed: 'سرعة العرض',
        freeze: 'تثبيت الحركة',
        resume: 'تشغيل الحركة',
        reduced: 'الحركة متوقفة لأن الجهاز يطلب تقليل الحركة. التشغيل اختياري.',
        presets: 'محاولات الخطة',
        presetEarth: 'الأرض، متر واحد',
        presetMass: 'كتلة أكبر',
        presetShort: 'خيط أقصر',
        presetMoon: 'القمر، متر واحد',
        meter: 'م',
        kilogram: 'كغ',
        second: 'ث',
        period: 'زمن دورة',
        ten: 'زمن عشر دورات',
        gravity: 'تسارع الجاذبية',
        table: 'جدول القياسات',
        predict: 'إذا ضاعفنا الكتلة فقط، ماذا يحدث لزمن الدورة؟',
        shorter: 'يصبح أقصر',
        same: 'يبقى كما هو',
        longer: 'يصبح أطول',
        massFeedback: 'قارن البندولين والكتلة وحدها مختلفة. زمن الدورة لم يتغيّر. ما المتغير الذي بقي ثابتًا؟',
        stayed: 'الطول والجاذبية',
        stayedMass: 'الكتلة',
        stayedAngle: 'لا شيء بقي ثابتًا',
        stayedYes: 'صحيح. الطول والجاذبية لم يتغيّرا، لذلك بقي الزمن كما هو.',
        stayedNo: 'انظر إلى الجدول: الطول والجاذبية متطابقان في مقارنة الكتلتين، والكتلة هي التي تغيّرت.',
        equation: 'للزاوية الصغيرة: T ≈ 2π√(L/g). الكتلة لا تدخل في هذه العلاقة.',
        sameYes: 'صحيح. الكتلة لا تغيّر زمن الدورة في هذا النموذج.',
        transfer: 'أي طول يعطي ضعف الزمن الدوري على الأرض؟',
        doubleLength: 'ضعف الطول',
        fourLength: 'أربعة أمثال الطول',
        halfLength: 'نصف الطول',
        transferYes: 'صحيح. الزمن يتبع الجذر التربيعي للطول، فضِعف الزمن يحتاج إلى أربعة أمثال الطول.',
        transferNo: 'جرّب طول 4 م على الأرض وقارن زمنه بزمن المتر الواحد.',
        assumption: 'النتيجة المحسوبة لا تتغيّر مع سرعة العرض. السرعة تغيّر الصورة فقط.',
        source: 'المرجع: OpenStax College Physics 2e، القسم 16.4. الأرض 9.81 م/ث² والقمر 1.62 م/ث² كما في بطاقة الإنتاج لخطة أوتار (15 ديسمبر 2026). إيقاف الحركة يتبع إرشاد W3C لتقليل الحركة غير الضرورية.'
    },

    en: {
        eyebrow: 'Mechanics',
        title: 'A pendulum in different worlds',
        back: 'Back to Mechanics',
        question: 'If the same swing moved to the Moon, would one trip back and forth take longer?',
        lead: 'Two pendulums and one timer. The release angle is 5°. Friction and the mass of the string are left out.',
        reference: 'Reference',
        yours: 'Yours',
        length: 'String length',
        mass: 'Mass',
        world: 'World',
        earth: 'Earth',
        moon: 'Moon',
        speed: 'Playback speed',
        freeze: 'Freeze motion',
        resume: 'Play motion',
        reduced: 'Motion is off because the device asks for less motion. Playing it is optional.',
        presets: 'Plan trials',
        presetEarth: 'Earth, 1 m',
        presetMass: 'Larger mass',
        presetShort: 'Shorter string',
        presetMoon: 'Moon, 1 m',
        meter: 'm',
        kilogram: 'kg',
        second: 's',
        period: 'Period',
        ten: 'Time for ten cycles',
        gravity: 'Gravitational acceleration',
        table: 'Measurements',
        predict: 'If we only double the mass, what happens to the period?',
        shorter: 'It gets shorter',
        same: 'It stays the same',
        longer: 'It gets longer',
        massFeedback: 'Compare the two pendulums with only the mass different. The period did not change. Which variable stayed constant?',
        stayed: 'Length and gravity',
        stayedMass: 'The mass',
        stayedAngle: 'Nothing stayed constant',
        stayedYes: 'Right. Length and gravity were unchanged, so the period stayed the same.',
        stayedNo: 'Look at the table: in the mass comparison, length and gravity match. Mass is what changed.',
        equation: 'For a small angle: T ≈ 2π√(L/g). Mass is not in this relation.',
        sameYes: 'Right. In this model, mass does not change the period.',
        transfer: 'Which length doubles the period on Earth?',
        doubleLength: 'Double the length',
        fourLength: 'Four times the length',
        halfLength: 'Half the length',
        transferYes: 'Right. The period follows the square root of length, so double the period needs four times the length.',
        transferNo: 'Try a length of 4 m on Earth and compare it with 1 m.',
        assumption: 'The calculated result does not change with playback speed. Speed changes only the picture.',
        source: 'Reference: OpenStax College Physics 2e, §16.4. Earth 9.81 m/s² and the Moon 1.62 m/s², as on the Awtaar production card (15 Dec 2026). Pausing motion follows the W3C guidance on non-essential motion.'
    }
}


function text(
    language,
    key
) {

    const pack =
        COPY[language] || COPY.ar

    return pack[key]
}


export default class PendulumExperiment {

    constructor(
        parent = null
    ) {

        this.parent =
            parent

        this.visible =
            false

        this.language =
            'ar'

        this.learner = {
            lengthMeters: 1,
            massKg: 1,
            world: 'earth'
        }

        this.playbackSpeed =
            1

        this.frozen =
            true

        this.userStartedMotion =
            false

        this.clock = {
            simTime: 0,
            phase: 0
        }

        this.referenceClock = {
            simTime: 0,
            phase: 0
        }

        this.showEquation =
            false

        this.feedback =
            ''

        this.motionQuery =
            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            )

        this.onMotionChange =
            () => {

                if (
                    this.motionQuery.matches &&
                    !this.userStartedMotion
                ) {

                    this.frozen = true
                }

                this.renderCopy()
            }

        this.motionQuery.addEventListener(
            'change',
            this.onMotionChange
        )

        this.frozen =
            this.motionQuery.matches

        this.createUI()
        this.renderCopy()
        this.hide()
    }


    gravityOf(
        world
    ) {

        return GRAVITY[world] || EARTH_GRAVITY
    }


    createUI() {

        this.container =
            document.createElement('section')

        this.container.className =
            'awtaar-pendulum'

        this.container.setAttribute(
            'role',
            'dialog'
        )

        this.container.setAttribute(
            'aria-modal',
            'true'
        )


        const top =
            document.createElement('header')

        top.className =
            'awtaar-pendulum-top'

        this.eyebrow =
            document.createElement('p')

        this.eyebrow.className =
            'awtaar-pendulum-eyebrow'

        this.title =
            document.createElement('h1')

        this.backButton =
            document.createElement('button')

        this.backButton.type =
            'button'

        this.backButton.className =
            'awtaar-pendulum-back'

        this.backButton.addEventListener(
            'click',
            () => this.close()
        )

        const heading =
            document.createElement('div')

        heading.append(
            this.eyebrow,
            this.title
        )

        top.append(
            heading,
            this.backButton
        )


        this.question =
            document.createElement('p')

        this.question.className =
            'awtaar-pendulum-question'

        this.lead =
            document.createElement('p')

        this.lead.className =
            'awtaar-pendulum-lead'


        const stage =
            document.createElement('div')

        stage.className =
            'awtaar-pendulum-stage'

        this.canvas =
            document.createElement('canvas')

        this.canvas.className =
            'awtaar-pendulum-canvas'

        /*
         * The measurement table is the text alternative.
         * The drawing repeats those numbers.
         */
        this.canvas.setAttribute(
            'aria-hidden',
            'true'
        )

        this.canvas.width = 880
        this.canvas.height = 360

        this.context =
            this.canvas.getContext('2d')

        stage.append(this.canvas)


        const controls =
            document.createElement('div')

        controls.className =
            'awtaar-pendulum-controls'

        this.lengthLabel =
            document.createElement('label')

        this.lengthInput =
            document.createElement('input')

        this.lengthInput.type = 'range'
        this.lengthInput.min = '0.25'
        this.lengthInput.max = '4'
        this.lengthInput.step = '0.25'
        this.lengthInput.value = '1'

        this.lengthInput.addEventListener(
            'input',
            () => {

                this.learner.lengthMeters =
                    Number(this.lengthInput.value)

                this.renderReadout()
            }
        )

        this.lengthValue =
            document.createElement('span')

        this.lengthLabel.append(
            document.createElement('span'),
            this.lengthInput,
            this.lengthValue
        )

        this.lengthName =
            this.lengthLabel.querySelector('span')


        this.massLabel =
            document.createElement('label')

        this.massInput =
            document.createElement('input')

        this.massInput.type = 'range'
        this.massInput.min = '0.5'
        this.massInput.max = '4'
        this.massInput.step = '0.5'
        this.massInput.value = '1'

        this.massInput.addEventListener(
            'input',
            () => {

                this.learner.massKg =
                    Number(this.massInput.value)

                this.renderReadout()
            }
        )

        this.massValue =
            document.createElement('span')

        this.massLabel.append(
            document.createElement('span'),
            this.massInput,
            this.massValue
        )

        this.massName =
            this.massLabel.querySelector('span')


        this.worldLabel =
            document.createElement('label')

        this.worldSelect =
            document.createElement('select')

        ;['earth', 'moon'].forEach(
            world => {

                const option =
                    document.createElement('option')

                option.value = world
                this.worldSelect.append(option)
            }
        )

        this.worldSelect.addEventListener(
            'change',
            () => {

                this.learner.world =
                    this.worldSelect.value

                this.renderReadout()
            }
        )

        this.worldLabel.append(
            document.createElement('span'),
            this.worldSelect
        )

        this.worldName =
            this.worldLabel.querySelector('span')


        this.freezeButton =
            document.createElement('button')

        this.freezeButton.type = 'button'
        this.freezeButton.className =
            'awtaar-pendulum-freeze'

        this.freezeButton.addEventListener(
            'click',
            () => {

                this.frozen = !this.frozen

                if (!this.frozen) {
                    this.userStartedMotion = true
                }

                this.renderCopy()
            }
        )


        this.speedLabel =
            document.createElement('label')

        this.speedSelect =
            document.createElement('select')

        ;['0.5', '1', '2'].forEach(
            speed => {

                const option =
                    document.createElement('option')

                option.value = speed
                option.textContent = `×${speed}`
                this.speedSelect.append(option)
            }
        )

        this.speedSelect.value = '1'

        this.speedSelect.addEventListener(
            'change',
            () => {

                this.playbackSpeed =
                    Number(this.speedSelect.value)
            }
        )

        this.speedLabel.append(
            document.createElement('span'),
            this.speedSelect
        )

        this.speedName =
            this.speedLabel.querySelector('span')

        controls.append(
            this.lengthLabel,
            this.massLabel,
            this.worldLabel,
            this.speedLabel,
            this.freezeButton
        )


        this.presetTitle =
            document.createElement('p')

        this.presetTitle.className =
            'awtaar-pendulum-kicker'

        const presets =
            document.createElement('div')

        presets.className =
            'awtaar-pendulum-presets'

        this.presetButtons = [
            ['earth-1m', 1, 1, 'earth'],
            ['double-mass', 1, 2, 'earth'],
            ['quarter', 0.25, 1, 'earth'],
            ['moon', 1, 1, 'moon']
        ].map(
            ([id, length, mass, world]) => {

                const button =
                    document.createElement('button')

                button.type = 'button'
                button.dataset.preset = id

                button.addEventListener(
                    'click',
                    () => {

                        this.learner.lengthMeters = length
                        this.learner.massKg = mass
                        this.learner.world = world
                        this.lengthInput.value = String(length)
                        this.massInput.value = String(mass)
                        this.worldSelect.value = world
                        this.renderReadout()
                    }
                )

                presets.append(button)
                return button
            }
        )


        this.tableTitle =
            document.createElement('h2')

        this.table =
            document.createElement('table')

        this.table.className =
            'awtaar-pendulum-table'

        this.tableBody =
            document.createElement('tbody')

        this.table.append(this.tableBody)


        this.predict =
            document.createElement('p')

        this.predict.className =
            'awtaar-pendulum-kicker'

        const predictRow =
            document.createElement('div')

        predictRow.className =
            'awtaar-pendulum-choices'

        this.predictButtons =
            ['shorter', 'same', 'longer'].map(
                choice => {

                    const button =
                        document.createElement('button')

                    button.type = 'button'

                    button.addEventListener(
                        'click',
                        () => this.onMassChoice(choice)
                    )

                    predictRow.append(button)
                    return button
                }
            )


        this.constantRow =
            document.createElement('div')

        this.constantRow.className =
            'awtaar-pendulum-choices'
        this.constantRow.hidden = true

        this.constantButtons =
            [
                ['length-and-gravity', 'stayed'],
                ['mass', 'stayedMass'],
                ['nothing', 'stayedAngle']
            ].map(
                ([choice, key]) => {

                    const button =
                        document.createElement('button')

                    button.type = 'button'
                    button.dataset.key = key

                    button.addEventListener(
                        'click',
                        () => this.onConstantChoice(choice)
                    )

                    this.constantRow.append(button)
                    return button
                }
            )


        this.feedbackNode =
            document.createElement('p')

        this.feedbackNode.className =
            'awtaar-pendulum-feedback'

        this.equationNode =
            document.createElement('p')

        this.equationNode.className =
            'awtaar-pendulum-equation'
        this.equationNode.hidden = true


        this.transfer =
            document.createElement('p')

        this.transfer.className =
            'awtaar-pendulum-kicker'

        const transferRow =
            document.createElement('div')

        transferRow.className =
            'awtaar-pendulum-choices'

        this.transferButtons =
            [
                ['double', 'doubleLength'],
                ['four-times', 'fourLength'],
                ['half', 'halfLength']
            ].map(
                ([choice, key]) => {

                    const button =
                        document.createElement('button')

                    button.type = 'button'
                    button.dataset.key = key

                    button.addEventListener(
                        'click',
                        () => {

                            const ok =
                                gradeTransferChoice(choice)

                            this.feedback =
                                text(
                                    this.language,
                                    ok
                                        ? 'transferYes'
                                        : 'transferNo'
                                )

                            this.renderCopy()
                        }
                    )

                    transferRow.append(button)
                    return button
                }
            )


        this.assumption =
            document.createElement('p')

        this.assumption.className =
            'awtaar-pendulum-note'

        this.source =
            document.createElement('p')

        this.source.className =
            'awtaar-pendulum-source'


        this.container.append(
            top,
            this.question,
            this.lead,
            stage,
            controls,
            this.presetTitle,
            presets,
            this.tableTitle,
            this.table,
            this.predict,
            predictRow,
            this.constantRow,
            this.feedbackNode,
            this.equationNode,
            this.transfer,
            transferRow,
            this.assumption,
            this.source
        )

        this.container.addEventListener(
            'keydown',
            event => {

                if (event.key === 'Escape') {
                    this.close()
                }

                keepFocusIn(
                    event,
                    this.container
                )
            }
        )

        document.body.append(this.container)
        this.draw()
    }


    onMassChoice(
        choice
    ) {

        const grade =
            gradeMassPrediction(choice)

        this.learner.lengthMeters = 1
        this.learner.massKg = 2
        this.learner.world = 'earth'
        this.lengthInput.value = '1'
        this.massInput.value = '2'
        this.worldSelect.value = 'earth'

        if (grade.revealEquation) {

            this.showEquation = true
            this.constantRow.hidden = true
            this.feedback =
                text(this.language, 'sameYes')

        } else {

            this.showEquation = false
            this.constantRow.hidden = false
            this.feedback =
                text(this.language, 'massFeedback')
        }

        this.renderReadout()
        this.renderCopy()
    }


    onConstantChoice(
        choice
    ) {

        const ok =
            gradeConstantChoice(choice)

        this.feedback =
            text(
                this.language,
                ok ? 'stayedYes' : 'stayedNo'
            )

        if (ok) {
            this.showEquation = true
        }

        this.renderCopy()
    }


    learnerPeriod() {

        return this.clockPeriod(
            this.learner.lengthMeters,
            this.gravityOf(this.learner.world),
            this.clock
        )
    }


    /*
     * The number on screen is the period read from the
     * simulation clock, which stays equal to T at every
     * playback speed. See advancePendulum().periodFromClock.
     */
    clockPeriod(
        lengthMeters,
        gravity,
        clock
    ) {

        return advancePendulum({
            lengthMeters,
            gravity,
            simTime: clock.simTime,
            phase: clock.phase,
            wallDelta: 0,
            playbackSpeed: this.playbackSpeed
        }).periodFromClock
    }


    renderReadout() {

        const language =
            this.language

        const unit =
            text(language, 'meter')

        const kg =
            text(language, 'kilogram')

        this.lengthValue.textContent =
            `${this.learner.lengthMeters} ${unit}`

        this.massValue.textContent =
            `${this.learner.massKg} ${kg}`

        const referencePeriod =
            this.clockPeriod(
                1,
                EARTH_GRAVITY,
                this.referenceClock
            )

        const learnerPeriod =
            this.learnerPeriod()

        const rows = [
            [
                text(language, 'length'),
                `1 ${unit}`,
                `${this.learner.lengthMeters} ${unit}`
            ],
            [
                text(language, 'mass'),
                `1 ${kg}`,
                `${this.learner.massKg} ${kg}`
            ],
            [
                text(language, 'gravity'),
                `${EARTH_GRAVITY}`,
                `${this.gravityOf(this.learner.world)}`
            ],
            [
                text(language, 'period'),
                `${roundTo(referencePeriod, 2)} ${text(language, 'second')}`,
                `${roundTo(learnerPeriod, 2)} ${text(language, 'second')}`
            ],
            [
                text(language, 'ten'),
                `${roundTo(tenCycleSeconds(1, EARTH_GRAVITY), 2)} ${text(language, 'second')}`,
                `${roundTo(tenCycleSeconds(this.learner.lengthMeters, this.gravityOf(this.learner.world)), 2)} ${text(language, 'second')}`
            ]
        ]

        this.tableBody.replaceChildren()

        const head =
            document.createElement('tr')

        ;['', text(language, 'reference'), text(language, 'yours')].forEach(
            label => {

                const cell =
                    document.createElement('th')

                cell.textContent = label
                cell.scope = 'col'
                head.append(cell)
            }
        )

        this.tableBody.append(head)

        rows.forEach(
            row => {

                const tr =
                    document.createElement('tr')

                row.forEach(
                    (value, index) => {

                        const cell =
                            document.createElement(
                                index === 0 ? 'th' : 'td'
                            )

                        if (index === 0) {
                            cell.scope = 'row'
                        }

                        cell.textContent = value
                        tr.append(cell)
                    }
                )

                this.tableBody.append(tr)
            }
        )

        this.draw()
    }


    renderCopy() {

        const language =
            this.language === 'en' ? 'en' : 'ar'

        this.language = language

        this.container.dir =
            language === 'ar' ? 'rtl' : 'ltr'

        this.container.lang = language

        this.eyebrow.textContent =
            text(language, 'eyebrow')

        this.title.textContent =
            text(language, 'title')

        this.backButton.textContent =
            text(language, 'back')

        this.question.textContent =
            text(language, 'question')

        this.lead.textContent =
            text(language, 'lead')

        this.lengthName.textContent =
            text(language, 'length')

        this.massName.textContent =
            text(language, 'mass')

        this.worldName.textContent =
            text(language, 'world')

        this.speedName.textContent =
            text(language, 'speed')

        this.worldSelect.options[0].textContent =
            text(language, 'earth')

        this.worldSelect.options[1].textContent =
            text(language, 'moon')

        const presetKeys = [
            'presetEarth',
            'presetMass',
            'presetShort',
            'presetMoon'
        ]

        this.presetButtons.forEach(
            (button, index) => {

                button.textContent =
                    text(language, presetKeys[index])
            }
        )

        this.presetTitle.textContent =
            text(language, 'presets')

        this.tableTitle.textContent =
            text(language, 'table')

        this.predict.textContent =
            text(language, 'predict')

        const predictKeys = [
            'shorter',
            'same',
            'longer'
        ]

        this.predictButtons.forEach(
            (button, index) => {

                button.textContent =
                    text(language, predictKeys[index])
            }
        )

        this.constantButtons.forEach(
            button => {

                button.textContent =
                    text(language, button.dataset.key)
            }
        )

        this.feedbackNode.textContent =
            this.feedback

        this.equationNode.hidden =
            !this.showEquation

        this.equationNode.textContent =
            text(language, 'equation')

        this.transfer.textContent =
            text(language, 'transfer')

        this.transferButtons.forEach(
            button => {

                button.textContent =
                    text(language, button.dataset.key)
            }
        )

        this.freezeButton.textContent =
            text(
                language,
                this.frozen ? 'resume' : 'freeze'
            )

        this.freezeButton.setAttribute(
            'aria-pressed',
            this.frozen ? 'true' : 'false'
        )

        this.speedLabel.hidden =
            this.frozen

        this.assumption.textContent =
            this.motionQuery.matches && this.frozen
                ? text(language, 'reduced')
                : text(language, 'assumption')

        this.source.textContent =
            text(language, 'source')

        this.container.classList.toggle(
            'is-frozen',
            this.frozen
        )

        this.renderReadout()
    }


    drawBob(
        pivotX,
        pivotY,
        lengthMeters,
        phase,
        period,
        label
    ) {

        const context =
            this.context

        const pixels =
            Math.min(
                200,
                Math.max(48, lengthMeters * 120)
            )

        const angle =
            (RELEASE_ANGLE_DEG * Math.PI / 180) *
            Math.cos(phase)

        const x =
            pivotX + pixels * Math.sin(angle)

        const y =
            pivotY + pixels * Math.cos(angle)

        context.strokeStyle = 'rgba(244, 211, 138, 0.85)'
        context.lineWidth = 2
        context.beginPath()
        context.moveTo(pivotX, pivotY)
        context.lineTo(x, y)
        context.stroke()

        context.fillStyle = '#d7e6ff'
        context.beginPath()
        context.arc(x, y, 16, 0, Math.PI * 2)
        context.fill()

        context.fillStyle = 'rgba(244, 240, 232, 0.8)'
        context.font = '16px Tajawal, sans-serif'
        context.textAlign = 'center'
        context.fillText(label, pivotX, pivotY - 18)

        return period
    }


    draw() {

        const context =
            this.context

        if (
            !context
        ) {

            return
        }

        const width =
            this.canvas.width

        const height =
            this.canvas.height

        context.clearRect(0, 0, width, height)

        const language =
            this.language

        const referencePeriod =
            periodSeconds(1, EARTH_GRAVITY)

        const learnerPeriod =
            this.learnerPeriod()

        this.drawBob(
            width * 0.28,
            54,
            1,
            this.frozen ? 0 : this.referenceClock.phase,
            referencePeriod,
            text(language, 'reference')
        )

        this.drawBob(
            width * 0.72,
            54,
            this.learner.lengthMeters,
            this.frozen ? 0 : this.clock.phase,
            learnerPeriod,
            text(language, 'yours')
        )
    }


    update(
        delta = 0.016
    ) {

        if (
            !this.visible ||
            this.frozen
        ) {

            return
        }

        const wallDelta =
            Math.min(0.05, Math.max(0, delta))

        const reference =
            advancePendulum({
                lengthMeters: 1,
                gravity: EARTH_GRAVITY,
                simTime: this.referenceClock.simTime,
                phase: this.referenceClock.phase,
                wallDelta,
                playbackSpeed: this.playbackSpeed
            })

        const learner =
            advancePendulum({
                lengthMeters: this.learner.lengthMeters,
                gravity: this.gravityOf(this.learner.world),
                simTime: this.clock.simTime,
                phase: this.clock.phase,
                wallDelta,
                playbackSpeed: this.playbackSpeed
            })

        this.referenceClock.simTime =
            reference.simTime

        this.referenceClock.phase =
            reference.phase

        this.clock.simTime =
            learner.simTime

        this.clock.phase =
            learner.phase

        this.draw()
    }


    updateLanguage() {

        this.language =
            getLanguage() === 'en' ? 'en' : 'ar'

        if (this.feedback) {
            this.feedback = ''
        }

        this.renderCopy()
    }


    show() {

        this.visible = true
        this.language =
            getLanguage() === 'en' ? 'en' : 'ar'

        this.container.hidden = false
        this.renderCopy()
        this.backButton.focus()
    }


    hide() {

        this.visible = false
        this.container.hidden = true
    }


    close() {

        this.hide()

        if (
            this.parent &&
            this.parent.isExperimentOpen &&
            typeof this.parent.closeExperiment === 'function'
        ) {

            this.parent.closeExperiment()
            return
        }

        if (
            this.parent &&
            typeof this.parent.show === 'function'
        ) {

            this.parent.show()
        }
    }


    destroy() {

        this.motionQuery.removeEventListener(
            'change',
            this.onMotionChange
        )

        this.container.remove()
    }
}
