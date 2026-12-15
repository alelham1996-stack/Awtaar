import { getLanguage, setLanguage } from '../locales/i18n.js'
import ar from '../locales/ar.js'

import en from '../locales/en.js'


export default class LanguageSystem {

    constructor() {

        /*
         * اللغات المتاحة
         */

        this.languages = {

            ar: ar,

            en: en

        }


        /*
         * قراءة اللغة المحفوظة
         */

        this.applyDirection()


        console.log(
            `🌐 Awtaar Language: ${this.currentLanguage}`
        )

    }


    /*
     * الحصول على اللغة الحالية
     */

    get currentLanguage() { return getLanguage() }

    getLanguage() {

        return this.currentLanguage

    }


    /*
     * الحصول على بيانات اللغة
     */

    getTranslations() {

        return this.languages[
            this.currentLanguage
        ]

    }


    /*
     * الحصول على نص محدد
     *
     * مثال:
     *
     * language.get('platform.title')
     */

    get(path) {

        const translations =
            this.getTranslations()


        const parts =
            path.split('.')


        let value =
            translations


        for (
            const part of parts
        ) {

            if (
                value &&
                value[part] !== undefined
            ) {

                value =
                    value[part]

            }

            else {

                console.warn(
                    `🌐 Missing translation: ${path}`
                )

                return path

            }

        }


        return value

    }


    /*
     * تغيير اللغة
     */

    setLanguage(
        language
    ) {

        /*
         * التأكد من وجود اللغة
         */

        if (
            !Object.hasOwn(this.languages, language)
        ) {

            console.warn(
                `🌐 Language "${language}" is not available.`
            )

            return

        }


        /*
         * منع إعادة تحميل غير ضرورية
         */

        if (
            this.currentLanguage ===
            language
        ) {

            return

        }


        /*
         * حفظ اللغة

         */

        if (!setLanguage(language)) return

        this.applyDirection()


        /*
         * إعلام الواجهة

         */

        window.dispatchEvent(

            new CustomEvent(
                'awtaar-language-changed',
                {

                    detail: {

                        language:
                            language

                    }

                }
            )

        )


        console.log(
            `🌐 Awtaar Language Changed: ${language}`
        )

    }


    /*
     * تغيير اتجاه الصفحة

     */

    applyDirection() {

        document.documentElement.lang = this.currentLanguage
        document.documentElement.dir = this.currentLanguage === 'ar' ? 'rtl' : 'ltr'
        document.body.dir = document.documentElement.dir

    }


    /*
     * تبديل اللغة

     */

    toggleLanguage() {

        const nextLanguage =
            this.currentLanguage === 'ar'

                ? 'en'

                : 'ar'


        this.setLanguage(
            nextLanguage
        )

    }

}