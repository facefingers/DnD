# Icons needed for the next Icons8 batch

Pack: Windows 11 outline, free PNG 96px, file names below (see docs/icons-needed.html for the pictures).

| File | Meaning | Search | Used in |
|---|---|---|---|
| `characters.png` | Characters (back to the list) | people, group, users | Header, left button |
| `heart.png` | Hit points | heart | Status bar (mobile header), HP |
| `shield-check.png` | Conditions | shield check, protection | Status bar, conditions |
| `hourglass.png` | Exhaustion | hourglass | Status bar, exhaustion |
| `star.png` | Inspiration (player and DM) | star | Status bar (2 chips) and the inspiration block (2 buttons) |
| `cup.png` | Short rest | coffee cup, tea | Rest buttons |
| `bed.png` | Long rest | bed, sleep | Rest buttons |
| `sword.png` | Weapon proficiency | sword | Weapons section |
| `arrow-up.png` | Advantage (combat guide title) | arrow up, upgrade | Combat tab, guide |
| `die.png` | Dice roll / critical hit | dice, d20, game die | Combat guide title, and the inline roll buttons of the seed character (3 places) |
| `book.png` | Learnable item | book, open book | Inventory: legend and the badge on items |
| `sparkle.png` | Ability (learned or ready) | sparkles, magic, star four | Learned ability title and the convert-to-ability button |
| `coin-platinum.png` | Platinum coin | coin, money | Inventory money cards (4 coins: platinum, gold, silver, copper; one coin shape is enough, the colour is set by the theme) |

Wiring (after the files exist): put them in `src/assets/icons8/`, add one `.icon8-<name>` line per icon in `src/styles/style-redesign.css`, replace each `<svg class="flat-icon">` with `<span class="icon8 icon8-<name>">`. See docs/ICONS.md.
