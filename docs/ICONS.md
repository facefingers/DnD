# Interface icons

One icon set for the whole interface: monochrome thin-outline PNGs, 96px, generated with the creative platform (Nano Banana 3), 117 files in `src/assets/icons/`. File names and meanings are listed in `docs/ICONS-NEEDED.md`.

- The PNG is only a shape: `.ui-icon` in `src/styles/style-redesign.css` draws it as a CSS mask filled with `currentColor`, so it follows the theme, hover and active colours.
- Use: `<span class="ui-icon ui-icon-<name>" aria-hidden="true"></span>`. Each icon in use needs one `.ui-icon-<name>` line with its `--icon-src` url.
- No attribution is required.
- Wired in the Dossier look: header (settings, dice with a red dot while online), tabs, HP, conditions (status and dialog), exhaustion, both inspirations, rests, combat guide, roll buttons, coins, inventory category headings, damage types (attack cards, roll results, spells). On purpose not wired: weapon kinds, armor kinds, abilities, spell schools, classes. Their PNGs stay in the folder.
- All PNGs have thickened strokes (PIL `MaxFilter(5)` on the alpha); do the same to any new or redone icon. The busy ones (both dice, `inspiration-player`, `status-exhaustion`) use `MaxFilter(3)`, or their detail clogs at 20px.
- Redrawn as bold filled pictograms (issue #119), so they read at 12–20px: the 14 conditions, both status icons, both inspirations, settings, the online/offline dice, the light/dark theme, characters, the three weapon damage types, the roll die and the four coins. The coins, inspirations and conditions were then redrawn once more in a woodcut-symbol style (coin stacks, flame and sparkle, objects for conditions). The coins are now colour SVGs of hand-struck old coins (leaf, moon, sun, crown in copper, silver, gold, platinum), shown as pictures rather than masks.
- Former hand-drawn `flat-icon` SVGs keep the `flat-icon` class for size and colour and add `ui-glyph ui-icon-<name>`, which only adds the mask. Icons inside text use `iconHtml(id)` from `src/icons/icons.js` (`ui-inline`).
- The Terminal look uses text symbols instead (rules at the end of `src/styles/theme-terminal.css`): every icon is hidden unless it has a symbol there, so new icons are hidden in Terminal by default. The four status icons (`status-conditions`, `status-exhaustion`, `inspiration-player`, `inspiration-dm`) are the exception: they must read by their picture, so Terminal shows them as masks too.
- To add or redo an icon: generate it on a sheet in the same style (thin black outline on white), slice it, trim to the drawing, centre it in 96px with 8px padding, and save black pixels with an alpha channel.

The two inspirations (an upturned palm with a spark from a fellow player, a ringed planet from the DM) and conditions (a figure, half filled) are hand-written SVG pairs: outline, and `-on` solid while something is active.

Exhaustion is an SVG pair too: a flat battery, outline at level 0 and solid above it.
