# Interface icons

One icon set for the whole interface: monochrome thin-outline PNGs, 96px, generated with the creative platform (Nano Banana 3), 117 files in `src/assets/icons/`. File names and meanings are listed in `docs/ICONS-NEEDED.md`.

- The PNG is only a shape: `.ui-icon` in `src/styles/style-redesign.css` draws it as a CSS mask filled with `currentColor`, so it follows the theme, hover and active colours.
- Use: `<span class="ui-icon ui-icon-<name>" aria-hidden="true"></span>`. Each icon in use needs one `.ui-icon-<name>` line with its `--icon-src` url.
- No attribution is required.
- Done and wired: Settings, Theme (`theme-light` / `theme-dark`) and the dice button (`dice-online`; `dice-offline` exists but is not used, the button shows its state with a dot). The seven tabs (`tab-stats` ... `tab-journal`) are wired too; the tab bar shows only at phone width in the default Dossier theme. The other icons are generated but not wired yet: cards, dialogs and the rest still use the hand-drawn `flat-icon` SVGs.
- To add or redo an icon: generate it on a sheet in the same style (thin black outline on white), slice it, trim to the drawing, centre it in 96px with 8px padding, and save black pixels with an alpha channel.
