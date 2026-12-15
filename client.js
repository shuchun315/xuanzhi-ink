/**
 * 宣纸墨韵 — a dual-mode rice-paper palette and a whisper of fibre texture.
 * The theme service owns the colors; the shell overlay carries the paper grain.
 */
window.__ModuleLoader__.load({
  id: '@local/xuanzhi-ink',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const LAYER_SOURCE = '@local/xuanzhi-ink'

    // Each entry carries both modes: the host picks the one matching the
    // active theme's colorScheme, so system / light / dark all keep working.
    const TOKENS = {
      // Paper, ink, and the seal accent: the theme service's core tokens.
      '--dsw-alias-bg-base': { light: '#F4EEE1', dark: '#181613' },
      '--dsw-alias-bg-layer-1': { light: '#FBF7ED', dark: '#221F1A' },
      '--dsw-alias-bg-layer-2': { light: '#EFE5D3', dark: '#2B2620' },
      '--dsw-alias-bg-overlay': { light: '#FFFBF2', dark: '#352E25' },
      '--dsw-alias-border-l1': { light: 'rgba(82, 62, 36, 0.14)', dark: 'rgba(237, 220, 191, 0.10)' },
      '--dsw-alias-border-l2': { light: 'rgba(82, 62, 36, 0.24)', dark: 'rgba(237, 220, 191, 0.18)' },
      '--dsw-alias-brand-primary': { light: '#9D3B28', dark: '#E5AE8A' },
      '--dsw-alias-label-primary': { light: '#2B2620', dark: '#EDE5D5' },
      '--dsw-alias-label-secondary': { light: '#675D4F', dark: '#B8AB94' },
      // The send/stop control and failed-attachment chip pair this ink with
      // saturated fills: white on cinnabar in light, dark ink on warm apricot in dark.
      '--dsw-alias-label-on-color': { light: '#FFFFFF', dark: '#2B2620' },
      '--dsw-alias-state-error-primary': { light: '#A93A2E', dark: '#F09280' },
      '--dsw-alias-state-idle-primary': { light: '#C9BAA1', dark: '#776B5B' },
      '--dsw-alias-state-success-primary': { light: '#3F6A4B', dark: '#8DB995' },
      '--dsw-alias-state-warn-primary': { light: '#8E5B14', dark: '#E2AF6A' },
      '--dsw-specific-sidebar-fill': { light: '#EAE0CD', dark: '#13110F' },

      // Companion semantic tokens: cards, nested surfaces, and borders.
      '--dsw-alias-bg-layer-3': { light: '#E8DDCA', dark: '#342D24' },
      '--dsw-alias-bg-skeleton': { light: 'rgba(88, 63, 31, 0.08)', dark: 'rgba(243, 224, 190, 0.07)' },
      '--dsw-alias-bg-module-platform': { light: '#F7F0E2', dark: '#211D18' },
      '--dsw-alias-border-l3': { light: 'rgba(82, 62, 36, 0.30)', dark: 'rgba(237, 220, 191, 0.26)' },
      '--dsw-alias-border-l4': { light: 'rgba(82, 62, 36, 0.38)', dark: 'rgba(237, 220, 191, 0.34)' },
      '--dsw-alias-border-selected': { light: '#A88A66', dark: '#C8B08C' },
      '--dsw-alias-card-fill': { light: '#FAF4E7', dark: '#24201A' },
      '--dsw-alias-card-fill-hover': { light: '#F2E8D5', dark: '#2D2720' },
      '--dsw-alias-appearance-selected-border': { light: '#8E7B61', dark: '#C8B596' },
      '--dsw-alias-interactive-bg-hover': { light: 'rgba(92, 66, 34, 0.08)', dark: 'rgba(238, 216, 181, 0.08)' },
      '--dsw-alias-interactive-bg-active': { light: 'rgba(92, 66, 34, 0.13)', dark: 'rgba(238, 216, 181, 0.14)' },
      '--dsw-alias-interactive-bg-hover-solid': { light: '#EFE5D3', dark: '#2B2620' },
      '--dsw-alias-interactive-bg-hover-accent': { light: 'rgba(157, 59, 40, 0.10)', dark: 'rgba(229, 174, 138, 0.14)' },
      '--dsw-alias-button-primary-hover': { light: '#812F21', dark: '#F0C1A1' },
      '--dsw-alias-button-primary-dimmed': { light: '#E7D8C5', dark: '#57453A' },
      '--dsw-alias-button-elevated-fill': { light: '#FDF9F0', dark: '#2C2720' },
      '--dsw-alias-button-floating-fill': { light: '#FDF9F0', dark: '#2B2620' },
      '--dsw-alias-button-floating-hover': { light: '#F2E9D8', dark: '#372F25' },
      '--dsw-alias-button-ghost-active-border': { light: '#B3A184', dark: '#86745F' },
      '--dsw-alias-button-ghost-active-fill': { light: '#ECE1CE', dark: '#3A3228' },
      '--dsw-alias-button-ghost-active-hover': { light: '#E3D5BD', dark: '#473D30' },
      '--dsw-alias-button-info-fill': { light: '#9D3B28', dark: '#E5AE8A' },
      '--dsw-alias-button-info-hover': { light: '#812F21', dark: '#F0C1A1' },
      '--dsw-alias-brand-primary-new-colorprimary-new-color': { light: '#9D3B28', dark: '#E5AE8A' },

      // Supporting type, links, menu icons, focus/info, and activity emphasis.
      '--dsw-alias-label-tertiary': { light: '#6A5E50', dark: '#A69985' },
      '--dsw-alias-label-caption': { light: '#6A5E50', dark: '#A69985' },
      '--dsw-alias-label-primary-dimmed': { light: '#352F27', dark: '#E5DBC8' },
      '--dsw-alias-label-deep-diving': { light: '#8C3C2C', dark: '#D8A78C' },
      '--dsw-alias-label-deep-diving-shimmer': { light: '#B78168', dark: '#F0D2BC' },
      '--dsw-alias-brand-text': { light: '#9D3B28', dark: '#E5AE8A' },
      '--dsw-alias-link': { light: '#8D3D2B', dark: '#E8B38E' },
      '--dsw-alias-menu-icon': { light: '#4D4337', dark: '#D8C9AF' },
      '--dsw-alias-state-business-primary': { light: '#9D3B28', dark: '#E5AE8A' },
      '--dsw-alias-state-business-tertiary': { light: '#F0E1D3', dark: '#4A352B' },
      '--dsw-alias-toast-bg': { light: '#2F2820', dark: '#2F2820' },
      '--dsw-alias-toast-action': { light: '#F0C1A0', dark: '#F0C1A0' },
      '--dsw-alias-trajectory-accent': { light: '#9D3B28', dark: '#E5AE8A' },
      '--dsw-alias-chart-messages': { light: '#A86045', dark: '#DCA083' },

      // Reading surfaces: code, quotations, tags, menus, and the composer bubble.
      '--dsw-alias-markdown-code-block': { light: '#EDE3D0', dark: '#211C17' },
      '--dsw-alias-markdown-code-block-banner': { light: '#E7DBC6', dark: '#2A231C' },
      '--dsw-alias-markdown-inline-code': { light: '#ECE1CD', dark: '#2A231C' },
      '--dsw-alias-markdown-citation': { light: '#EADFCA', dark: '#2C251D' },
      '--dsw-alias-markdown-tag': { light: '#E9DEC9', dark: '#2D251D' },
      '--dsw-alias-markdown-placeholder': { light: '#F1E8D7', dark: '#241F19' },
      '--dsw-menu-surface-fill': { light: 'rgba(255, 251, 242, 0.82)', dark: 'rgba(42, 36, 29, 0.80)' },
      '--dsw-alias-menu-group-header-fill': { light: 'rgba(249, 243, 231, 0.96)', dark: 'rgba(36, 31, 25, 0.96)' },
      '--dsw-specific-bubble': { light: '#ECE0CA', dark: '#2B241C' },
      '--dsw-specific-bubble-highlight': { light: '#E1CEB0', dark: '#3D3124' },
      '--dsw-specific-sidebar-nav-item-active': { light: '#E4D7C0', dark: '#2B251D' },
      '--dsw-specific-sidebar-nav-item-active-accent': { light: '#DCCAA9', dark: '#3D3325' },
      '--dsw-specific-input-major': { light: '#FCF8EE', dark: '#24201A' },
      '--dsw-specific-selector': { light: '#EFE5D3', dark: '#2D2720' },
      '--dsw-specific-tip': { light: '#F0E6D3', dark: '#2E271F' },
    }

    const TEXTURE_STYLES = ['plain', 'fibre', 'cloud', 'laid']
    const DEFAULT_SKIN = Object.freeze({ texture: 'fibre', textureStrength: 75, tone: 50 })
    const CONFIG_NAMESPACE = 'xuanzhi-ink'
    const LOCALE_NAMESPACE = 'xuanzhiInk'
    const STYLE_COPY = {
      plain: { name: 'plainName', note: 'plainNote' },
      fibre: { name: 'fibreName', note: 'fibreNote' },
      cloud: { name: 'cloudName', note: 'cloudNote' },
      laid: { name: 'laidName', note: 'laidNote' },
    }

    function normalizeSkin(value) {
      const source = value !== null && typeof value === 'object' ? value : {}
      const integer = (candidate, fallback) => {
        const number = typeof candidate === 'number' && Number.isFinite(candidate) ? candidate : fallback
        return Math.max(0, Math.min(100, Math.round(number)))
      }
      return {
        texture: TEXTURE_STYLES.includes(source.texture) ? source.texture : DEFAULT_SKIN.texture,
        textureStrength: integer(source.textureStrength, DEFAULT_SKIN.textureStrength),
        tone: integer(source.tone, DEFAULT_SKIN.tone),
      }
    }

    // 色彩浓淡 only moves chroma, not lightness; text/surface contrast stays
    // inside the palette's tested range at every slider value.
    const TONE_SURFACES = new Set([
      '--dsw-alias-bg-base', '--dsw-alias-bg-layer-1', '--dsw-alias-bg-layer-2',
      '--dsw-alias-bg-layer-3', '--dsw-alias-bg-overlay', '--dsw-alias-bg-module-platform',
      '--dsw-alias-card-fill', '--dsw-alias-card-fill-hover',
      '--dsw-alias-button-elevated-fill', '--dsw-alias-button-floating-fill',
      '--dsw-alias-button-floating-hover', '--dsw-alias-button-ghost-active-fill',
      '--dsw-alias-button-ghost-active-hover', '--dsw-alias-interactive-bg-hover-solid',
      '--dsw-alias-state-business-tertiary', '--dsw-alias-markdown-code-block',
      '--dsw-alias-markdown-code-block-banner', '--dsw-alias-markdown-inline-code',
      '--dsw-alias-markdown-citation', '--dsw-alias-markdown-tag',
      '--dsw-alias-markdown-placeholder', '--dsw-specific-sidebar-fill',
      '--dsw-specific-bubble', '--dsw-specific-bubble-highlight',
      '--dsw-specific-sidebar-nav-item-active', '--dsw-specific-sidebar-nav-item-active-accent',
      '--dsw-specific-selector', '--dsw-specific-tip', '--dsw-specific-input-major',
    ])
    const TONE_ACCENTS = new Set([
      '--dsw-alias-brand-primary', '--dsw-alias-brand-text', '--dsw-alias-link',
      '--dsw-alias-state-business-primary', '--dsw-alias-button-info-fill',
      '--dsw-alias-button-info-hover', '--dsw-alias-button-primary-hover',
      '--dsw-alias-trajectory-accent',
      '--dsw-alias-brand-primary-new-colorprimary-new-color',
    ])

    function hexToHsl(hex) {
      const value = parseInt(hex.slice(1), 16)
      const red = ((value >> 16) & 255) / 255
      const green = ((value >> 8) & 255) / 255
      const blue = (value & 255) / 255
      const max = Math.max(red, green, blue)
      const min = Math.min(red, green, blue)
      const delta = max - min
      const light = (max + min) / 2
      let hue = 0
      let sat = 0
      if (delta !== 0) {
        sat = delta / (1 - Math.abs(2 * light - 1))
        if (max === red) hue = ((green - blue) / delta) % 6
        else if (max === green) hue = (blue - red) / delta + 2
        else hue = (red - green) / delta + 4
        hue *= 60
        if (hue < 0) hue += 360
      }
      return [hue, sat * 100, light * 100]
    }

    function hslToHex(hue, sat, light) {
      const saturation = Math.max(0, Math.min(100, sat)) / 100
      const lightness = Math.max(0, Math.min(100, light)) / 100
      const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation
      const x = chroma * (1 - Math.abs((hue / 60) % 2 - 1))
      const m = lightness - chroma / 2
      let red = 0
      let green = 0
      let blue = 0
      if (hue < 60) { red = chroma; green = x }
      else if (hue < 120) { red = x; green = chroma }
      else if (hue < 180) { green = chroma; blue = x }
      else if (hue < 240) { green = x; blue = chroma }
      else if (hue < 300) { red = x; blue = chroma }
      else { red = chroma; blue = x }
      const channel = (part) => Math.round((part + m) * 255).toString(16).padStart(2, '0')
      return `#${channel(red)}${channel(green)}${channel(blue)}`.toUpperCase()
    }

    function toneColor(hex, tone, dark, accent) {
      if (tone === 50) return hex
      const direction = (tone - 50) / 50
      const [hue, sat, light] = hexToHsl(hex)
      const gain = accent ? 0.24 : dark ? 0.55 : 0.65
      return hslToHex(hue, sat * (1 + gain * direction), light)
    }

    function buildTokens(tone) {
      if (tone === 50) return TOKENS
      const tokens = {}
      for (const [name, value] of Object.entries(TOKENS)) {
        if (TONE_ACCENTS.has(name)) {
          tokens[name] = {
            light: toneColor(value.light, tone, false, true),
            dark: toneColor(value.dark, tone, true, true),
          }
        } else if (TONE_SURFACES.has(name)) {
          tokens[name] = {
            light: toneColor(value.light, tone, false, false),
            dark: toneColor(value.dark, tone, true, false),
          }
        } else {
          tokens[name] = value
        }
      }
      return tokens
    }

    const SETTINGS_COPY = {
      zh: {
        nav: '宣纸墨韵',
        title: '宣纸墨韵 · 宣纸皮肤',
        intro: '选一款纸面底纹，调出合眼的浓淡。改动即时生效，深、浅色分别呈现。',
        textureTitle: '底纹样式',
        textureDesc: '四款纸面质感，都只轻轻留在纸上。',
        plainName: '素笺',
        plainNote: '无纹，只留纸色',
        fibreName: '细纤维',
        fibreNote: '细纤维与微颗粒',
        cloudName: '云絮',
        cloudNote: '淡墨云斑',
        laidName: '帘纹',
        laidNote: '竹帘抄纸的细横纹',
        strengthTitle: '纸纹显隐',
        strengthDesc: '数值越高，纸纹越容易辨认。',
        strengthPlain: '素笺无底纹；选用其他样式后可调显隐。',
        strengthLabel: '纸纹显隐',
        strengthLow: '隐',
        strengthHigh: '显',
        toneTitle: '色彩浓淡',
        toneDesc: '清淡则近中性，浓郁则纸色与朱砂更温润丰厚。',
        toneLabel: '色彩浓淡',
        toneLow: '清淡',
        toneHigh: '浓郁',
        reset: '恢复默认',
        autoSave: '更改会即时保存到本机配置。',
        loading: '正在读取皮肤配置…',
        unavailable: '宿主尚未提供皮肤配置。',
        readOnly: '当前配置只读，暂时无法更改。',
        saveFailed: '未能保存这项更改，请稍后再试。',
      },
      en: {
        nav: 'Xuan paper and ink',
        title: 'Xuan Paper Skin · Xuanzhi Ink',
        intro: 'Pick a paper texture and tune the tint. Changes apply at once in light and dark.',
        textureTitle: 'Texture design',
        textureDesc: 'Four quiet paper surfaces.',
        plainName: 'Plain',
        plainNote: 'Paper colour alone',
        fibreName: 'Fine fibre',
        fibreNote: 'Fine fibres and speckle',
        cloudName: 'Cloud wash',
        cloudNote: 'Soft, clouded mottling',
        laidName: 'Laid lines',
        laidNote: 'Fine bamboo-screen lines',
        strengthTitle: 'Texture visibility',
        strengthDesc: 'Higher values make the grain easier to see.',
        strengthPlain: 'Plain paper has no grain; choose another texture to adjust its visibility.',
        strengthLabel: 'Texture visibility',
        strengthLow: 'Subtle',
        strengthHigh: 'Visible',
        toneTitle: 'Colour depth',
        toneDesc: 'Pale keeps the tint neutral; rich warms the paper and cinnabar.',
        toneLabel: 'Colour depth',
        toneLow: 'Pale',
        toneHigh: 'Rich',
        reset: 'Reset to defaults',
        autoSave: 'Changes are saved to this profile as you go.',
        loading: 'Loading skin settings…',
        unavailable: 'The Host has not exposed these settings yet.',
        readOnly: 'This configuration is read-only right now.',
        saveFailed: 'Could not save this change. Please try again.',
      },
    }

    // A self-contained, tileable paper grain: a low-frequency wash, fine
    // fibres, and a soft speckle. Both variants are generated from fixed seeds
    // so the surface stays identical between reloads.
    const TILE_SIZE = 360
    function seededRandom(seed) {
      let state = seed >>> 0
      return () => {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0
        return state / 4294967296
      }
    }

    function paperGrain(pigment, fibreColor, seed) {
      const random = seededRandom(seed)
      const fibres = []
      for (let index = 0; index < 8; index++) {
        const x = 16 + random() * (TILE_SIZE - 32)
        const y = 16 + random() * (TILE_SIZE - 32)
        const angle = random() * Math.PI
        const length = 5 + random() * 17
        const bend = (random() - 0.5) * 7
        const endX = Math.max(3, Math.min(TILE_SIZE - 3, x + Math.cos(angle) * length))
        const endY = Math.max(3, Math.min(TILE_SIZE - 3, y + Math.sin(angle) * length))
        const controlX = (x + endX) / 2 - Math.sin(angle) * bend
        const controlY = (y + endY) / 2 + Math.cos(angle) * bend
        const width = (0.40 + random() * 0.35).toFixed(2)
        const opacity = (0.07 + random() * 0.10).toFixed(2)
        fibres.push(
          `<path d="M${x.toFixed(1)} ${y.toFixed(1)}Q${controlX.toFixed(1)} ${controlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}" stroke-width="${width}" stroke-opacity="${opacity}"/>`,
        )
      }
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE_SIZE}" height="${TILE_SIZE}" viewBox="0 0 ${TILE_SIZE} ${TILE_SIZE}">`
        + '<defs>'
        + `<filter id="wash" x="0" y="0" width="${TILE_SIZE}" height="${TILE_SIZE}" filterUnits="userSpaceOnUse">`
        + `<feTurbulence type="fractalNoise" baseFrequency="0.014 0.021" numOctaves="2" seed="${seed}" stitchTiles="stitch"/>`
        + `<feColorMatrix type="matrix" values="0 0 0 0 ${pigment[0]} 0 0 0 0 ${pigment[1]} 0 0 0 0 ${pigment[2]} 0 0 0 0.30 0"/>`
        + '</filter>'
        + `<filter id="grain" x="0" y="0" width="${TILE_SIZE}" height="${TILE_SIZE}" filterUnits="userSpaceOnUse">`
        + `<feTurbulence type="fractalNoise" baseFrequency="0.86" numOctaves="2" seed="${seed + 11}" stitchTiles="stitch"/>`
        + `<feColorMatrix type="matrix" values="0 0 0 0 ${pigment[0]} 0 0 0 0 ${pigment[1]} 0 0 0 0 ${pigment[2]} 0 0 0 0.24 0"/>`
        + '</filter>'
        + '</defs>'
        + `<rect width="${TILE_SIZE}" height="${TILE_SIZE}" filter="url(#wash)" opacity="0.40"/>`
        + `<rect width="${TILE_SIZE}" height="${TILE_SIZE}" filter="url(#grain)" opacity="0.30"/>`
        + `<g fill="none" stroke="${fibreColor}" stroke-linecap="round">${fibres.join('')}</g>`
        + '</svg>'
      return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`
    }

    const LIGHT_PAPER_GRAIN = paperGrain([0.42, 0.34, 0.24], '#6B5A42', 23)
    const DARK_PAPER_GRAIN = paperGrain([0.95, 0.88, 0.76], '#F2E2C6', 41)

    function noiseFilter(id, frequency, octaves, seed, pigment, alpha) {
      return `<filter id="${id}" x="0" y="0" width="${TILE_SIZE}" height="${TILE_SIZE}" filterUnits="userSpaceOnUse">`
        + `<feTurbulence type="fractalNoise" baseFrequency="${frequency}" numOctaves="${octaves}" seed="${seed}" stitchTiles="stitch"/>`
        + `<feColorMatrix type="matrix" values="0 0 0 0 ${pigment[0]} 0 0 0 0 ${pigment[1]} 0 0 0 0 ${pigment[2]} 0 0 0 ${alpha} 0"/>`
        + '</filter>'
    }

    function cloudGrain(pigment, seed) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE_SIZE}" height="${TILE_SIZE}" viewBox="0 0 ${TILE_SIZE} ${TILE_SIZE}">`
        + '<defs>'
        + noiseFilter('wash', '0.007 0.012', 3, seed, pigment, 0.32)
        + noiseFilter('wisp', '0.028 0.042', 2, seed + 7, pigment, 0.18)
        + noiseFilter('grain', '0.62', 2, seed + 19, pigment, 0.12)
        + '</defs>'
        + `<rect width="${TILE_SIZE}" height="${TILE_SIZE}" filter="url(#wash)" opacity="0.38"/>`
        + `<rect width="${TILE_SIZE}" height="${TILE_SIZE}" filter="url(#wisp)" opacity="0.16"/>`
        + `<rect width="${TILE_SIZE}" height="${TILE_SIZE}" filter="url(#grain)" opacity="0.22"/>`
        + '</svg>'
      return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`
    }

    function laidGrain(pigment, fibreColor, seed) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE_SIZE}" height="${TILE_SIZE}" viewBox="0 0 ${TILE_SIZE} ${TILE_SIZE}">`
        + '<defs>'
        + noiseFilter('wash', '0.018 0.04', 2, seed, pigment, 0.18)
        + noiseFilter('grain', '0.82', 2, seed + 13, pigment, 0.16)
        + `<pattern id="laid" width="${TILE_SIZE}" height="6" patternUnits="userSpaceOnUse">`
        + `<path d="M0 1.2H${TILE_SIZE}" fill="none" stroke="${fibreColor}" stroke-width="0.55" stroke-opacity="0.55"/>`
        + `<path d="M0 4.2H${TILE_SIZE}" fill="none" stroke="${fibreColor}" stroke-width="0.35" stroke-opacity="0.28"/>`
        + '</pattern>'
        + '</defs>'
        + `<rect width="${TILE_SIZE}" height="${TILE_SIZE}" filter="url(#wash)" opacity="0.34"/>`
        + `<rect width="${TILE_SIZE}" height="${TILE_SIZE}" filter="url(#grain)" opacity="0.24"/>`
        + `<rect width="${TILE_SIZE}" height="${TILE_SIZE}" fill="url(#laid)" opacity="0.12"/>`
        + `<path d="M90 0V${TILE_SIZE}M270 0V${TILE_SIZE}" fill="none" stroke="${fibreColor}" stroke-width="1.1" stroke-opacity="0.09"/>`
        + '</svg>'
      return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`
    }

    const TEXTURE_IMAGES = {
      fibre: { light: LIGHT_PAPER_GRAIN, dark: DARK_PAPER_GRAIN },
      cloud: {
        light: cloudGrain([0.42, 0.34, 0.24], 7),
        dark: cloudGrain([0.95, 0.88, 0.76], 29),
      },
      laid: {
        light: laidGrain([0.42, 0.34, 0.24], '#6B5A42', 53),
        dark: laidGrain([0.95, 0.88, 0.76], '#F2E2C6', 67),
      },
    }

    const SETTINGS_CSS = `
      .xz-skin-section { display:flex; flex-direction:column; gap:24px; width:100%; min-width:0; padding:8px 0; color:var(--dsw-alias-label-primary); }
      .xz-skin-title { margin:0 0 -4px; font-size:18px; line-height:28px; font-weight:500; }
      .xz-skin-intro { margin:0; font-size:13px; line-height:22px; color:var(--dsw-alias-label-secondary); }
      .xz-skin-group { display:flex; flex-direction:column; gap:10px; min-width:0; }
      .xz-skin-group-title { margin:0; font-size:13px; line-height:22px; font-weight:500; }
      .xz-skin-group-desc { margin:0; font-size:12px; line-height:19px; color:var(--dsw-alias-label-tertiary); }
      .xz-skin-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:12px; }
      @media (max-width:780px) { .xz-skin-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
      .xz-skin-choice { box-sizing:border-box; display:flex; flex-direction:column; align-items:stretch; gap:8px; min-width:0; padding:10px; border:1px solid var(--dsw-alias-border-l2); border-radius:16px; background:var(--dsw-alias-card-fill); color:var(--dsw-alias-label-primary); font:inherit; text-align:left; cursor:pointer; }
      .xz-skin-choice:hover:not(:disabled) { background:var(--dsw-alias-card-fill-hover); }
      .xz-skin-choice:focus-visible { outline:2px solid var(--dsw-alias-state-business-primary); outline-offset:2px; }
      .xz-skin-choice[aria-pressed="true"] { border-color:var(--dsw-alias-brand-primary); box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary); background:var(--dsw-alias-button-ghost-active-fill); }
      .xz-skin-choice:disabled { opacity:.55; cursor:not-allowed; }
      .xz-skin-swatch { display:block; width:100%; height:58px; border-radius:10px; border:1px solid var(--dsw-alias-border-l1); background-color:var(--dsw-alias-bg-base); background-repeat:repeat; background-size:190px 190px; }
      .xz-skin-choice-name { font-size:13px; line-height:20px; font-weight:500; }
      .xz-skin-choice-note { font-size:11px; line-height:17px; color:var(--dsw-alias-label-secondary); }
      .xz-skin-card { padding:0 16px; border:0.5px solid var(--dsw-alias-border-l2); border-radius:var(--dsw-radius-xl); background:var(--dsw-alias-card-fill); }
      .xz-skin-row { display:flex; flex-direction:column; gap:6px; padding:16px 0; }
      .xz-skin-row-head { display:flex; align-items:baseline; justify-content:space-between; gap:12px; }
      .xz-skin-row-label { font-size:14px; line-height:22px; font-weight:500; }
      .xz-skin-row-value { font-size:13px; line-height:20px; color:var(--dsw-alias-label-secondary); font-variant-numeric:tabular-nums; }
      .xz-skin-range { width:100%; height:24px; margin:2px 0 0; accent-color:var(--dsw-alias-brand-primary); cursor:pointer; }
      .xz-skin-range:disabled { cursor:not-allowed; }
      .xz-skin-ends { display:flex; justify-content:space-between; font-size:11px; line-height:17px; color:var(--dsw-alias-label-tertiary); }
      .xz-skin-footer { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; }
      .xz-skin-note { font-size:12px; line-height:19px; color:var(--dsw-alias-label-tertiary); }
      .xz-skin-note-error { color:var(--dsw-alias-state-error-primary); }
      .xz-skin-reset { border:1px solid var(--dsw-alias-border-l2); border-radius:8px; padding:6px 12px; background:transparent; color:var(--dsw-alias-label-secondary); font:inherit; font-size:12px; line-height:18px; cursor:pointer; }
      .xz-skin-reset:hover:not(:disabled) { background:var(--dsw-alias-interactive-bg-hover); color:var(--dsw-alias-label-primary); }
      .xz-skin-reset:focus-visible { outline:2px solid var(--dsw-alias-state-business-primary); outline-offset:2px; }
      .xz-skin-reset:disabled { opacity:.5; cursor:not-allowed; }
    `

    /**
     * The frame-wide paper surface. It follows the same config form as the
     * settings page: loading first means defaults, and a later accepted write
     * swaps the texture or fades it without touching the host's columns.
     */
    function makeGrainOverlay(form, subscribeForm, getFormSnapshot) {
      return function PaperGrain({ useTheme }) {
        const dark = useTheme((snapshot) => snapshot.active.colorScheme === 'dark')
        const snapshot = React.useSyncExternalStore(subscribeForm, getFormSnapshot, getFormSnapshot)
        const skin = normalizeSkin(snapshot.value)
        const image = skin.texture === 'plain' ? null : TEXTURE_IMAGES[skin.texture]?.[dark ? 'dark' : 'light']
        if (image === null || image === undefined || skin.textureStrength === 0) return null
        return h('div', {
          'aria-hidden': 'true',
          style: {
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            userSelect: 'none',
            backgroundImage: image,
            backgroundSize: `${TILE_SIZE}px ${TILE_SIZE}px`,
            backgroundRepeat: 'repeat',
            mixBlendMode: dark ? 'screen' : 'multiply',
            opacity: Math.min(1, skin.textureStrength * (dark ? 0.0115 : 0.012)),
          },
        })
      }
    }

    function makeSettingsSection(form, subscribeForm, getFormSnapshot, translate) {
      return function SkinSettings(props) {
        const t = typeof props.t === 'function' ? props.t : translate
        const dark = props.useTheme((snapshot) => snapshot.active.colorScheme === 'dark')
        const snapshot = React.useSyncExternalStore(subscribeForm, getFormSnapshot, getFormSnapshot)
        const skin = normalizeSkin(snapshot.value)
        const ready = snapshot.status === 'ready' && snapshot.writable
        const plainTexture = skin.texture === 'plain'
        const [toneDraft, setToneDraft] = React.useState(null)
        const [strengthDraft, setStrengthDraft] = React.useState(null)
        const [failed, setFailed] = React.useState(false)
        const toneSequence = React.useRef(0)
        const strengthSequence = React.useRef(0)
        const rootId = React.useId()
        const strengthId = `${rootId}-strength`
        const toneId = `${rootId}-tone`
        const strength = strengthDraft === null ? skin.textureStrength : strengthDraft
        const tone = toneDraft === null ? skin.tone : toneDraft

        const commitSlider = (field, value, sequenceRef, setDraft) => {
          if (!ready) return
          setFailed(false)
          const sequence = ++sequenceRef.current
          setDraft(value)
          form.set(field, value).then((accepted) => {
            if (sequence !== sequenceRef.current) return
            setDraft(null)
            if (!accepted) setFailed(true)
          }, () => {
            if (sequence === sequenceRef.current) {
              setDraft(null)
              setFailed(true)
            }
          })
        }

        const chooseTexture = (texture) => {
          if (!ready) return
          setFailed(false)
          form.set('texture', texture).then((accepted) => {
            if (!accepted) setFailed(true)
          }, () => { setFailed(true) })
        }

        const resetAll = () => {
          if (!ready) return
          setFailed(false)
          toneSequence.current += 1
          strengthSequence.current += 1
          setToneDraft(DEFAULT_SKIN.tone)
          setStrengthDraft(DEFAULT_SKIN.textureStrength)
          form.mutate([
            { op: 'set', path: ['texture'], value: DEFAULT_SKIN.texture },
            { op: 'set', path: ['textureStrength'], value: DEFAULT_SKIN.textureStrength },
            { op: 'set', path: ['tone'], value: DEFAULT_SKIN.tone },
          ]).then((accepted) => {
            setToneDraft(null)
            setStrengthDraft(null)
            if (!accepted) setFailed(true)
          }, () => {
            setToneDraft(null)
            setStrengthDraft(null)
            setFailed(true)
          })
        }

        let status
        if (snapshot.status === 'loading') status = t('loading')
        else if (snapshot.status === 'unavailable') status = t('unavailable')
        else if (!snapshot.writable) status = t('readOnly')
        else if (failed) status = t('saveFailed')
        else status = t('autoSave')

        const choices = TEXTURE_STYLES.map((id) => {
          const copy = STYLE_COPY[id]
          const active = skin.texture === id
          const preview = id === 'plain' ? 'none' : TEXTURE_IMAGES[id][dark ? 'dark' : 'light']
          const swatch = {
            backgroundImage: preview,
            backgroundSize: id === 'laid' ? '240px 240px' : '190px 190px',
          }
          if (id !== 'plain') swatch.backgroundBlendMode = dark ? 'screen' : 'multiply'
          return h('button', {
            key: id,
            type: 'button',
            className: 'xz-skin-choice',
            'aria-pressed': active ? 'true' : 'false',
            disabled: !ready,
            onClick: () => chooseTexture(id),
          },
            h('span', { className: 'xz-skin-swatch', style: swatch }),
            h('span', { className: 'xz-skin-choice-name' }, t(copy.name)),
            h('span', { className: 'xz-skin-choice-note' }, t(copy.note)),
          )
        })

        return h('div', { className: 'xz-skin-section' },
          h('style', null, SETTINGS_CSS),
          h('h2', { className: 'xz-skin-title' }, t('title')),
          h('p', { className: 'xz-skin-intro' }, t('intro')),
          h('section', { className: 'xz-skin-group' },
            h('h3', { className: 'xz-skin-group-title' }, t('textureTitle')),
            h('p', { className: 'xz-skin-group-desc' }, t('textureDesc')),
            h('div', { className: 'xz-skin-grid', role: 'group', 'aria-label': t('textureTitle') }, choices),
          ),
          h('section', { className: 'xz-skin-group' },
            h('h3', { className: 'xz-skin-group-title' }, t('strengthTitle')),
            h('p', { className: 'xz-skin-group-desc' }, t(plainTexture ? 'strengthPlain' : 'strengthDesc')),
            h('div', { className: 'xz-skin-card' },
              h('div', { className: 'xz-skin-row' },
                h('div', { className: 'xz-skin-row-head' },
                  h('label', { className: 'xz-skin-row-label', htmlFor: strengthId }, t('strengthLabel')),
                  h('span', { className: 'xz-skin-row-value' }, `${strength}%`),
                ),
                h('input', {
                  id: strengthId,
                  className: 'xz-skin-range',
                  type: 'range',
                  min: 0,
                  max: 100,
                  step: 1,
                  value: strength,
                  disabled: !ready || plainTexture,
                  onChange: (event) => {
                    commitSlider('textureStrength', Number(event.target.value), strengthSequence, setStrengthDraft)
                  },
                }),
                h('div', { className: 'xz-skin-ends' },
                  h('span', null, t('strengthLow')),
                  h('span', null, t('strengthHigh')),
                ),
              ),
            ),
          ),
          h('section', { className: 'xz-skin-group' },
            h('h3', { className: 'xz-skin-group-title' }, t('toneTitle')),
            h('p', { className: 'xz-skin-group-desc' }, t('toneDesc')),
            h('div', { className: 'xz-skin-card' },
              h('div', { className: 'xz-skin-row' },
                h('div', { className: 'xz-skin-row-head' },
                  h('label', { className: 'xz-skin-row-label', htmlFor: toneId }, t('toneLabel')),
                  h('span', { className: 'xz-skin-row-value' }, `${tone}%`),
                ),
                h('input', {
                  id: toneId,
                  className: 'xz-skin-range',
                  type: 'range',
                  min: 0,
                  max: 100,
                  step: 1,
                  value: tone,
                  disabled: !ready,
                  onChange: (event) => {
                    commitSlider('tone', Number(event.target.value), toneSequence, setToneDraft)
                  },
                }),
                h('div', { className: 'xz-skin-ends' },
                  h('span', null, t('toneLow')),
                  h('span', null, t('toneHigh')),
                ),
              ),
            ),
          ),
          h('div', { className: 'xz-skin-footer' },
            h('span', {
              className: failed ? 'xz-skin-note xz-skin-note-error' : 'xz-skin-note',
              role: failed ? 'alert' : undefined,
            }, status),
            h('button', {
              type: 'button',
              className: 'xz-skin-reset',
              disabled: !ready,
              onClick: resetAll,
            }, t('reset')),
          ),
        )
      }
    }

    return {
      inject: ['theme', 'slots', 'configForms', 'locale'],
      apply(ctx) {
        ctx.effect(
          () => ctx.locale.register(LOCALE_NAMESPACE, SETTINGS_COPY),
          'xuanzhi-ink: settings copy',
        )
        const translate = ctx.locale.bind(LOCALE_NAMESPACE)
        const form = ctx.configForms.get(CONFIG_NAMESPACE)
        const subscribeForm = (listener) => form.subscribe(listener)
        const getFormSnapshot = () => form.getSnapshot()

        let disposeTokens = null
        let appliedTone
        const syncTokens = () => {
          const nextTone = normalizeSkin(form.getSnapshot().value).tone
          if (nextTone === appliedTone) return
          appliedTone = nextTone
          disposeTokens = ctx.theme.overrideTokens(LAYER_SOURCE, buildTokens(nextTone))
        }
        ctx.effect(() => {
          syncTokens()
          const stop = form.subscribe(syncTokens)
          return () => {
            stop()
            if (disposeTokens !== null) {
              disposeTokens()
              disposeTokens = null
            }
          }
        }, 'xuanzhi-ink: adjustable paper-and-ink layer')

        const GrainOverlay = makeGrainOverlay(form, subscribeForm, getFormSnapshot)
        const SettingsSection = makeSettingsSection(form, subscribeForm, getFormSnapshot, translate)

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'xuanzhi-ink.paper-grain',
          order: -100,
        }, GrainOverlay))

        ctx.effect(
          () => ctx.configForms.whileServed([CONFIG_NAMESPACE], () => (
            ctx.slots.inject('settings.section', () => ctx.slots.register({
              name: 'settings.section',
              id: 'xuanzhi-ink',
              order: 30,
              label: () => translate('nav'),
              locale: LOCALE_NAMESPACE,
            }, SettingsSection))
          )),
          'xuanzhi-ink: settings section',
        )
      },
    }
  },
})
