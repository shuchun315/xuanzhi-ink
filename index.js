/**
 * Host half of the skin bundle: declare the durable skin preferences.
 * The browser half applies them to the theme and renders the Settings page.
 */
import Schema from '@deepseek-ai/schemastery'

/** Selectable paper-grain designs. */
export const TEXTURE_STYLES = Object.freeze(['plain', 'fibre', 'cloud', 'laid'])

/** Defaults shared by the schema, the browser fallback, and the reset control. */
export const DEFAULT_SKIN = Object.freeze({
  texture: 'fibre',
  textureStrength: 75,
  tone: 50,
})

export const Config = Schema.object({
  texture: Schema.union(TEXTURE_STYLES).default(DEFAULT_SKIN.texture).volatile(),
  textureStrength: Schema.number().min(0).max(100).step(1).default(DEFAULT_SKIN.textureStrength).volatile(),
  tone: Schema.number().min(0).max(100).step(1).default(DEFAULT_SKIN.tone).volatile(),
})

export function apply(ctx) {
  ctx.inject(['settings'], (child) => {
    child.effect(() => child.settings.configure({ auto: false }, ctx.fiber))
  })
}
