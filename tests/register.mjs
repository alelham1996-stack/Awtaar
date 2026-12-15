import { register } from 'node:module'

register(
    new URL('./css-hook.mjs', import.meta.url)
)
