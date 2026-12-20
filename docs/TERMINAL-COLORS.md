# Terminal text colour

In the Terminal version, Settings has "Text colour" (under Theme). The choice is saved per mode (dark and light) in `appSettings.terminalColors` and applied to the page as CSS variables on `<html>` and `<body>`. Dossier is not affected.

- One colour (the ink) decides everything. The two dimmer shades, borders, hover tints and the accent are derived from it by mixing with the mode's fixed background (`src/theme/terminal-colors.js`, pure and tested).
- Palettes. Dark: Amber (default, the stylesheet), Green phosphor, Ice blue, Violet, Rose, Lime, Orange. Light: Blue-black (default), Classic brown (the stylesheet's old paper look with its orange accent), Green-black, Graphite. Plus "Custom…" (a colour input).
- A custom colour needs a contrast of at least 4.5:1 against the background, otherwise it is refused with a hint and the previous colour stays. In the light mode the derived dimmer shades are strengthened until they also reach 4.5:1.
- "Reset colour" removes the saved choice of the current mode (back to that mode's default palette).
- A palette without an ink (Amber, Classic) sets no variables: the colours of `theme-terminal.css` apply.
- Adding a palette: one line in `PALETTES` plus its two `settings.textColor.palette.<id>` strings (ru, en).
