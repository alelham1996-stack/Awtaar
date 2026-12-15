import assert from 'node:assert/strict'
import { globSync } from 'node:fs'
import { createServer } from 'vite'
import { chromium } from 'playwright-core'

// Isolate each WebGL context and its timers, even if a teardown assertion fails.
const files = globSync('src/**/*.js').filter(name =>
    /(?:Experiment|PlateTectonics|QuantumSuperposition)\.js$/.test(name)
).sort()
assert.ok(files.length >= 24)
const server = await createServer({server: {host: '127.0.0.1', hmr: false}})
await server.listen()
const url = server.resolvedUrls.local[0]
let browser
const failures = []
try {
    browser = await chromium.launch({
        executablePath: process.env.CHROMIUM_PATH,
        args: ['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader']
    })
    for (const file of files) {
        const page = await browser.newPage({viewport: {width: 800, height: 600}})
        page.on('pageerror', error => failures.push([file, error.message]))
        try {
            await page.route('**/*', route => {
                const target = route.request().url()
                if (target === url) return route.fulfill({contentType: 'text/html', body: '<!doctype html><body></body>'})
                return target.startsWith(url) ? route.continue() : route.abort()
            })
            await page.goto(url)
            await page.evaluate(async path => {
                const {default: Experiment} = await import('/' + path)
                const experiment = new Experiment()
                if (experiment.show) experiment.show()
                else experiment.start()
                for (const dt of [0, 1 / 60, 1 / 30]) experiment.update(dt)
                experiment.reset?.()
                if (experiment.hide) experiment.hide()
                else experiment.stop()
                experiment.destroy()
                await new Promise(resolve => requestAnimationFrame(resolve))
            }, file)
            console.log('Checked', file)
        } catch (error) {
            failures.push([file, error.message])
            console.error(file, error.message)
        } finally {
            await page.close()
        }
    }
    assert.deepEqual(failures, [])
} finally {
    await browser?.close()
    await server.close()
}
