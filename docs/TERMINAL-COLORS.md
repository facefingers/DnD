# Terminal text and background colour

In the Terminal version, Settings (under Theme) has two always-visible colour controls: **Text colour** (a palette list plus a colour swatch for any colour) and **Background colour** (a colour swatch). Choices are saved per mode (dark and light) in `appSettings.terminalColors` and `appSettings.terminalBackgrounds` and applied as CSS variables on `<html>` and `<body>`. Dossier is not affected.

- One colour (the ink) decides the text. The two dimmer shades, borders, hover tints and the accent are derived from it by mixing with the background (`src/theme/terminal-colors.js`, pure and tested). Shades follow the background's brightness, so a light background in the dark theme (or the reverse) still reads.
- Palettes. Dark: Amber (default, the stylesheet), Green phosphor, Ice blue, Violet, Rose, Lime, Orange. Light: Amber (default, a brown-amber ink on the paper), Blue-black, Classic brown (the stylesheet's own look with its orange accent), Green-black, Graphite. The swatch next to the list sets any other colour ("Custom…").
- A text and background pair needs a contrast of at least 4.5:1, otherwise the change is refused with a hint and the previous colour stays. This is checked for the text colour against the current background and for the background against the current text colour.
- Stripes: Terminal has faint horizontal stripes on the background (`--scan`). With a chosen background they stay, in a shade of it that shows: lighter stripes on near black, black ones on dark colours, very faint ones on light colours. Without a chosen background the stylesheet's own stripes apply (dark has them, light has none).
- "Reset colours" removes the saved text and background choices of the current mode.
- A palette without an ink (Amber in dark, Classic in light) sets no text variables: the colours of `theme-terminal.css` apply.
- Adding a palette: one line in `PALETTES` plus its `settings.textColor.palette.<id>` strings (ru, en).
