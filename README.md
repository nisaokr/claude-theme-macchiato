# Macchiato theme

A soft dark color theme for the Claude desktop app, built on the Macchiato flavor of the [Catppuccin](https://catppuccin.com) palette.

> This is an unofficial, community theme. It is not affiliated with or endorsed by the Catppuccin project.

![A reply in the Claude desktop app with the Macchiato theme: a mauve heading, bright body text, a bulleted list and a highlighted TypeScript code block](assets/screenshot.png)

## What it changes

- Dark surfaces in Macchiato tones: `mantle` for the page, `base` for cards and panels.
- Mauve accent and headings, lavender tool rows.
- Your messages in a rounded `surface0` bubble with a thin mauve border.
- Slightly brighter body text than the palette's `text`, keeping its blue tint.
- Red, green, yellow and peach for errors, success, warnings and literals; matching git diff colors.
- The `catppuccin-macchiato` code highlighting theme, where the app offers it.

The theme is dark only, so the app shows in dark mode while it is on. It draws in the desktop and mobile apps; the terminal keeps its own colors.

## Palette

![The theme's colors: mauve, lavender, red, green, yellow and peach accents, and the mantle, base, surface 0 and text colors, each with its hex code and where it is used](assets/palette.svg)

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install macchiato-theme --marketplace nisaokr/claude-theme-macchiato
```

From a shell:

```bash
claude plugin install macchiato-theme --marketplace nisaokr/claude-theme-macchiato
```

In the desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `nisaokr/claude-theme-macchiato`, then **Add plugin**.

Answer `y` to add the marketplace and pick the user scope, so the theme loads in every session.

## Customize

The colors are at the top of `hooks/register.ts`. Change a hex value, then run `/reload-plugins` in a session.

## Credits

Color palette: [Catppuccin](https://github.com/catppuccin/catppuccin), MIT License.
