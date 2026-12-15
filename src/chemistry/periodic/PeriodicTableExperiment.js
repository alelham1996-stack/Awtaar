/*
 * =========================================================
 * AWTAAR — INTERACTIVE PERIODIC TABLE
 * الجدول الدوري التفاعلي
 * =========================================================
 *
 * First 18 elements. The learner distinguishes identity,
 * mass number, and charge.
 *
 * Reference: OpenStax Chemistry 2e, §2.3 and §2.5.
 * Content plan: Awtaar 1.0, 15 Dec 2026, production model 2.
 */

import './periodic-table.css'

import {
    getLanguage
} from '../../locales/i18n.js'

import {
    keepFocusIn
} from '../../ui/focusTrap.js'

import {
    CATEGORY_LABELS,
    ELEMENTS,
    shellCounts
} from './elements.js'

import {
    CARBON_12,
    CARBON_14,
    OXYGEN_SAMPLE,
    addElectron,
    addNeutron,
    compactCell,
    describeAtom,
    elementByZ,
    gradeElementChoice,
    gradeIsotopeReason,
    gradeIsotopeRelation,
    neighborZ
} from './periodicModel.js'


const COPY = {

    ar: {
        eyebrow: 'مجرة الكيمياء',
        title: 'هل يمكن اكتشاف عنصر مجهول؟',
        back: 'العودة إلى مجرة الكيمياء',
        fromAtom: 'تأتي هذه المهمة بعد بنية الذرة. العينات التعليمية هي أول 18 عنصرًا.',
        steps: ['ذرة بلا اسم', 'ما الذي تغيّر؟', 'ذرة أو أيون؟', 'حالة جديدة'],
        protons: 'بروتونات',
        neutrons: 'نيوترونات',
        electrons: 'إلكترونات',
        massNumber: 'العدد الكتلي',
        relative: 'الكتلة الذرية النسبية',
        charge: 'الشحنة',
        period: 'الدورة',
        group: 'المجموعة',
        neutral: 'ذرة متعادلة',
        ion: 'أيون افتراضي',
        massNote: 'العدد الكتلي مجموع البروتونات والنيوترونات لنظير واحد. الكتلة الذرية النسبية متوسط موزون لنظائر العنصر، وليست العدد الكتلي.',
        shellNote: 'توزيع القشور 2 ثم 8 ثم 8 تبسيط لأول 18 عنصرًا. هو ليس نموذج الأفلاك.',
        pick: 'اختر العنصر من الجدول. الرمز يُقرأ من اليسار إلى اليمين.',
        keys: 'الأسهم تتحرك على الجدول من اليسار إلى اليمين. Enter يختار الخلية المحددة.',
        unnamed: 'ذرة بلا اسم: 8 بروتونات. أي عنصر هي؟',
        unnamedYes: 'هذا الأكسجين. العدد الذري 8، في الدورة 2 والمجموعة 16.',
        unnamedNo: 'مكان العنصر يحدده عدد البروتونات، لا أي رقم آخر في الرسم.',
        addNeutron: 'أضف نيوترونًا',
        neutronAsk: 'أُضيف نيوترون مع تثبيت البروتونات والإلكترونات. هل غادر العنصر مكانه؟',
        stayed: 'بقي في مكانه',
        moved: 'انتقل إلى عنصر آخر',
        neutronYes: 'بقي الأكسجين في مكانه، وزاد العدد الكتلي بمقدار واحد.',
        neutronNo: 'الدورة والمجموعة ثابتتان لأن عدد البروتونات لم يتغيّر.',
        addElectron: 'أضف إلكترونًا افتراضيًا',
        ionAsk: 'أُضيف إلكترون والنواة كما هي. أي عنصر هذه الآن؟',
        electronTrap: 'أُخفيت السحابة الإلكترونية. أي رقم يحدد مكان العنصر في الجدول؟',
        ionYes: 'الشحنة أصبحت −1، وهوية العنصر ما زالت الأكسجين.',
        isotopeAsk: 'ذرتان: 6 بروتونات مع 6 نيوترونات، و6 بروتونات مع 8 نيوترونات. ما العلاقة؟',
        isotopes: 'نظيران للكربون',
        different: 'عنصران مختلفان',
        sameMass: 'العدد الكتلي نفسه',
        why: 'لماذا؟',
        sameProtons: 'عدد البروتونات متساوٍ',
        sameNeutrons: 'عدد النيوترونات متساوٍ',
        sameA: 'العدد الكتلي متساوٍ',
        isotopeYes: 'كلاهما كربون. النظيران يتفقان في عدد البروتونات ويختلفان في النيوترونات.',
        isotopeNo: 'عدّ البروتونات في النواتين. الرمز يتحدد بها.',
        exercise: 'ذرة التمرين',
        category: 'الفئة',
        legend: 'فئات العناصر',
        chose: (name, symbol) => `اخترت ${name} (${symbol}).`,
        cloudHidden: 'السحابة الإلكترونية مخفية. انظر إلى النواة.',
        source: 'المرجع: OpenStax Chemistry 2e، القسم 2.3 والقسم 2.5. الكتل الذرية النسبية قيم تقليدية داخل جدول CIAAW 2024 (ciaaw.org/atomic-weights.htm)، لا قياسات جديدة. حدود توزيع الإلكترونات المبسّط مذكورة في الخطة (15 ديسمبر 2026).'
    },

    en: {
        eyebrow: 'Chemistry',
        title: 'Can you identify an unknown element?',
        back: 'Back to Chemistry',
        fromAtom: 'This task follows atomic structure. The teaching sample is the first 18 elements.',
        steps: ['Unnamed atom', 'What changed?', 'Atom or ion?', 'A new case'],
        protons: 'Protons',
        neutrons: 'Neutrons',
        electrons: 'Electrons',
        massNumber: 'Mass number',
        relative: 'Relative atomic mass',
        charge: 'Charge',
        period: 'Period',
        group: 'Group',
        neutral: 'Neutral atom',
        ion: 'Hypothetical ion',
        massNote: 'Mass number is protons plus neutrons for one isotope. Relative atomic mass is a weighted mean of the element’s isotopes, not the mass number.',
        shellNote: 'Shells of 2, then 8, then 8 are a simplification for the first 18 elements. This is not an orbital model.',
        pick: 'Choose the element on the table. Read the symbol from left to right.',
        keys: 'Arrow keys move across the table from left to right. Enter selects the focused cell.',
        unnamed: 'An unnamed atom has 8 protons. Which element is it?',
        unnamedYes: 'This is oxygen. Atomic number 8, period 2, group 16.',
        unnamedNo: 'The place in the table is fixed by the proton count, not by another number in the drawing.',
        addNeutron: 'Add a neutron',
        neutronAsk: 'A neutron was added. Protons and electrons stayed fixed. Did the element leave its place?',
        stayed: 'It stayed in place',
        moved: 'It became another element',
        neutronYes: 'Oxygen stayed in place, and the mass number increased by one.',
        neutronNo: 'Period and group stay fixed because the proton count did not change.',
        addElectron: 'Add a hypothetical electron',
        ionAsk: 'An electron was added and the nucleus is unchanged. Which element is this now?',
        electronTrap: 'The electron cloud is hidden. Which number fixes the place in the table?',
        ionYes: 'The charge is now −1, and the element is still oxygen.',
        isotopeAsk: 'Two atoms: 6 protons with 6 neutrons, and 6 protons with 8 neutrons. What is the relationship?',
        isotopes: 'Two isotopes of carbon',
        different: 'Two different elements',
        sameMass: 'The same mass number',
        why: 'Why?',
        sameProtons: 'The proton counts match',
        sameNeutrons: 'The neutron counts match',
        sameA: 'The mass numbers match',
        isotopeYes: 'Both are carbon. Isotopes share a proton count and differ in neutrons.',
        isotopeNo: 'Count the protons in the two nuclei. The symbol follows that count.',
        exercise: 'Exercise atom',
        category: 'Category',
        legend: 'Element categories',
        chose: (name, symbol) => `You chose ${name} (${symbol}).`,
        cloudHidden: 'The electron cloud is hidden. Look at the nucleus.',
        source: 'Reference: OpenStax Chemistry 2e, §2.3 and §2.5. Relative atomic masses are conventional values inside the CIAAW 2024 table (ciaaw.org/atomic-weights.htm), not new measurements. The limit of the simplified electron picture is the one named in the plan (15 Dec 2026).'
    }
}


function text(
    language,
    key
) {

    return (COPY[language] || COPY.ar)[key]
}


export default class PeriodicTableExperiment {

    constructor(
        parent = null
    ) {

        this.parent = parent
        this.visible = false
        this.language = 'ar'
        this.selectedZ = 8
        this.focusZ = 8
        this.step = 0
        this.atom = { ...OXYGEN_SAMPLE }
        this.cloudHidden = false
        this.feedback = ''
        this.askingIsotopeWhy = false

        this.createUI()
        this.render()
        this.hide()
    }


    createUI() {

        this.container =
            document.createElement('section')

        this.container.className =
            'awtaar-periodic'

        this.container.setAttribute('role', 'dialog')
        this.container.setAttribute('aria-modal', 'true')

        const top =
            document.createElement('header')

        top.className = 'awtaar-periodic-top'

        this.eyebrow = document.createElement('p')
        this.title = document.createElement('h1')

        this.backButton =
            document.createElement('button')

        this.backButton.type = 'button'
        this.backButton.className = 'awtaar-periodic-back'

        this.backButton.addEventListener(
            'click',
            () => this.close()
        )

        const heading =
            document.createElement('div')

        heading.append(this.eyebrow, this.title)
        top.append(heading, this.backButton)

        this.lead = document.createElement('p')
        this.lead.className = 'awtaar-periodic-lead'

        this.stepList =
            document.createElement('ol')

        this.stepList.className = 'awtaar-periodic-steps'

        this.prompt =
            document.createElement('p')

        this.prompt.className = 'awtaar-periodic-prompt'

        this.actions =
            document.createElement('div')

        this.actions.className = 'awtaar-periodic-actions'

        this.layout =
            document.createElement('div')

        this.layout.className = 'awtaar-periodic-layout'

        this.grid =
            document.createElement('div')

        this.grid.className = 'awtaar-periodic-grid'
        this.grid.setAttribute('role', 'grid')

        this.legend =
            document.createElement('ul')

        this.legend.className =
            'awtaar-periodic-legend'

        this.cells = new Map()

        this.rowElements = [0, 1, 2].map(
            () => {

                const row =
                    document.createElement('div')

                row.className =
                    'awtaar-periodic-row'

                row.setAttribute('role', 'row')
                this.grid.append(row)
                return row
            }
        )

        ELEMENTS.forEach(
            element => {

                const button =
                    document.createElement('button')

                button.type = 'button'
                button.className =
                    `awtaar-periodic-cell is-${element.category}`

                button.dataset.z =
                    String(element.z)

                button.setAttribute('role', 'gridcell')
                button.tabIndex =
                    element.z === this.focusZ
                        ? 0
                        : -1

                const cell =
                    compactCell(element)

                button.style.gridColumn =
                    String(cell.column + 1)

                const symbol =
                    document.createElement('span')

                symbol.className = 'awtaar-periodic-symbol'
                symbol.dir = 'ltr'
                symbol.textContent = element.symbol

                const z =
                    document.createElement('small')

                z.textContent = String(element.z)

                button.append(z, symbol)

                button.addEventListener(
                    'click',
                    () => this.choose(element.z)
                )

                button.addEventListener(
                    'keydown',
                    event => this.onKey(event, element.z)
                )

                this.cells.set(element.z, button)
                this.rowElements[cell.row].append(button)
            }
        )

        this.detail =
            document.createElement('div')

        this.detail.className = 'awtaar-periodic-detail'

        this.schematic =
            document.createElement('div')

        this.schematic.className = 'awtaar-periodic-schematic'

        this.facts =
            document.createElement('dl')

        this.note =
            document.createElement('p')

        this.shellNote =
            document.createElement('p')

        this.feedbackNode =
            document.createElement('p')

        this.feedbackNode.className =
            'awtaar-periodic-feedback'

        this.keys =
            document.createElement('p')

        this.source =
            document.createElement('p')

        this.source.className = 'awtaar-periodic-source'

        this.detail.append(
            this.schematic,
            this.facts,
            this.note,
            this.shellNote
        )

        this.layout.append(this.grid, this.detail)

        this.isotopeBox =
            document.createElement('div')

        this.isotopeBox.className = 'awtaar-periodic-isotopes'

        this.container.append(
            top,
            this.lead,
            this.stepList,
            this.prompt,
            this.actions,
            this.legend,
            this.layout,
            this.isotopeBox,
            this.feedbackNode,
            this.keys,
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
    }


    onKey(
        event,
        z
    ) {

        const arrows = {
            ArrowRight: 'right',
            ArrowLeft: 'left',
            ArrowDown: 'down',
            ArrowUp: 'up'
        }

        const direction =
            arrows[event.key]

        if (!direction) {
            return
        }

        event.preventDefault()

        this.moveFocus(
            neighborZ(z, direction)
        )
    }


    moveFocus(
        z
    ) {

        this.focusZ = z

        this.cells.forEach(
            (button, cellZ) => {

                button.tabIndex =
                    cellZ === z
                        ? 0
                        : -1
            }
        )

        const button =
            this.cells.get(z)

        if (
            button &&
            document.activeElement !== button
        ) {

            button.focus()
        }
    }


    choose(
        z
    ) {

        this.selectedZ = z
        this.moveFocus(z)

        const picked =
            elementByZ(z)

        const pickedName =
            this.language === 'ar'
                ? picked.nameAr
                : picked.nameEn

        const chosenLine =
            text(this.language, 'chose')(
                pickedName,
                picked.symbol
            )

        let gradeLine =
            ''

        if (this.step === 0 || this.step === 2) {

            const grade =
                gradeElementChoice(this.atom, z)

            if (grade.hideElectronCloud) {
                this.cloudHidden = true
            }

            if (grade.ok) {
                this.cloudHidden = false
                gradeLine =
                    text(
                        this.language,
                        this.step === 0
                            ? 'unnamedYes'
                            : 'ionYes'
                    )
            } else if (grade.reason === 'electrons') {
                gradeLine =
                    text(this.language, 'electronTrap')
            } else {
                gradeLine =
                    text(this.language, 'unnamedNo')
            }
        }

        this.feedback =
            gradeLine
                ? `${chosenLine} ${gradeLine}`
                : chosenLine

        this.render()
    }


    setStep(
        step,
        atom
    ) {

        this.step = step
        this.atom = { ...atom }
        this.selectedZ = atom.protons
        this.cloudHidden = false
        this.askingIsotopeWhy = false
        this.feedback = ''
        this.render()
    }


    renderActions() {

        this.actions.replaceChildren()

        const add =
            (label, onClick) => {

                const button =
                    document.createElement('button')

                button.type = 'button'
                button.textContent = label

                button.addEventListener(
                    'click',
                    onClick
                )

                this.actions.append(button)
            }

        if (this.step === 1 && this.atom.neutrons === 8) {

            add(
                text(this.language, 'addNeutron'),
                () => {

                    this.atom = addNeutron(this.atom)
                    this.feedback =
                        text(this.language, 'neutronAsk')
                    this.render()
                }
            )
        }

        if (this.step === 1 && this.atom.neutrons === 9) {

            add(
                text(this.language, 'stayed'),
                () => {

                    this.feedback =
                        text(this.language, 'neutronYes')
                    this.render()
                }
            )

            add(
                text(this.language, 'moved'),
                () => {

                    this.feedback =
                        text(this.language, 'neutronNo')
                    this.render()
                }
            )

            add(
                text(this.language, 'steps')[2],
                () => this.setStep(2, this.atom)
            )
        }

        if (this.step === 0) {

            add(
                text(this.language, 'steps')[1],
                () => this.setStep(1, { ...OXYGEN_SAMPLE })
            )
        }

        if (this.step === 2 && this.atom.electrons === 8) {

            add(
                text(this.language, 'addElectron'),
                () => {

                    this.atom = addElectron(this.atom)
                    this.feedback =
                        text(this.language, 'ionAsk')
                    this.render()
                }
            )
        }

        if (this.step === 2 && this.atom.electrons === 9) {

            add(
                text(this.language, 'steps')[3],
                () => this.setStep(3, { ...CARBON_12 })
            )
        }

        if (this.step === 3 && !this.askingIsotopeWhy) {

            add(
                text(this.language, 'isotopes'),
                () => this.answerIsotope('isotopes')
            )

            add(
                text(this.language, 'different'),
                () => this.answerIsotope('different')
            )

            add(
                text(this.language, 'sameMass'),
                () => this.answerIsotope('same-mass')
            )
        }

        if (this.askingIsotopeWhy) {

            add(
                text(this.language, 'sameProtons'),
                () => this.answerWhy('same-protons')
            )

            add(
                text(this.language, 'sameNeutrons'),
                () => this.answerWhy('same-neutrons')
            )

            add(
                text(this.language, 'sameA'),
                () => this.answerWhy('same-mass-number')
            )
        }
    }


    answerIsotope(
        choice
    ) {

        if (gradeIsotopeRelation(choice)) {
            this.askingIsotopeWhy = true
            this.feedback =
                text(this.language, 'why')
        } else {
            this.feedback =
                text(this.language, 'isotopeNo')
        }

        this.render()
    }


    answerWhy(
        choice
    ) {

        this.feedback =
            text(
                this.language,
                gradeIsotopeReason(choice)
                    ? 'isotopeYes'
                    : 'isotopeNo'
            )

        this.render()
    }


    factRows(
        atom,
        language,
        titleAr,
        titleEn
    ) {

        const described =
            describeAtom(atom)

        const element =
            described.element

        const name =
            language === 'ar'
                ? element.nameAr
                : element.nameEn

        const heading =
            titleAr
                ? (
                    language === 'ar'
                        ? titleAr
                        : titleEn
                )
                : `${element.symbol} · ${name}`

        return [
            [text(language, 'exercise'), heading],
            [
                text(language, 'category'),
                CATEGORY_LABELS[element.category][language]
            ],
            [text(language, 'period'), String(element.period)],
            [text(language, 'group'), String(element.group)],
            [text(language, 'relative'), String(element.relativeAtomicMass)],
            [text(language, 'protons'), String(atom.protons)],
            [text(language, 'neutrons'), String(atom.neutrons)],
            [
                text(language, 'electrons'),
                this.cloudHidden
                    ? '—'
                    : String(atom.electrons)
            ],
            [text(language, 'massNumber'), String(described.massNumber)],
            [
                text(language, 'charge'),
                described.charge > 0
                    ? `+${described.charge}`
                    : String(described.charge)
            ]
        ]
    }


    renderSchematic(
        atom,
        title
    ) {

        const card =
            document.createElement('figure')

        card.className = 'awtaar-periodic-atom'

        const caption =
            document.createElement('figcaption')

        caption.textContent = title

        const nucleus =
            document.createElement('div')

        nucleus.className = 'awtaar-periodic-nucleus'
        nucleus.textContent =
            `${atom.protons}p · ${atom.neutrons}n`

        card.append(caption, nucleus)

        if (!this.cloudHidden) {

            const cloud =
                document.createElement('div')

            cloud.className = 'awtaar-periodic-cloud'

            const counts =
                shellCounts(atom.electrons)

            counts.shells.forEach(
                count => {

                    if (count === 0) {
                        return
                    }

                    const shell =
                        document.createElement('div')

                    shell.className = 'awtaar-periodic-shell'

                    for (let index = 0; index < count; index += 1) {

                        const dot =
                            document.createElement('span')

                        dot.style.setProperty('--i', String(index))
                        dot.style.setProperty('--n', String(count))
                        shell.append(dot)
                    }

                    cloud.append(shell)
                }
            )

            card.append(cloud)
        }

        return card
    }


    render() {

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

        this.lead.textContent =
            text(language, 'fromAtom')

        this.stepList.replaceChildren()

        text(language, 'steps').forEach(
            (label, index) => {

                const item =
                    document.createElement('li')

                item.textContent = label

                if (index === this.step) {
                    item.setAttribute('aria-current', 'step')
                }

                this.stepList.append(item)
            }
        )

        const prompts = [
            'unnamed',
            this.atom.neutrons === 8
                ? 'addNeutron'
                : 'neutronAsk',
            this.atom.electrons === 8
                ? 'addElectron'
                : 'ionAsk',
            'isotopeAsk'
        ]

        this.prompt.textContent =
            this.askingIsotopeWhy
                ? text(language, 'why')
                : text(language, prompts[this.step])

        this.legend.replaceChildren()

        this.legend.setAttribute(
            'aria-label',
            text(language, 'legend')
        )

        Object.entries(CATEGORY_LABELS).forEach(
            ([id, labels]) => {

                const item =
                    document.createElement('li')

                item.className =
                    `is-${id}`

                item.textContent =
                    labels[language]

                this.legend.append(item)
            }
        )

        this.renderActions()

        this.cells.forEach(
            (button, z) => {

                const element =
                    ELEMENTS.find(
                        item => item.z === z
                    )

                const name =
                    language === 'ar'
                        ? element.nameAr
                        : element.nameEn

                const category =
                    CATEGORY_LABELS[element.category][language]

                button.setAttribute(
                    'aria-label',
                    `${element.symbol}, ${name}, ${category}, ${element.z}`
                )

                button.classList.toggle(
                    'is-selected',
                    z === this.selectedZ
                )

                button.classList.toggle(
                    'is-target',
                    z === this.atom.protons
                )
            }
        )

        this.schematic.replaceChildren()

        if (this.step === 3) {

            this.schematic.append(
                this.renderSchematic(
                    CARBON_12,
                    language === 'ar'
                        ? 'كربون-12'
                        : 'Carbon-12'
                ),
                this.renderSchematic(
                    CARBON_14,
                    language === 'ar'
                        ? 'كربون-14'
                        : 'Carbon-14'
                )
            )

            this.isotopeBox.hidden = false
        } else {

            const described =
                describeAtom(this.atom)

            const kind =
                described.charge === 0
                    ? text(language, 'neutral')
                    : text(language, 'ion')

            this.schematic.append(
                this.renderSchematic(
                    this.atom,
                    `${described.element.symbol} · ${kind}`
                )
            )

            this.isotopeBox.hidden = true
        }

        if (this.cloudHidden) {

            const hidden =
                document.createElement('p')

            hidden.textContent =
                text(language, 'cloudHidden')

            this.schematic.append(hidden)
        }

        const rows =
            this.step === 3
                ? [
                    ...this.factRows(CARBON_12, language, 'كربون-12', 'Carbon-12'),
                    ...this.factRows(CARBON_14, language, 'كربون-14', 'Carbon-14')
                ]
                : this.factRows(
                    this.atom,
                    language
                )

        this.facts.replaceChildren()

        rows.forEach(
            ([label, value]) => {

                const dt = document.createElement('dt')
                const dd = document.createElement('dd')
                dt.textContent = label
                dd.textContent = value
                dd.dir =
                    label === (language === 'ar' ? 'العنصر المحدد' : 'Selected element')
                        ? 'ltr'
                        : ''
                this.facts.append(dt, dd)
            }
        )

        this.note.textContent =
            text(language, 'massNote')

        this.shellNote.textContent =
            text(language, 'shellNote')

        this.feedbackNode.textContent =
            this.feedback

        this.keys.textContent =
            `${text(language, 'pick')} ${text(language, 'keys')}`

        this.source.textContent =
            text(language, 'source')
    }


    updateLanguage() {

        this.language =
            getLanguage() === 'en' ? 'en' : 'ar'

        this.feedback = ''
        this.render()
    }


    show() {

        this.visible = true
        this.language =
            getLanguage() === 'en' ? 'en' : 'ar'

        this.container.hidden = false
        this.render()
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
            typeof this.parent.show === 'function'
        ) {

            this.parent.show()
        }
    }


    update() {}


    setScene() {}


    destroy() {

        this.container.remove()
    }
}
