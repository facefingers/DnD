// The creation rules engine: turns the choices made in the Character Creator into what a new Character
// owns (skills, proficiencies, gold, inventory, armor class, hit points) and a receipt that says which
// choice gave what. Pure: it reads a RuleSet and the equipment catalog (see ruleset.js, reference.js)
// and touches no DOM or storage, so every rule is testable with a sample character.
//
// Selection  { classId, speciesId, subspeciesId|null, backgroundId, level: 1,
//              abilityScores { str..cha } (final, bonuses included),
//              classSkills [skill id], equipment 'rules'|'none',
//              answers { [decision id]: number | item id } }
//
// A *decision* is a point where the rules let the player choose: one option of an equipment choice, or
// an item of an equipment category ("a holy symbol"). Its id is a path such as `class.2` (third class
// equipment choice) or `class.3.1.0` (inside option 2, pick 1). Unanswered decisions default to the
// first option or the first item, so a Selection with no answers still resolves.
//
// Result     { skills[], savingThrows[], proficiencies[], tools[], languages { fixed[], choices },
//              money { pp, gp, ep, sp, cp }, items [{ itemId|null, name, count, category, equipped, damage, source }],
//              armorClass, hitPoints, decisions[], receipt [{ source, id, name, gives[] }] }
//
// Multiclass later: every grant records its `source` ({ kind, id }), and class grants are produced per
// class entry, so a second class adds another source instead of changing this shape.

import { speciesHpPerLevel } from '../level-up/hp.js';

// The sheet stores skills by Russian name; these are the SRD skill ids.
const SKILL_NAMES_RU = {
    acrobatics: 'Акробатика', 'animal-handling': 'Уход за животными', arcana: 'Магия', athletics: 'Атлетика',
    deception: 'Обман', history: 'История', insight: 'Проницательность', intimidation: 'Запугивание',
    investigation: 'Расследование', medicine: 'Медицина', nature: 'Природа', perception: 'Внимательность',
    performance: 'Выступление', persuasion: 'Убеждение', religion: 'Религия', 'sleight-of-hand': 'Ловкость рук',
    stealth: 'Скрытность', survival: 'Выживание'
};
const skillSheetName = id => SKILL_NAMES_RU[id] || id;

const modifier = score => Math.floor((score - 10) / 2);
const itemIndex = equipment => new Map(equipment.map(item => [item.index, item]));

// ---- equipment choices ----

function inventoryCategory(item) {
    if (!item) return 'misc';
    if (item.category === 'weapon') return 'weapon';
    if (item.category === 'armor') return 'armor';
    if (item.category === 'tool') return 'tool';
    return 'misc';
}

// Runs one Choice. `out` collects items, money and decisions; `path` identifies the decision points.
function resolveChoice(choice, path, context, out) {
    if (choice.category) {
        const members = context.equipment.filter(item => item.categories.includes(choice.category));
        for (let pick = 0; pick < choice.choose; pick++) {
            const id = `${path}.${pick}`;
            const value = context.answers[id] ?? members[0]?.index;
            out.decisions.push({ id, kind: 'pick', source: out.source, category: choice.category, options: members.map(item => ({ value: item.index, label: item.name })), value });
            const item = context.items.get(value);
            if (item) out.items.push({ item, count: 1 });
        }
        return;
    }
    const decisionId = `${path}`;
    const chosen = choice.from.length > 1 ? [Number(context.answers[decisionId] ?? 0)] : [0];
    // "Choose 2 of these" in the data always means the first n options when nothing was answered.
    if (choice.choose > 1) { chosen.length = 0; for (let i = 0; i < choice.choose; i++) chosen.push(i); }
    if (choice.from.length > 1) {
        out.decisions.push({ id: decisionId, kind: 'option', source: out.source, options: choice.from.map((option, index) => ({ value: index, option })), value: chosen[0] });
    }
    for (const index of chosen) resolveOption(choice.from[index], `${path}.${index}`, context, out);
}

function resolveOption(option, path, context, out) {
    if (!option) return;
    if (option.item) {
        const item = context.items.get(option.item);
        if (item) out.items.push({ item, count: option.count || 1 });
        else out.items.push({ custom: option.item, count: option.count || 1 });
    } else if (option.category) {
        resolveChoice({ choose: option.count || 1, category: option.category }, path, context, out);
    } else if (option.money) {
        out.money[option.money.unit] = (out.money[option.money.unit] || 0) + option.money.amount;
    } else if (option.bundle) {
        option.bundle.forEach((part, index) => resolveOption(part, `${path}.${index}`, context, out));
    } else if (option.choice) {
        resolveChoice(option.choice, path, context, out);
    } else if (option.text) {
        out.items.push({ custom: option.text, count: 1 });
    }
}

function resolveEquipment(entry, kind, context) {
    const out = { source: { kind, id: entry.id }, items: [], money: {}, decisions: [] };
    entry.startingEquipment.forEach((choice, index) => resolveChoice(choice, `${kind}.${index}`, context, out));
    return out;
}

// ---- armor class ----

// Body armor (the one with the best result) plus a shield; no armor means 10 + Dexterity, or a class's
// unarmored defense. Returns the id of the armor that counts so the inventory can mark it as worn.
function computeArmorClass(items, abilityScores, classId) {
    const dex = modifier(abilityScores.dex);
    const armors = items.filter(entry => entry.item?.category === 'armor' && entry.item.armorClass);
    const shield = armors.find(entry => entry.item.categories.includes('shields'));
    const bodyArmor = armors.filter(entry => entry !== shield).map(entry => {
        const { base, dexBonus, maxBonus } = entry.item.armorClass;
        const bonus = dexBonus ? (maxBonus === null || maxBonus === undefined ? dex : Math.min(dex, maxBonus)) : 0;
        return { entry, value: base + bonus };
    }).sort((a, b) => b.value - a.value)[0];
    const shieldBonus = shield ? shield.item.armorClass.base : 0;
    if (bodyArmor) return { value: bodyArmor.value + shieldBonus, worn: bodyArmor.entry, shield };
    let value = 10 + dex;
    if (classId === 'barbarian') value += modifier(abilityScores.con);
    if (classId === 'monk' && !shield) value += modifier(abilityScores.wis);
    return { value: value + shieldBonus, worn: null, shield };
}

// ---- the whole creation ----

// Money in units the sheet does not take from the books (platinum, electrum) is folded into gold
// and silver at its worth in gold: 10 gp for platinum, half a gp (50 silver on this sheet) for electrum.
function foldMoney(money) {
    const ep = money.ep || 0;
    const gp = (money.gp || 0) + (money.pp || 0) * 10 + Math.floor(ep / 2);
    const sp = (money.sp || 0) + (ep % 2) * 50;
    return { gold: gp, silver: sp, copper: money.cp || 0 };
}

function resolveCreation({ ruleSet, equipment, selection }) {
    const answers = selection.answers || {};
    const context = { equipment, items: itemIndex(equipment), answers };
    const cls = ruleSet.classes.find(entry => entry.id === selection.classId);
    const species = ruleSet.species.find(entry => entry.id === selection.speciesId);
    const background = ruleSet.backgrounds.find(entry => entry.id === selection.backgroundId);
    if (!cls || !species || !background) throw new Error('A class, a species and a background are required');
    const subspecies = selection.subspeciesId ? species.subspecies.find(entry => entry.id === selection.subspeciesId) : null;
    const scores = selection.abilityScores;

    const skills = [...new Set([...background.skills, ...(selection.classSkills || [])])];
    const classEquipment = selection.equipment === 'none' ? null : resolveEquipment(cls, 'class', context);
    const backgroundEquipment = selection.equipment === 'none' ? null : resolveEquipment(background, 'background', context);
    const parts = [classEquipment, backgroundEquipment].filter(Boolean);

    const gathered = parts.flatMap(part => part.items.map(entry => ({ ...entry, source: part.source })));
    // The same item from two sources stays two lines: the receipt must say where each came from.
    const armorClass = computeArmorClass(gathered, scores, cls.id);

    const money = {};
    for (const part of parts) for (const [unit, amount] of Object.entries(part.money)) money[unit] = (money[unit] || 0) + amount;

    const items = gathered.map(entry => {
        const item = entry.item;
        const worn = entry === armorClass.worn || entry === armorClass.shield;
        return {
            itemId: item ? item.index : null,
            name: item ? item.name : entry.custom,
            count: entry.count,
            category: inventoryCategory(item),
            equipped: item ? (item.category === 'weapon' || worn) : false,
            damage: item?.damage || null,
            source: entry.source
        };
    });

    const decisions = parts.flatMap(part => part.decisions);
    // Level 1: the die at its maximum, the Constitution modifier, 2 for the Tough origin feat (2024), 1 for a Dwarf's toughness.
    const toughBonus = background.feat?.id === 'tough' ? 2 : 0;
    const speciesBonus = speciesHpPerLevel({ edition: selection.edition, race: species.id, subrace: subspecies?.id });
    const hitPoints = Math.max(1, cls.hitDie + modifier(scores.con) + toughBonus + speciesBonus);

    const receipt = [
        {
            source: { kind: 'class', id: cls.id }, id: cls.id, name: cls.name,
            gives: [
                { type: 'hitDie', die: cls.hitDie },
                ...cls.savingThrows.map(id => ({ type: 'save', id })),
                ...(selection.classSkills || []).map(id => ({ type: 'skill', id })),
                ...cls.proficiencies.map(id => ({ type: 'proficiency', id })),
                ...(classEquipment ? lines(items, money, classEquipment) : [])
            ]
        },
        {
            source: { kind: 'species', id: species.id }, id: species.id, name: subspecies ? `${species.name} — ${subspecies.name}` : species.name,
            gives: [
                { type: 'speed', value: species.speed },
                ...(species.darkvision ? [{ type: 'darkvision', value: species.darkvision }] : []),
                ...species.languages.map(id => ({ type: 'language', id })),
                ...[...species.traits, ...(subspecies?.traits || [])].map(trait => ({ type: 'trait', name: trait.name }))
            ]
        },
        {
            source: { kind: 'background', id: background.id }, id: background.id, name: background.name,
            gives: [
                ...background.skills.map(id => ({ type: 'skill', id })),
                ...background.tools.map(tool => tool.id ? { type: 'tool', id: tool.id } : { type: 'toolChoice', group: tool.anyOf }),
                ...(background.languages ? [{ type: 'languageChoices', count: background.languages }] : []),
                ...(background.feat ? [{ type: 'feat', id: background.feat.id, name: background.feat.name }] : []),
                ...(background.feature ? [{ type: 'trait', name: background.feature.name }] : []),
                ...(backgroundEquipment ? lines(items, money, backgroundEquipment) : [])
            ]
        }
    ];

    return {
        skills,
        savingThrows: cls.savingThrows,
        proficiencies: cls.proficiencies,
        tools: background.tools,
        languages: { fixed: species.languages, choices: background.languages + (species.languageChoices || 0) },
        money,
        wallet: foldMoney(money),
        items,
        armorClass: armorClass.value,
        hitPoints,
        decisions,
        receipt
    };
}

// The receipt lines for the items and gold one source gave.
function lines(items, _money, part) {
    const result = items.filter(item => item.source.kind === part.source.kind).map(item => ({ type: 'item', itemId: item.itemId, name: item.name, count: item.count }));
    for (const [unit, amount] of Object.entries(part.money)) result.push({ type: 'money', unit, amount });
    return result;
}

export { SKILL_NAMES_RU, computeArmorClass, foldMoney, resolveCreation, skillSheetName };
