import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Catppuccin Macchiato palette (https://catppuccin.com/palette). Dark only.
const PALETTE = {
  crust: '#181926',
  mantle: '#1e2030',
  base: '#24273a',
  surface0: '#363a4f',
  overlay1: '#8087a2',
  subtext0: '#a5adcb',
  subtext1: '#b8c0e0',
  text: '#cad3f5',
  lavender: '#b7bdf8',
  blue: '#8aadf4',
  mauve: '#c6a0f6',
  red: '#ed8796',
  maroon: '#ee99a0',
  peach: '#f5a97f',
  yellow: '#eed49f',
  green: '#a6da95',
} as const
const C = PALETTE

const { theme, problems } = makeColors({
  label: 'Macchiato',
  only: 'dark',
  codeTheme: { dark: 'catppuccin-macchiato' },
  roles: { accent: C.mauve, danger: C.red, success: C.green, warning: C.yellow, pro: C.peach },
  dark: {
    gray: {
      anchors: {
        // Page is mantle so cards and panels in base stand apart from it.
        'surface-0': C.mantle,
        'surface-1': C.base,
        'surface-2': '#292c41',
        'surface-3': '#2e3248',
        'text-primary': C.text,
        'text-secondary': C.subtext1,
        'text-muted': C.subtext0,
      },
    },
    git: {
      added: C.green,
      removed: C.red,
      modified: C.yellow,
      merged: C.mauve,
      closed: C.maroon,
      conflicting: C.peach,
      draft: C.overlay1,
    },
  },
})

// No backdrop: over one, the app paints text colors only on an opaque ground, which shows as a box.
const BASE: ThemeSetArgs = { colors: theme }

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    // Brighter than Catppuccin `text` (#cad3f5), keeping its blue tint.
    Text: { color: '#e2e7fa' },
    Heading: { color: C.mauve },
    UserMessage: {
      color: '#e2e7fa',
      backgroundColor: C.surface0,
      borderColor: '#c6a0f680',
      borderWidth: 1,
      radius: 12,
      paddingX: 14,
      paddingY: 10,
    },
    ToolUse: { color: C.lavender, backgroundColor: '#2e3248', radius: 6, paddingX: 8, paddingY: 2 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    let set

    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      // An app build that doesn't take `style` throws: keep colors and backdrop.
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
