// What each 2014 species and subrace gives a Character, as ids and numbers only (no text, so it is
// shared by every Locale). Ability score bonuses stay in <locale>/race-data.js (`abilityBonus`);
// the localized feature text stays there too.
//
// Fields (all optional except `size` and `speed` on a species):
// - `size`: small | medium. `speed`: walking speed in feet; a subrace's `speed` replaces the species'.
// - `darkvision`: range in feet (a subrace's value replaces the species').
// - `languages`: language ids known. `languageChoices`: extra languages of the player's choice.
// - `skills`: skill ids granted. `skillChoices`: skills of the player's choice.
// - `weapons`, `armor`: equipment ids or proficiency ids granted. `tools`: { id } or { anyOf: group }.
// - `resistances`: damage types. `hpPerLevel`: extra hit points per level.
// - `spells`: [{ spell, level }]: spell id known from that character level.
// - `cantripChoice`: { list, count }: cantrips of the player's choice from a class spell list.
//
// A subrace is applied on top of its species: lists add up, single values replace.

export const RACE_STRUCTURE = {
    human: { size: 'medium', speed: 30, languages: ['common'], languageChoices: 1 },
    elf: {
        size: 'medium', speed: 30, darkvision: 60, languages: ['common', 'elvish'], skills: ['perception'],
        subraces: {
            'high-elf': { weapons: ['longsword', 'shortsword', 'shortbow', 'longbow'], cantripChoice: { list: 'wizard', count: 1 }, languageChoices: 1 },
            'wood-elf': { weapons: ['longsword', 'shortsword', 'shortbow', 'longbow'], speed: 35 },
            drow: {
                darkvision: 120,
                weapons: ['rapier', 'shortsword', 'crossbow-hand'],
                spells: [{ spell: 'dancing-lights', level: 1 }, { spell: 'faerie-fire', level: 3 }, { spell: 'darkness', level: 5 }]
            }
        }
    },
    dwarf: {
        size: 'medium', speed: 25, darkvision: 60, languages: ['common', 'dwarvish'],
        weapons: ['battleaxe', 'handaxe', 'light-hammer', 'warhammer'],
        tools: [{ anyOf: 'artisans-tools' }],
        resistances: ['poison'],
        subraces: {
            'hill-dwarf': { hpPerLevel: 1 },
            'mountain-dwarf': { armor: ['light-armor', 'medium-armor'] }
        }
    },
    halfling: { size: 'small', speed: 25, languages: ['common', 'halfling'], subraces: { lightfoot: {}, stout: { resistances: ['poison'] } } },
    dragonborn: { size: 'medium', speed: 30, languages: ['common', 'draconic'] },
    gnome: {
        size: 'small', speed: 25, darkvision: 60, languages: ['common', 'gnomish'],
        subraces: {
            'forest-gnome': { spells: [{ spell: 'minor-illusion', level: 1 }] },
            'rock-gnome': { tools: [{ id: 'tinkers-tools' }] }
        }
    },
    'half-elf': { size: 'medium', speed: 30, darkvision: 60, languages: ['common', 'elvish'], languageChoices: 1, skillChoices: 2 },
    'half-orc': { size: 'medium', speed: 30, darkvision: 60, languages: ['common', 'orc'], skills: ['intimidation'] },
    tiefling: {
        size: 'medium', speed: 30, darkvision: 60, languages: ['common', 'infernal'], resistances: ['fire'],
        spells: [{ spell: 'thaumaturgy', level: 1 }, { spell: 'hellish-rebuke', level: 3 }, { spell: 'darkness', level: 5 }]
    }
};
