# D&D Character Sheet

An interactive, bilingual (Russian and English) web character sheet for D&D: dice rolls, stats, spells, inventory, journal. Everything is stored in the player's browser.

## Language

**Character**:
A saved player character with all of its stats, inventory, spells and notes, identified by an id.
_Avoid_: Hero, sheet, profile

**Seed Character**:
The built-in character (Rix) the app creates on first run. It doubles as the demo and as the owner's real character; once created it is an ordinary Character.
_Avoid_: Default character, demo character, template

**Character Creator**:
The multi-step flow (UI: «Мастер создания персонажа») that builds a new Character.
_Avoid_: Wizard, constructor

**Wizard**:
The D&D class (UI: «Волшебник»). Never the Character Creator.

**Rules Edition**:
The ruleset a Character plays under, 2014 or 2024, chosen at creation and stored on that Character.
_Avoid_: Version, edition year

**Ability Score**:
One of the six core stats (Strength, Dexterity, Constitution, Intelligence, Wisdom, Charisma) and its modifier.
_Avoid_: Ability, characteristic, stat

**Learned Ability**:
A special ability a Character gains by training an item, as opposed to a class feature.
_Avoid_: Ability, converted item

**Locale**:
A UI and rules-text language, Russian (default) or English. Chosen per player, not per Character.
_Avoid_: Language setting, translation

**Rules Catalog**:
The per-Rules-Edition, per-Locale reference data (classes, species, backgrounds, feats, spells) from the SRD. Exception: 2014 feats (Player's Handbook and Xanathar's Guide) other than Grappler are names with short summaries written for this app.
_Avoid_: Database, rules data
