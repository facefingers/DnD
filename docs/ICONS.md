# Interface icons

The interface icons come from Icons8, pack **Windows 11 outline**, one pack for the whole interface.

- Files: `src/assets/icons8/*.png` (96px, free tier). The PNG is only a shape: `.icon8` in `src/styles/style-redesign.css` draws it as a CSS mask filled with `currentColor`, so it follows the theme, hover and active colours.
- Use: `<span class="icon8 icon8-<name>" aria-hidden="true"></span>`. A new icon needs a file and one `.icon8-<name>` line with its `--icon8` url.
- SVG is a paid Icons8 format, so it is not used. If the project ever buys the plan, replace the PNGs with SVG and drop the mask.
- The free tier requires attribution: the "Icons by Icons8" link at the bottom of the Settings dialog (`settings.iconsCredit`) must stay.
- Done: Settings, Theme (sun/moon) and the dice (online/offline) buttons. The dice button also shows its state with a dot. Not done yet: tabs, cards, dialogs and the rest, which still use the hand-drawn `flat-icon` SVGs.
- Ids on icons8.com (Windows 11 outline): settings 4511GGVppfIx, moon-symbol k4JPkS7fY9sy, sun JHsm5oZeWqae, dice iLgZOuB7QegK.
