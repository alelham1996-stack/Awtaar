import { chromium } from 'playwright-core'
import { preview } from 'vite'
import assert from 'node:assert/strict'

const server = await preview({preview: {host: '127.0.0.1', port: 4173}})
const url = server.resolvedUrls.local[0]
let browser
const errors = []
const worlds = {
    physics: '.physics-galaxy-back',
    biology: '.biology-world-back',
    astronomy: '.awtaar-astronomy-world-back',
    earth: '.awtaar-earth-world-back',
    chemistry: '.awtaar-chemistry-back'
}

async function check(mobile) {
    const width = mobile ? 390 : 1366
    const height = mobile ? 844 : 768
    const page = await browser.newPage({viewport: {width, height}, hasTouch: mobile})
    page.setDefaultTimeout(35000)
    page.on('pageerror', e => { errors.push(e.message); console.error(e) })
    await page.route('**/*', route => route.request().url().startsWith(url)
        ? route.continue() : route.abort())
    if (mobile) {
        await page.addInitScript(() => {
            Object.defineProperty(window, 'localStorage', {get() { throw new Error('Unavailable') }})
        })
    }
    if (!mobile) {
        await page.goto(url + '?auth=preview')
        await page.click('[data-auth-mode="signup"]')
        await page.waitForSelector('#awtaar-auth-username')
        await page.click('[data-auth-language]')
        await page.waitForFunction(() => document.querySelector('#awtaar-auth').dir === 'ltr')
        await page.click('[data-auth-mode="login"]')
        await page.click('.awtaar-auth-submit')
        await page.waitForFunction(() => document.activeElement.id === 'awtaar-auth-email')
        assert.ok(await page.locator('.awtaar-auth-message').textContent())
        await page.click('[data-auth-language]')
        console.log('Auth preview, language and empty form passed')
    }
    await page.goto(url)
    await page.waitForSelector('.awtaar-explore-button')
    const metrics = await page.evaluate(() => ({
        nodes: document.querySelectorAll('*').length,
        canvases: document.querySelectorAll('canvas').length,
        lang: document.documentElement.lang, dir: document.documentElement.dir,
        worldsLoaded: performance.getEntriesByType('resource').filter(r => /WorldUI-|GalaxyUI-/.test(r.name)).length
    }))
    console.log(width, metrics)
    assert.equal(metrics.worldsLoaded, 0)
    assert.equal(metrics.lang, 'ar')
    assert.equal(metrics.dir, 'rtl')
    await page.setViewportSize({width: height, height: width})
    await page.waitForFunction(() => document.querySelector('body > canvas').width === innerWidth)
    await page.setViewportSize({width, height})
    await page.waitForFunction(() => document.querySelector('body > canvas').height === innerHeight)
    await page.click('.awtaar-language-button')
    await page.waitForFunction(() => document.documentElement.lang === 'en' && document.documentElement.dir === 'ltr')
    if (!mobile) await page.click('.awtaar-language-button')
    await page.click('.awtaar-explore-button')
    await page.click('[data-section="galaxies"]')
    for (const key of [...Object.keys(worlds), 'physics']) {
        console.log(width, key)
        await page.click('[data-galaxy="' + key + '"]')
        await page.click(worlds[key])
        await page.waitForSelector('#awtaar-galaxies.visible')
    }
    assert.equal(await page.locator(worlds.physics).count(), 1)
    await page.click('.awtaar-galaxies-back')
    await page.click('.awtaar-exploration-back')
    await page.waitForSelector('.awtaar-explore-button:enabled')
    if (!mobile) {
        // A failed dynamic import must not leave the entire menu disabled.
        await page.reload()
        await page.route('**/PhysicsGalaxyUI-*.js', route => route.abort())
        await page.click('.awtaar-explore-button')
        await page.click('[data-section="galaxies"]')
        await page.click('[data-galaxy="physics"]')
        await page.waitForSelector('.awtaar-galaxies-subtitle[role="alert"]')
        await page.click('[data-galaxy="chemistry"]')
        await page.waitForSelector(worlds.chemistry)
        console.log('Navigation recovered from blocked physics module')
    }
    await page.close()
}

try {
    browser = await chromium.launch({
        executablePath: process.env.CHROMIUM_PATH,
        args: ['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader']
    })
    await check(false)
    await check(true)
    assert.deepEqual(errors, [])
} finally {
    await browser?.close()
    await server.close()
}
