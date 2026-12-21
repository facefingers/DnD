# Interface icons

One icon set for the whole interface: monochrome thin-outline PNGs, 96px, generated with the creative platform (Nano Banana 3), 117 files in `src/assets/icons/`. File names and meanings are listed in `docs/ICONS-NEEDED.md`.

- The PNG is only a shape: `.ui-icon` in `src/styles/style-redesign.css` draws it as a CSS mask filled with `currentColor`, so it follows the theme, hover and active colours.
- Use: `<span class="ui-icon ui-icon-<name>" aria-hidden="true"></span>`. Each icon in use needs one `.ui-icon-<name>` line with its `--icon-src` url.
- No attribution is required.
- Wired in the Dossier look (all 117 except `weapon-ammo`, `weapon-simple` and the two `inspiration-*-on` icons): header, tabs, status and inspiration, rests, combat guide, roll buttons, coins; weapon kind and damage type on weapon cards, in roll results and in inventory rows (`src/icons/icons.js` picks them from the stored item name and damage wording); inventory category headings; conditions dialog; ability table headers; spell school on spell cards; classes on creator class cards and in the character list; `dice-offline` on the dice button when roll buttons are off.
- Former hand-drawn `flat-icon` SVGs keep the `flat-icon` class for size and colour and add `ui-glyph ui-icon-<name>`, which only adds the mask. Icons inside text use `iconHtml(id)` from `src/icons/icons.js` (`ui-inline`).
- The Terminal look uses text symbols instead (rules at the end of `src/styles/theme-terminal.css`): every icon is hidden unless it has a symbol there, so new icons are hidden in Terminal by default. The four status icons (`status-conditions`, `status-exhaustion`, `inspiration-player`, `inspiration-dm`) are the exception: they must read by their picture, so Terminal shows them as masks too.
- To add or redo an icon: generate it on a sheet in the same style (thin black outline on white), slice it, trim to the drawing, centre it in 96px with 8px padding, and save black pixels with an alpha channel.
