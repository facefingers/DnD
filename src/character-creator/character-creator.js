import { LANGUAGES, fixedLanguages, languageChoices } from '../proficiencies/languages.js';
import { MAX, MIN, affordableScore, remainingPoints } from './point-buy.js';
import { abilityShort, learnStartingFeatures, openPendingChoices, raiseToLevel, skillLabel, skills } from '../sheet/sheet.js';
import { calculateModifier } from '../domain/calculations.js';
import { character, characters, closeCharacterList, generateCharacterId, saveCharacters, switchCharacter } from '../characters/characters.js';
import { rollMultipleDice, showRollResult } from '../rolls/rolls.js';
import { customSkillOptions, isCustomId, loadCustomRules } from '../custom-rules/custom-rules.js';
import { RULES_2024, SPELLS_CATALOG, alignments, backgrounds, catalogLocales, classData, races } from '../data/catalog/active-catalogs.js';
import { storage } from '../storage/storage.js';
import { getLocale, t, onLocaleChange } from '../i18n/i18n.js';
import { decisionField, inventoryFromResult, receiptHtml, runCreation } from './creation.js';
import { SKILL_NAMES_RU } from '../rules-engine/engine.js';
import { bodyHtml } from '../cards/cards.js';
import { clearPanel, showClassDetails, spellCard } from '../cards/detail-panels.js';
import { firstSubclassLevel } from '../level-up/progression.js';
import { loadClassFeatures, loadClassProgression } from '../data/catalog/reference.js';
import { bindSpellInfo } from './spell-info.js';
import { subclassHpPerLevel } from '../level-up/hp.js';
import { loadSpellDetails } from '../data/catalog/reference.js';
import { fillBlankSpells } from '../spells/spell-details.js';

// Конструктор персонажа
// === МАСТЕР СОЗДАНИЯ ПЕРСОНАЖА ===
let currentWizardStep = 1;
let selectedClass = null;
let wizardSelectedClassSkills = new Set();
let wizardEquipmentAnswers = {};
let latestEquipmentRun = 0;
let latestCombatRun = 0;
let wizardManualCombatStats = false;
let wizardEdition = '2014';

const RULES_2024_RU = { barbarian: 'Варвар', bard: 'Бард', cleric: 'Жрец', druid: 'Друид', fighter: 'Воин', monk: 'Монах', paladin: 'Паладин', ranger: 'Следопыт', rogue: 'Плут', sorcerer: 'Чародей', warlock: 'Колдун', wizard: 'Волшебник', dwarf: 'Дварф', elf: 'Эльф', halfling: 'Полурослик', human: 'Человек', dragonborn: 'Драконорождённый', gnome: 'Гном', goliath: 'Голиаф', orc: 'Орк', tiefling: 'Тифлинг', acolyte: 'Послушник', criminal: 'Преступник', sage: 'Мудрец', soldier: 'Солдат' };
const RULES_2024_SKILLS_RU = Object.fromEntries(Object.entries({ 'Акробатика':'Acrobatics','Атлетика':'Athletics','Внимательность':'Perception','Выживание':'Survival','Выступление':'Performance','Запугивание':'Intimidation','История':'History','Ловкость рук':'Sleight of Hand','Магия':'Arcana','Медицина':'Medicine','Обман':'Deception','Природа':'Nature','Проницательность':'Insight','Расследование':'Investigation','Религия':'Religion','Скрытность':'Stealth','Убеждение':'Persuasion','Уход за животными':'Animal Handling' }).map(([ru,en]) => [en,ru]));
// The RU name overlay below only applies while the 2024 catalog itself is Russian. Skill names are
// always the sheet's Russian ones: Characters store skillProficiencies by those names.
const ruOverlay2024 = () => catalogLocales['2024'] === 'ru';
const name2024 = (index, fallback) => (ruOverlay2024() && RULES_2024_RU[index]) || fallback;
function rules2024Backgrounds() {
    return Object.fromEntries(RULES_2024.backgrounds.map(bg => [bg.index, {
        name: name2024(bg.index, bg.name), description: t('creator.background.description2024', { name: bg.name, feat: bg.feat.name }),
        skillProficiencies: bg.proficiencies.filter(p => p.index.startsWith('skill-')).map(p => RULES_2024_SKILLS_RU[p.index.replace(/^skill-/, '')] || p.name.replace(/^(?:Skill|Навык):\s*/,'')),
        toolProficiencies: bg.proficiencies.filter(p => p.index.startsWith('tool-')).map(p => p.name.replace(/^(?:Tool|Инструмент):\s*/i,'')), languages: 0,
        equipment: [bg.equipment_options?.[0]?.desc || t('creator.background.equipmentFallback')], feature: { name: bg.feat.name, description: RULES_2024.feats.find(f => f.index === bg.feat.index)?.description || t('creator.background.featFallback', { feat: bg.feat.name }) }, abilityScores: bg.ability_scores.map(a => a.index), feat: bg.feat.index
    }]));
}
function rules2024Species() {
    return Object.fromEntries(RULES_2024.species.map(sp => [sp.index, {
        name: name2024(sp.index, sp.name), description: t('creator.species.description2024', { name: sp.name }), abilityBonus: {}, speed: sp.speed, size: sp.size,
        languages: [t('creator.species.commonLanguage')], features: sp.traits.map(trait => ({ name: trait.name, description: RULES_2024.traits.find(rule => rule.index === trait.index)?.description || t('creator.species.traitFallback') })), subraces: null
    }]));
}
function getWizardBackgrounds() { return wizardEdition === '2024' ? rules2024Backgrounds() : backgrounds; }
function getWizardRaces() { return wizardEdition === '2024' ? { ...rules2024Species(), ...Object.fromEntries(Object.entries(races).filter(([id]) => isCustomId(id))) } : races; }
function getWizardSkillOptions(classKey) {
    if (isCustomId(classKey)) return customSkillOptions(loadCustomRules(), classKey);
    if (wizardEdition !== '2024') return CLASS_SKILL_OPTIONS[classKey] || [];
    const data = RULES_2024.classes.find(c => c.index === classKey);
    const choice = data?.proficiency_choices?.find(c => c.type === 'proficiencies' && /skill|навык/i.test(c.desc || ''));
    return choice?.from?.options?.map(o => (o.item?.index || o.index || '').replace(/^skill-/, '')).filter(Boolean) || CLASS_SKILL_OPTIONS[classKey] || [];
}
function getWizardSkillCount(classKey) {
    if (isCustomId(classKey)) return classData[classKey]?.skillsCount ?? 2;
    if (wizardEdition !== '2024') return classData[classKey]?.skillsCount || 2;
    const data = RULES_2024.classes.find(c => c.index === classKey);
    return data?.proficiency_choices?.find(c => c.type === 'proficiencies' && /skill|навык/i.test(c.desc || ''))?.choose || 2;
}
function parseStartingSpellEntries() {
    return (document.getElementById('starting-spells')?.value || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean).map(line => {
        const match = line.match(/^\s*([01])\s*[:—-]\s*(.+)$/);
        return { level: match ? Number(match[1]) : 1, name: (match ? match[2] : line).trim() };
    });
}
// The Terminal look moves a spell between the two lists by clicking it, instead of "+" and a text box.
const terminalLook = () => document.documentElement.dataset.theme === 'terminal';

function spellRow(spell, label, onClick) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'spell-catalog-option';
    button.setAttribute('role', 'option');
    button.textContent = label;
    button.addEventListener('click', onClick);
    const row = document.createElement('div');
    row.className = 'spell-option-row';
    row.append(button);
    // A spell typed in by hand has no description to show.
    if (spell.index) {
        const info = document.createElement('button');
        info.type = 'button';
        info.className = 'spell-option-info';
        info.textContent = 'ⓘ';
        info.title = t('cards.details');
        info.setAttribute('aria-label', `${t('cards.details')}: ${spell.name}`);
        info.setAttribute('aria-haspopup', 'dialog');
        bindSpellInfo(info, spell.name, async () => await spellCard(wizardEdition, spell.index) || `<p class="detail-card-note">${t('cards.unavailable')}</p>`);
        row.append(info);
    }
    return row;
}

function renderChosenSpells(list, chosen, level) {
    const textarea = document.getElementById('starting-spells');
    if (!textarea || !terminalLook()) return;
    let box = document.getElementById('spell-chosen');
    if (!box) {
        box = document.createElement('div');
        box.id = 'spell-chosen';
        box.className = 'spell-catalog-results';
        textarea.after(box);
        textarea.hidden = true;
    }
    const rows = chosen.map((entry, at) => ({ entry, at })).filter(({ entry }) => entry.level === level).map(({ entry, at }) => {
        const known = list.find(spell => spell.level === level && spell.name.toLocaleLowerCase('ru') === entry.name.toLocaleLowerCase('ru'));
        return spellRow(known || entry, entry.name, () => removeStartingSpell(at));
    });
    box.replaceChildren(...rows);
    if (!rows.length) box.textContent = t(`creator.spells.chosenEmpty${level}`);
}

// Every caption of the step speaks of what is picked: cantrips, or 1st-level spells.
function relabelSpellStep(list, chosen, level, startsLater) {
    if (!terminalLook()) return;
    const picker = document.getElementById('spell-picker');
    const set = (element, key, params) => {
        if (!element) return;
        element.removeAttribute('data-i18n');
        element.textContent = t(key, params);
    };
    const count = chosen.filter(spell => spell.level === level).length;
    const max = selectedClass === 'wizard' ? (level === 0 ? 3 : 6) : null;
    set(picker?.querySelector('label[for="spell-search-input"]')?.nextElementSibling?.nextElementSibling, `creator.spells.available${level}`);
    set(picker?.querySelector('label[for="starting-spells"]'), `creator.spells.chosen${level}`, { count: max ? `${count}/${max}` : count });
    set(document.getElementById('spellcasting-hint'), `creator.spells.find${level}`);
    const counter = document.getElementById('spell-choice-count');
    if (counter) counter.hidden = true;
    if (list.length && !(startsLater && level > 0)) {
        const className = document.querySelector('.class-card.selected .class-name')?.textContent || '';
        set(document.getElementById('spellcasting-step-note'), `creator.spells.note${level}`, { edition: wizardEdition, className });
    }
}

function removeStartingSpell(at) {
    const textarea = document.getElementById('starting-spells');
    const lines = textarea.value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    lines.splice(at, 1);
    textarea.value = lines.join('\n');
    renderStartingSpellOptions();
}

function renderStartingSpellOptions() {
    const results = document.getElementById('spell-catalog-results');
    const filter = document.getElementById('spell-level-filter');
    if (!results || !filter) return;
    const list = SPELLS_CATALOG[wizardEdition]?.[selectedClass] || [];
    const level = Number(filter.value);
    const spellcastingStartsAtLevelTwo = wizardEdition === '2014' && ['paladin', 'ranger'].includes(selectedClass);
    const chosen = parseStartingSpellEntries();
    const currentCount = chosen.filter(spell => spell.level === level).length;
    const maxCount = selectedClass === 'wizard' ? (level === 0 ? 3 : 6) : Infinity;
    const atLimit = currentCount >= maxCount;
    const selectedNames = new Set(chosen.map(spell => spell.name.toLocaleLowerCase('ru')));
    const query = document.getElementById('spell-search-input')?.value.trim().toLocaleLowerCase('ru') || '';
    const choices = list.filter(spell => !(spellcastingStartsAtLevelTwo && level > 0) && spell.level === level && !selectedNames.has(spell.name.toLocaleLowerCase('ru')) && spell.name.toLocaleLowerCase('ru').includes(query));
    const counter = document.getElementById('spell-choice-count');
    if (counter) counter.textContent = selectedClass === 'wizard'
        ? t('creator.spells.counterWizard', { cantrips: chosen.filter(s => s.level === 0).length, spells: chosen.filter(s => s.level === 1).length })
        : t('creator.spells.counter', { count: chosen.length });
    results.innerHTML = '';
    renderChosenSpells(list, chosen, level);
    relabelSpellStep(list, chosen, level, spellcastingStartsAtLevelTwo);
    if (atLimit) {
        results.textContent = t(terminalLook() ? `creator.spells.limit${level}` : 'creator.spells.limit', { max: maxCount });
        return;
    }
    // The Terminal look lists everything; the other stops at ten and asks to narrow the search.
    const shown = terminalLook() ? choices : choices.slice(0, 10);
    shown.forEach(spell => {
        results.appendChild(spellRow(spell, terminalLook() ? spell.name : `${spell.name}  +`, () => addStartingSpell(spell.name, spell.level)));
    });
    if (!choices.length) results.textContent = query ? t('creator.spells.notFound') : t(terminalLook() ? `creator.spells.none${level}` : 'creator.spells.noneForClass');
    else if (choices.length > shown.length) {
        const more = document.createElement('p');
        more.className = 'spell-results-more';
        more.textContent = t('creator.spells.more', { count: choices.length });
        results.appendChild(more);
    }
}
function addStartingSpell(name, level) {
    const textarea = document.getElementById('starting-spells');
    if (!name || !textarea) return;
    const lines = textarea.value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    if (selectedClass === 'wizard') {
        const count = parseStartingSpellEntries().filter(spell => spell.level === level).length;
        const max = level === 0 ? 3 : 6;
        if (count >= max) return;
    }
    lines.push(`${level}: ${name}`);
    textarea.value = lines.join('\n');
    renderStartingSpellOptions();
}
function renderEditionHint() {
    const hint = document.getElementById('edition-rules-hint');
    if (hint) hint.textContent = wizardEdition === '2024' ? t('creator.edition.hint2024') : t('creator.edition.hint2014');
}
// The scores a new Character will have: the form's base scores plus species, subspecies and (2024) background bonuses.
function finalAbilityScores() {
    const read = id => parseInt(document.getElementById(id)?.value) || 8;
    const scores = { str: read('new-str'), dex: read('new-dex'), con: read('new-con'), int: read('new-int'), wis: read('new-wis'), cha: read('new-cha') };
    // Scores copied from another sheet already carry every bonus.
    if (statsMode === 'own') return scores;
    const race = getWizardRaces()[document.getElementById('new-char-race')?.value];
    const subrace = race?.subraces?.[document.getElementById('new-char-subrace')?.value];
    for (const bonus of [race?.abilityBonus, subrace?.abilityBonus]) for (const key in bonus || {}) if (key in scores) scores[key] += bonus[key];
    if (wizardEdition === '2024') {
        const bg = getWizardBackgrounds()[document.getElementById('new-char-background')?.value];
        const ability2 = document.getElementById('background-ability-2')?.value || bg?.abilityScores?.[0];
        const ability1 = document.getElementById('background-ability-1')?.value || bg?.abilityScores?.[1];
        if (ability2) scores[ability2] += 2;
        if (ability1 && ability1 !== ability2) scores[ability1] += 1;
    }
    return scores;
}

// What the rules engine needs, or null until a class, species and background are chosen.
function creationInput() {
    const speciesId = document.getElementById('new-char-race')?.value;
    const backgroundId = document.getElementById('new-char-background')?.value;
    if (!selectedClass || !speciesId || !backgroundId) return null;
    return {
        edition: wizardEdition,
        classId: selectedClass,
        speciesId,
        subspeciesId: document.getElementById('new-char-subrace')?.value || null,
        backgroundId,
        abilityScores: finalAbilityScores(),
        classSkills: wizardSelectedClassSkills,
        equipment: document.querySelector('input[name="starting-equipment"]:checked')?.value === 'empty' ? 'none' : 'rules',
        answers: wizardEquipmentAnswers
    };
}

// Step 5: the engine's decisions as selects, and what the current choices give.
async function renderEquipmentStep() {
    const container = document.getElementById('equipment-rule-choices');
    const preview = document.getElementById('equipment-preview');
    if (!container || !preview) return;
    const input = creationInput();
    const ticket = ++latestEquipmentRun;
    if (!input) { container.innerHTML = ''; preview.textContent = t('creator.equipment.needChoices'); return; }
    const { result, namesById } = await runCreation(input);
    if (ticket !== latestEquipmentRun) return;
    container.innerHTML = '';
    for (const decision of result.decisions) {
        const field = decisionField(decision, namesById);
        const label = document.createElement('label');
        label.className = 'equipment-rule-choice';
        label.innerHTML = '<span></span><select class="form-input"></select>';
        label.querySelector('span').textContent = field.label;
        const select = label.querySelector('select');
        select.setAttribute('aria-label', field.label);
        for (const option of field.options) select.add(new Option(option.label, option.value, false, String(option.value) === String(field.value)));
        select.addEventListener('change', () => {
            wizardEquipmentAnswers[field.id] = field.kind === 'option' ? Number(select.value) : select.value;
            renderEquipmentStep();
            updateWizardCombatStats();
        });
        container.appendChild(label);
    }
    container.style.display = result.decisions.length ? 'grid' : 'none';
    const inventory = inventoryFromResult(result);
    const lines = Object.values(inventory).flat().map(item => item.count > 1 ? `${item.count} × ${item.name}` : item.name);
    const { gold, silver, copper } = result.wallet;
    const coins = [gold && `${gold} ${t('receipt.coin.gp')}`, silver && `${silver} ${t('receipt.coin.sp')}`, copper && `${copper} ${t('receipt.coin.cp')}`].filter(Boolean);
    preview.textContent = [...lines, ...coins].join(', ') || t('receipt.nothing');
}
// Step 6 speaks only about the class being built: its hint and note, and the picker only if it has spells to pick now.
function renderSpellcastingNote() {
    const note = document.getElementById('spellcasting-step-note');
    if (!note) return;
    const className = classData[selectedClass]?.name || selectedClass;
    const startsLater = wizardEdition === '2014' && ['paladin', 'ranger'].includes(selectedClass);
    const canPick = !startsLater && Boolean(SPELLS_CATALOG[wizardEdition]?.[selectedClass]?.length);
    note.textContent = canPick ? t('creator.spells.noteCatalog', { edition: wizardEdition, className })
        : startsLater ? t('creator.spells.noteLevelTwo', { className })
        : t('creator.spells.noteNoCaster');
    const hint = document.getElementById('spellcasting-hint');
    hint.textContent = canPick ? t(selectedClass === 'wizard' ? 'creator.s6.hintWizard' : 'creator.s6.hint') : '';
    hint.hidden = !canPick;
    document.getElementById('spell-picker').hidden = !canPick;
}
function changeWizardEdition() {
    wizardEdition = document.getElementById('new-char-edition').value;
    document.getElementById('new-char-books').hidden = wizardEdition !== '2014';
    renderEditionHint();
    document.getElementById('new-char-race').value = '';
    document.getElementById('new-char-background').value = '';
    wizardSelectedClassSkills = new Set();
    wizardEquipmentAnswers = {};
    loadRaces(); loadBackgrounds(); renderClassCards();
    if (selectedClass) selectClass(selectedClass);
    document.getElementById('background-ability-choice').innerHTML = '';
    updateSubraceOptions(); updateBackgroundInfo();
}

const CLASS_SKILL_OPTIONS = {
    barbarian: ['Athletics', 'Animal Handling', 'Intimidation', 'Nature', 'Perception', 'Survival'],
    bard: ['Acrobatics', 'Animal Handling', 'Arcana', 'Athletics', 'Deception', 'History', 'Insight', 'Intimidation', 'Investigation', 'Medicine', 'Nature', 'Perception', 'Performance', 'Persuasion', 'Religion', 'Sleight of Hand', 'Stealth', 'Survival'],
    cleric: ['History', 'Insight', 'Medicine', 'Persuasion', 'Religion'],
    druid: ['Animal Handling', 'Arcana', 'Insight', 'Medicine', 'Nature', 'Perception', 'Religion', 'Survival'],
    fighter: ['Acrobatics', 'Animal Handling', 'Athletics', 'History', 'Insight', 'Intimidation', 'Perception', 'Survival'],
    monk: ['Acrobatics', 'Athletics', 'History', 'Insight', 'Religion', 'Stealth'],
    paladin: ['Athletics', 'Insight', 'Intimidation', 'Medicine', 'Persuasion', 'Religion'],
    ranger: ['Animal Handling', 'Athletics', 'Insight', 'Investigation', 'Nature', 'Perception', 'Stealth', 'Survival'],
    rogue: ['Acrobatics', 'Athletics', 'Deception', 'Insight', 'Intimidation', 'Investigation', 'Perception', 'Performance', 'Persuasion', 'Sleight of Hand', 'Stealth'],
    sorcerer: ['Arcana', 'Deception', 'Insight', 'Intimidation', 'Persuasion', 'Religion'],
    warlock: ['Arcana', 'Deception', 'History', 'Intimidation', 'Investigation', 'Nature', 'Religion'],
    wizard: ['Arcana', 'History', 'Insight', 'Investigation', 'Medicine', 'Religion']
};
const SKILL_LABELS_EN = {
    'Акробатика':'Acrobatics','Атлетика':'Athletics','Внимательность':'Perception','Выживание':'Survival','Выступление':'Performance',
    'Запугивание':'Intimidation','История':'History','Ловкость рук':'Sleight of Hand','Магия':'Arcana','Медицина':'Medicine',
    'Обман':'Deception','Природа':'Nature','Проницательность':'Insight','Расследование':'Investigation','Религия':'Religion',
    'Скрытность':'Stealth','Убеждение':'Persuasion','Уход за животными':'Animal Handling'
};

// Catalog text may list a skill in English; Characters and the sheet use the Russian skill names.
const SKILL_FROM_LABEL = Object.fromEntries(Object.entries(SKILL_LABELS_EN).map(([ru, en]) => [en, ru]));
const toSheetSkill = name => SKILL_FROM_LABEL[name] || name;

function renderClassSkillOptions() {
    const container = document.getElementById('class-skill-options');
    if (!container || !selectedClass) return;
    const count = getWizardSkillCount(selectedClass);
    const eligible = getWizardSkillOptions(selectedClass);
    const backgroundSkills = getWizardBackgrounds()[document.getElementById('new-char-background').value]?.skillProficiencies || [];
    const backgroundSet = new Set(backgroundSkills.map(toSheetSkill));
    [...wizardSelectedClassSkills].forEach(skill => { if (!eligible.includes(SKILL_LABELS_EN[skill])) wizardSelectedClassSkills.delete(skill); });
    const hint = document.getElementById('skill-choice-hint');
    if (hint && !backgroundSkills.length) hint.textContent = t('creator.skills.hint', { count });
    else if (hint) {
        // The background already gives these skills, so each name carries a proficiency square.
        const [before, after] = t('creator.skills.hintWithBackground', { count, skills: '\u0000' }).split('\u0000');
        const names = backgroundSkills.flatMap((name, index) => {
            const mark = document.createElement('span');
            mark.className = 'prof-mark';
            mark.setAttribute('aria-hidden', 'true');
            const skill = document.createElement('span');
            skill.style.whiteSpace = 'nowrap'; // the square never wraps away from its name
            skill.append(mark, ` ${skillLabel(name)}`);
            return index ? [', ', skill] : [skill];
        });
        hint.replaceChildren(before, ...names, after || '');
    }
    container.innerHTML = skills.filter(s => eligible.includes(SKILL_LABELS_EN[s.name]) && !backgroundSet.has(s.name)).map(skill => `
        <label class="class-skill-option"><input type="checkbox" value="${skill.name}" ${wizardSelectedClassSkills.has(skill.name) ? 'checked' : ''} onchange="toggleClassSkill(this)"><span>${skillLabel(skill.name)}</span><small>${abilityShort[skill.ability]}</small></label>
    `).join('');
}

// Step 3, under the skills: one list per language the race and background let the player pick.
function renderLanguageChoices() {
    const container = document.getElementById('creator-languages');
    if (!container) return;
    const race = document.getElementById('new-char-race').value;
    const background = document.getElementById('new-char-background').value;
    const fixed = fixedLanguages(wizardEdition, race);
    const count = languageChoices(wizardEdition, race, background);
    const picked = [...container.querySelectorAll('select')].map(select => select.value);
    const known = document.createElement('p');
    known.className = 'wizard-hint';
    known.textContent = t('proficiencies.known', { list: fixed.map(id => t(`proficiencies.language.${id}`)).join(', ') });
    const selects = Array.from({ length: count }, (_, index) => {
        const select = document.createElement('select');
        select.className = 'form-input';
        select.setAttribute('aria-label', t('proficiencies.pick', { number: index + 1 }));
        select.add(new Option(t('proficiencies.pick', { number: index + 1 }), ''));
        for (const id of LANGUAGES.filter(one => !fixed.includes(one))) select.add(new Option(t(`proficiencies.language.${id}`), id));
        select.value = picked[index] || '';
        return select;
    });
    const title = document.createElement('h4');
    title.textContent = t('proficiencies.languages');
    container.replaceChildren(title, known, ...selects);
}

function chosenLanguages(race, background) {
    const picked = [...document.querySelectorAll('#creator-languages select')].map(select => select.value)
        .filter(Boolean).slice(0, languageChoices(wizardEdition, race, background));
    return [...new Set([...fixedLanguages(wizardEdition, race), ...picked])];
}

function toggleClassSkill(input) {
    if (input.checked) {
        const max = getWizardSkillCount(selectedClass);
        if (wizardSelectedClassSkills.size >= max) { input.checked = false; return; }
        wizardSelectedClassSkills.add(input.value);
    } else wizardSelectedClassSkills.delete(input.value);
}

// Hit points and armor class come from the rules engine (real armor from the equipment catalog, no
// guessing from item names). Until a species and background are chosen, a plain estimate is shown.
function updateWizardCombatStats() {
    if (wizardManualCombatStats || !selectedClass || !classData[selectedClass]) return;
    const input = creationInput();
    const ticket = ++latestCombatRun;
    const show = (hp, ac) => {
        if (ticket !== latestCombatRun || wizardManualCombatStats) return;
        document.getElementById('new-hp-max').value = hp;
        document.getElementById('new-ac').value = ac;
    };
    if (!input) {
        const scores = finalAbilityScores();
        const die = parseInt(classData[selectedClass].hitDie?.replace(/\D/g, '')) || 8;
        show(Math.max(1, die + calculateModifier(scores.con)), 10 + calculateModifier(scores.dex));
        return;
    }
    runCreation(input).then(({ result }) => show(result.hitPoints, result.armorClass)).catch(error => console.error(error));
}

function toggleStartingEquipment() {
    renderEquipmentStep();
    updateWizardCombatStats();
}

function openCharacterCreator() {
    closeCharacterList();
    // Сброс формы
    document.getElementById('new-char-name').value = '';
    document.getElementById('new-char-edition').value = '2014';
    wizardEdition = '2014';
    renderEditionHint();
    document.getElementById('new-char-race').value = '';
    document.getElementById('new-char-class').value = '';
    document.getElementById('new-char-level').value = '1';
    document.getElementById('creator-subclass').hidden = true;
    document.getElementById('new-char-subclass').replaceChildren();
    document.querySelectorAll('#new-char-books input').forEach(box => { box.checked = false; });
    document.getElementById('new-char-books').hidden = false;
    document.getElementById('starting-spells').value = '';
    document.querySelector('input[name="starting-equipment"][value="selected"]').checked = true;
    wizardSelectedClassSkills = new Set();
    loadRaces(); loadBackgrounds();
    wizardEquipmentAnswers = {};
    wizardManualCombatStats = false;
    toggleStartingEquipment();

    // Point Buy - все характеристики начинаются с 8
    document.getElementById('new-str').value = '8';
    document.getElementById('new-dex').value = '8';
    document.getElementById('new-con').value = '8';
    document.getElementById('new-int').value = '8';
    document.getElementById('new-wis').value = '8';
    document.getElementById('new-cha').value = '8';

    document.getElementById('new-ac').value = '10';
    document.getElementById('new-hp-max').value = '10';

    selectedClass = null;
    currentWizardStep = 1;

    resetStatsMode();

    // Отрисовать карточки классов
    renderClassCards();

    // Загрузить расы, происхождения и мировоззрения
    loadRaces();
    loadBackgrounds();
    loadAlignments();

    goToWizardStep(1);
    updateWizardProgress();
    calculatePointBuy();
    document.getElementById('character-creator-modal').classList.add('active');
}

function renderClassCards() {
    const grid = document.getElementById('class-grid');
    if (!grid) return;

    grid.innerHTML = '';

    // Проверяем, доступен ли classData
    if (typeof classData === 'undefined') {
        grid.innerHTML = `<p>${t('creator.classes.error')}</p>`;
        return;
    }

    Object.keys(classData).forEach(classKey => {
        const classInfo = classData[classKey];

        const className = wizardEdition === '2024' && catalogLocales['2024'] !== 'ru'
            ? RULES_2024.classes.find(c => c.index === classKey)?.name || classInfo.name
            : classInfo.name;

        const card = document.createElement('div');
        card.className = 'class-card';
        card.setAttribute('data-class', classKey);
        card.onclick = () => selectClass(classKey);

        const complexityClass = `complexity-${['низкая', 'low'].includes(classInfo.complexity) ? 'low' : ['средняя', 'medium'].includes(classInfo.complexity) ? 'medium' : 'high'}`;

        const level = ['low', 'medium', 'high'].indexOf(complexityClass.slice('complexity-'.length)) + 1;
        card.innerHTML = `
            <div class="class-card-header">
                <div class="class-name">${className}</div>
                <div class="class-hit-die">${classInfo.hitDie}</div>
            </div>
            <div class="class-description">${classInfo.description}</div>
            <div class="class-side" title="${t('creator.classes.primaryStat')}: ${classInfo.primaryStat}. ${t('creator.classes.complexity', { complexity: classInfo.complexity })}">
                <span class="class-stat" aria-hidden="true">
                    <span class="class-stat-label">${t('creator.classes.head.stat')}</span>
                    <span class="class-stat-value">${classInfo.primaryStatShort}</span>
                </span>
                <span class="complexity-marks" aria-hidden="true">${[1, 2, 3].map(mark => `<i class="${mark <= level ? 'on' : ''}"></i>`).join('')}</span>
                <span class="sr-only">${t('creator.classes.primaryStat')}: ${classInfo.primaryStat}. ${t('creator.classes.complexity', { complexity: classInfo.complexity })}</span>
            </div>
        `;

        grid.appendChild(card);
    });
}

// The subclass, asked here when the chosen level already has it (a 2014 Sorcerer, Cleric or Warlock from level 1).
let subclassRun = 0;
const creatorLevel = () => parseInt(document.getElementById('new-char-level').value, 10) || 1;

async function renderSubclassChoice() {
    const run = ++subclassRun;
    const box = document.getElementById('creator-subclass');
    const select = document.getElementById('new-char-subclass');
    const classId = document.getElementById('new-char-class').value;
    const level = creatorLevel();
    const books = [...document.querySelectorAll('#new-char-books input:checked')].map(input => input.value);
    let list = [];
    if (classId) {
        const [progression, features] = await Promise.all([loadClassProgression(wizardEdition), loadClassFeatures(wizardEdition, getLocale(), books)]);
        const first = progression[classId] && firstSubclassLevel(progression[classId], classId, wizardEdition);
        if (first && level >= first) list = features.data[classId]?.subclasses || [];
    }
    if (run !== subclassRun) return; // a later pick has already drawn
    const chosen = list.some(entry => entry.index === select.value) ? select.value : '';
    select.replaceChildren(new Option(t('creator.s1.subclass.later'), ''), ...list.map(entry => new Option(entry.name, entry.index)));
    select.value = chosen;
    box.hidden = !list.length;
    document.getElementById('new-char-subclass-text').textContent = list.find(entry => entry.index === chosen)?.description?.[0] || '';
}
for (const type of ['input', 'change']) {
    document.addEventListener(type, event => {
        if (event.target.matches?.('#new-char-level, #new-char-books input, #new-char-subclass, #new-char-edition')) renderSubclassChoice();
        if (event.target.matches?.('#new-char-level') && selectedClass) showClassDetails('class-detail', wizardEdition, selectedClass, creatorLevel());
    });
}

function selectClass(classKey) {
    // Spells picked for another class do not carry over.
    if (classKey !== selectedClass) document.getElementById('starting-spells').value = '';
    selectedClass = classKey;
    document.getElementById('new-char-class').value = classKey;

    // Снять выделение со всех карточек
    document.querySelectorAll('.class-card').forEach(card => {
        card.classList.remove('selected');
    });

    // Выделить выбранную карточку
    const selectedCard = document.querySelector(`.class-card[data-class="${classKey}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    wizardEquipmentAnswers = {};
    renderClassSkillOptions();
    wizardManualCombatStats = false;
    updateWizardCombatStats();
    showClassDetails('class-detail', wizardEdition, classKey, creatorLevel());
    renderSubclassChoice();
}

// === РАСЫ, ПРОИСХОЖДЕНИЯ, МИРОВОЗЗРЕНИЯ ===

function loadRaces() {
    const raceSelect = document.getElementById('new-char-race');
    if (!raceSelect || typeof races === 'undefined') return;

    raceSelect.innerHTML = `<option value="">${t('creator.race.placeholder')}</option>`;

    const wizardRaces = getWizardRaces();
    Object.keys(wizardRaces).forEach(raceKey => {
        const race = wizardRaces[raceKey];
        const option = document.createElement('option');
        option.value = raceKey;
        option.textContent = race.name;
        raceSelect.appendChild(option);
    });
}

function updateSubraceOptions() {
    const raceKey = document.getElementById('new-char-race').value;
    const subraceContainer = document.getElementById('subrace-container');
    const subraceSelect = document.getElementById('new-char-subrace');
    const raceInfo = document.getElementById('race-info');
    wizardManualCombatStats = false;
    updateWizardCombatStats();

    const wizardRaces = getWizardRaces();
    if (!raceKey || !wizardRaces[raceKey]) {
        subraceContainer.style.display = 'none';
        raceInfo.innerHTML = '';
        return;
    }

    const race = wizardRaces[raceKey];

    // Показать родословные если есть
    if (race.subraces) {
        subraceContainer.style.display = 'block';
        subraceSelect.innerHTML = `<option value="">${t('creator.subrace.placeholder')}</option>`;

        Object.keys(race.subraces).forEach(subraceKey => {
            const subrace = race.subraces[subraceKey];
            const option = document.createElement('option');
            option.value = subraceKey;
            option.textContent = subrace.name;
            subraceSelect.appendChild(option);
        });

        // Добавляем обработчик изменения родословной
        subraceSelect.onchange = updateSubraceInfo;
    } else {
        subraceContainer.style.display = 'none';
        subraceSelect.value = '';
    }

    // Показать информацию о расе
    let info = `
        <h4>${race.name}</h4>
        <p><em>${race.description}</em></p>
        <p>${t('creator.race.speedSize', { speed: race.speed, size: race.size })}</p>
        <p>${t('creator.race.languages', { languages: race.languages.join(', ') })}</p>
        <p>${wizardEdition === '2014' ? t('creator.race.abilityBonus', { bonus: formatAbilityBonus(race.abilityBonus) }) : t('creator.race.abilityBonusFromBackground')}</p>
        <p>${t('creator.race.features')}</p>
        <ul>
            ${race.features.map(f => `<li><strong>${f.name}:</strong> ${f.description}</li>`).join('')}
        </ul>
    `;

    raceInfo.innerHTML = info;
}

function updateSubraceInfo() {
    const raceKey = document.getElementById('new-char-race').value;
    const subraceKey = document.getElementById('new-char-subrace').value;
    const raceInfo = document.getElementById('race-info');

    if (!raceKey || !subraceKey || !getWizardRaces()[raceKey]) {
        // Показываем только расовую информацию
        updateSubraceOptions();
        return;
    }

    const race = getWizardRaces()[raceKey];
    const subrace = race.subraces[subraceKey];

    // Показать информацию о расе И родословной
    let info = `
        <h4>${race.name} — ${subrace.name}</h4>
        <p><em>${race.description}</em></p>
        <p>${t('creator.race.speedSize', { speed: race.speed, size: race.size })}</p>
        <p>${t('creator.race.languages', { languages: race.languages.join(', ') })}</p>
        <p>${t('creator.race.abilityBonus', { bonus: formatAbilityBonus(race.abilityBonus) + (subrace.abilityBonus ? ' + ' + formatAbilityBonus(subrace.abilityBonus) : '') })}</p>
        <p>${t('creator.race.features')}</p>
        <ul>
            ${race.features.map(f => `<li><strong>${f.name}:</strong> ${f.description}</li>`).join('')}
        </ul>
        <p>${t('creator.race.subraceFeatures', { name: subrace.name })}</p>
        <ul>
            ${subrace.features.map(f => `<li><strong>${f.name}:</strong> ${f.description}</li>`).join('')}
        </ul>
    `;

    raceInfo.innerHTML = info;
}

function abilityName(key) {
    return { str: t('creator.abilityName.str'), dex: t('creator.abilityName.dex'), con: t('creator.abilityName.con'), int: t('creator.abilityName.int'), wis: t('creator.abilityName.wis'), cha: t('creator.abilityName.cha') }[key];
}

function abilityShortName(key) {
    return { str: t('creator.abilityShort.str'), dex: t('creator.abilityShort.dex'), con: t('creator.abilityShort.con'), int: t('creator.abilityShort.int'), wis: t('creator.abilityShort.wis'), cha: t('creator.abilityShort.cha') }[key];
}

function formatAbilityBonus(bonus) {
    const parts = [];
    for (let key in bonus) {
        if (key === 'any') {
            parts.push(t('creator.abilityBonus.any', { n: bonus[key] }));
        } else {
            parts.push(`${abilityName(key)} +${bonus[key]}`);
        }
    }
    return parts.join(', ');
}

function loadBackgrounds() {
    const backgroundSelect = document.getElementById('new-char-background');
    if (!backgroundSelect || typeof backgrounds === 'undefined') return;

    backgroundSelect.innerHTML = `<option value="">${t('creator.background.placeholder')}</option>`;

    const wizardBackgrounds = getWizardBackgrounds();
    Object.keys(wizardBackgrounds).forEach(bgKey => {
        const bg = wizardBackgrounds[bgKey];
        const option = document.createElement('option');
        option.value = bgKey;
        option.textContent = bg.name;
        backgroundSelect.appendChild(option);
    });
}

function updateBackgroundInfo() {
    const bgKey = document.getElementById('new-char-background').value;
    const bgInfo = document.getElementById('background-info');
    wizardEquipmentAnswers = {};
    renderClassSkillOptions();

    const wizardBackgrounds = getWizardBackgrounds();
    if (!bgKey || !wizardBackgrounds[bgKey]) {
        bgInfo.innerHTML = '';
        document.getElementById('background-ability-choice').innerHTML = '';
        return;
    }

    const bg = wizardBackgrounds[bgKey];
    const abilityChoice = document.getElementById('background-ability-choice');
    if (wizardEdition === '2024') {
        const choices = bg.abilityScores.map(key => `<option value="${key}">${abilityName(key)}</option>`).join('');
        abilityChoice.innerHTML = `<p>${t('creator.background.abilityChoice')}</p><label>+2 <select id="background-ability-2" class="form-input" onchange="updateWizardCombatStats()">${choices}</select></label><label>+1 <select id="background-ability-1" class="form-input" onchange="updateWizardCombatStats()">${choices}</select></label>`;
    } else abilityChoice.innerHTML = '';

    let info = `
        <h4>${bg.name}</h4>
        <p><em>${bg.description}</em></p>
        <p>${t('creator.background.skills', { skills: bg.skillProficiencies.map(skillLabel).join(', ') })}</p>
        ${bg.toolProficiencies.length > 0 ? `<p>${t('creator.background.tools', { tools: bg.toolProficiencies.join(', ') })}</p>` : ''}
        ${bg.languages > 0 ? `<p>${t('creator.background.languages', { count: bg.languages })}</p>` : ''}
        ${wizardEdition === '2024'
            // A 2024 feature is the origin feat, whose text has headings and lists of its own.
            ? `<p>${t('creator.background.feature', { name: bg.feature.name, description: '' })}</p>${bodyHtml(bg.feature.description)}`
            : `<p>${t('creator.background.feature', { name: bg.feature.name, description: bg.feature.description })}</p>`}
        <p>${t('creator.background.equipment')}</p>
        <ul>
            ${bg.equipment.map(item => `<li>${item}</li>`).join('')}
        </ul>
    `;

    bgInfo.innerHTML = info;
}

function loadAlignments() {
    const alignmentSelect = document.getElementById('new-char-alignment');
    if (!alignmentSelect || typeof alignments === 'undefined') return;

    alignmentSelect.innerHTML = `<option value="">${t('creator.alignment.placeholder')}</option>`;

    Object.keys(alignments).forEach(alignKey => {
        const align = alignments[alignKey];
        const option = document.createElement('option');
        option.value = alignKey;
        option.textContent = `${align.name} (${align.short})`;
        alignmentSelect.appendChild(option);
    });

    // Добавляем обработчик изменения мировоззрения
    alignmentSelect.onchange = updateAlignmentInfo;
}

function updateAlignmentInfo() {
    const alignKey = document.getElementById('new-char-alignment').value;
    const alignInfo = document.getElementById('alignment-info');

    if (!alignKey || typeof alignments === 'undefined') {
        alignInfo.innerHTML = '';
        return;
    }

    const align = alignments[alignKey];

    let info = `
        <h4>${t('creator.alignment.title', { name: align.name, short: align.short })}</h4>
        <p><em>${align.description}</em></p>
        <p>${t('creator.alignment.meaning')}</p>
        <p style="font-size: 0.8125rem;">${getAlignmentDetails(alignKey)}</p>
    `;

    alignInfo.innerHTML = info;
}

function getAlignmentDetails(alignKey) {
    const known = ['lg', 'ng', 'cg', 'ln', 'tn', 'cn', 'le', 'ne', 'ce'];
    if (!known.includes(alignKey)) return t('creator.alignment.detailsFallback');
    return {
        lg: t('creator.alignment.details.lg'), ng: t('creator.alignment.details.ng'), cg: t('creator.alignment.details.cg'),
        ln: t('creator.alignment.details.ln'), tn: t('creator.alignment.details.tn'), cn: t('creator.alignment.details.cn'),
        le: t('creator.alignment.details.le'), ne: t('creator.alignment.details.ne'), ce: t('creator.alignment.details.ce')
    }[alignKey];
}

function closeCharacterCreator() {
    document.getElementById('character-creator-modal').classList.remove('active');
    currentWizardStep = 1;
}

function goToWizardStep(step) {
    currentWizardStep = step;

    // Скрыть все шаги
    document.querySelectorAll('.wizard-step').forEach(s => s.classList.remove('active'));

    // Показать нужный шаг
    const targetStep = document.getElementById(`wizard-step-${step}`);
    if (targetStep) {
        targetStep.classList.add('active');
    }

    // Обновить прогресс-бар
    updateWizardProgress();

    // Обновить кнопки навигации
    updateWizardButtons();

    // Если шаг 2 - обновить характеристики под выбранный класс
    if (step === 2 && typeof onStatsStepEnter === 'function') {
        onStatsStepEnter();
    }

    // Если шаг 5 - заполнить сводку
    if (step === 3) { renderClassSkillOptions(); renderLanguageChoices(); }
    if (step === 4) updateWizardCombatStats();
    if (step === 5) renderEquipmentStep();
    if (step === 6) {
        renderSpellcastingNote();
        renderStartingSpellOptions();
    }
    if (step === 7) {
        updateWizardCombatStats();
        renderCharacterSummary();
    }
}

// The steps already passed open again from the progress bar; forward goes through "Next", which checks each step.
document.addEventListener('click', event => {
    const step = Number(event.target.closest?.('.wizard-step-indicator')?.dataset.step);
    if (step && step < currentWizardStep) goToWizardStep(step);
});

function updateWizardProgress() {
    // Обновить круги прогресс-бара
    document.querySelectorAll('.wizard-step-circle').forEach((circle, index) => {
        const stepNum = index + 1;
        circle.classList.remove('active', 'completed');

        if (stepNum < currentWizardStep) {
            circle.classList.add('completed');
            circle.textContent = ''; // Будет показан галочка через CSS
        } else if (stepNum === currentWizardStep) {
            circle.classList.add('active');
            circle.textContent = stepNum;
        } else {
            circle.textContent = stepNum;
        }
    });

    // Обновить линии
    document.querySelectorAll('.wizard-step-line').forEach((line, index) => {
        if (index < currentWizardStep - 1) {
            line.classList.add('completed');
        } else {
            line.classList.remove('completed');
        }
    });
}

function updateWizardButtons() {
    const btnBack = document.getElementById('wizard-btn-back');
    const btnNext = document.getElementById('wizard-btn-next');
    const btnCreate = document.getElementById('wizard-btn-create');

    // Показать/скрыть кнопки в зависимости от текущего шага
    if (currentWizardStep === 1) {
        btnBack.style.display = 'none';
        btnNext.style.display = 'block';
        btnCreate.style.display = 'none';
    } else if (currentWizardStep === 7) {
        btnBack.style.display = 'block';
        btnNext.style.display = 'none';
        btnCreate.style.display = 'block';
    } else {
        btnBack.style.display = 'block';
        btnNext.style.display = 'block';
        btnCreate.style.display = 'none';
    }
}

function wizardNextStep() {
    // Валидация текущего шага
    if (!validateWizardStep(currentWizardStep)) {
        return;
    }

    // Перейти на следующий шаг
    if (currentWizardStep < 7) {
        goToWizardStep(currentWizardStep + 1);
    }
}

function wizardPrevStep() {
    // Перейти на предыдущий шаг
    if (currentWizardStep > 1) {
        goToWizardStep(currentWizardStep - 1);
    }
}

function validateWizardStep(step) {
    switch(step) {
        case 1: // Имя, Класс, Раса, Происхождение
            const name = document.getElementById('new-char-name').value.trim();
            const charClass = document.getElementById('new-char-class').value;
            const race = document.getElementById('new-char-race').value;
            const background = document.getElementById('new-char-background').value;

            if (!name) {
                alert(t('creator.alert.nameRequired'));
                return false;
            }
            if (!charClass || !selectedClass) {
                alert(t('creator.alert.classRequired'));
                return false;
            }
            if (!race) {
                alert(t('creator.alert.raceRequired'));
                return false;
            }

            // Проверяем выбор родословной если она есть
            const raceData = getWizardRaces()[race];
            if (raceData && raceData.subraces) {
                const subrace = document.getElementById('new-char-subrace').value;
                if (!subrace) {
                    alert(t('creator.alert.subraceRequired'));
                    return false;
                }
            }

            if (!background) {
                alert(t('creator.alert.backgroundRequired'));
                return false;
            }
            return true;

        case 2: // Характеристики
            return validateStatsStep();

        case 3: {
            const count = getWizardSkillCount(selectedClass);
            if (wizardSelectedClassSkills.size !== count) { alert(t('creator.alert.skillsExact', { count })); return false; }
            return true;
        }

        case 4:
        case 5:
            return true; // Пока без валидации

        case 6:
            if (selectedClass === 'wizard') {
                const spells = parseStartingSpellEntries();
                const cantrips = spells.filter(spell => spell.level === 0).length;
                const firstLevel = spells.filter(spell => spell.level === 1).length;
                if (cantrips !== 3 || firstLevel !== 6) {
                    alert(t('creator.alert.wizardSpells', { cantrips, spells: firstLevel }));
                    return false;
                }
            }
            return true;

        default:
            return true;
    }
}

// Point Buy система
function calculatePointBuy() {
    const inputs = STAT_KEYS.map(k => document.getElementById(`new-${k}`));
    const remaining = remainingPoints(inputs.map(input => input.value));

    const remainingEl = document.getElementById('points-remaining');
    if (remainingEl) {
        remainingEl.textContent = remaining;
        remainingEl.style.color = remaining === 0 ? '#22c55e' : (remaining < 0 ? '#ef4444' : terminalLook() ? '' : 'white');
    }

    // The − and + beside a score stop where the range or the points end.
    inputs.forEach((input, index) => {
        const stepper = input.parentElement;
        if (!stepper.classList.contains('stat-stepper')) return;
        const scores = inputs.map(other => other.value);
        const value = parseInt(input.value, 10) || MIN;
        stepper.querySelector('[data-step="-1"]').disabled = value <= MIN;
        stepper.querySelector('[data-step="1"]').disabled = value >= MAX || affordableScore(scores, index, value + 1) <= value;
    });

    return remaining;
}

// Phones show no arrows on a number field, so each score gets its own − and +.
function addStatSteppers() {
    STAT_KEYS.forEach(key => {
        const input = document.getElementById(`new-${key}`);
        if (input.parentElement.classList.contains('stat-stepper')) return;
        const stepper = document.createElement('span');
        stepper.className = 'stat-stepper';
        input.replaceWith(stepper);
        const button = step => {
            const element = document.createElement('button');
            element.type = 'button';
            element.dataset.step = step;
            element.textContent = step < 0 ? '−' : '+';
            element.addEventListener('click', () => {
                input.value = (parseInt(input.value, 10) || MIN) + step;
                input.dispatchEvent(new Event('change', { bubbles: true }));
            });
            return element;
        };
        stepper.append(button(-1), input, button(1));
        // A typed score is pulled back to what the rules and the points allow.
        input.addEventListener('change', () => {
            if (statsMode === 'random' || statsMode === 'own') return;
            const inputs = STAT_KEYS.map(k => document.getElementById(`new-${k}`));
            input.value = affordableScore(inputs.map(other => other.value), STAT_KEYS.indexOf(key), input.value);
            calculatePointBuy();
        });
    });
}

// === РЕЖИМЫ РАСПРЕДЕЛЕНИЯ ХАРАКТЕРИСТИК ===
const STAT_KEYS = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8]; // ровно 27 очков Point Buy

// Приоритет характеристик по классам (от самой важной к наименее важной)
const CLASS_STAT_PRIORITY = {
    barbarian: ['str', 'con', 'dex', 'wis', 'cha', 'int'],
    bard:      ['cha', 'dex', 'con', 'wis', 'int', 'str'],
    cleric:    ['wis', 'con', 'str', 'dex', 'cha', 'int'],
    druid:     ['wis', 'con', 'dex', 'int', 'cha', 'str'],
    fighter:   ['str', 'con', 'dex', 'wis', 'cha', 'int'],
    monk:      ['dex', 'wis', 'con', 'str', 'int', 'cha'],
    paladin:   ['str', 'cha', 'con', 'wis', 'dex', 'int'],
    ranger:    ['dex', 'wis', 'con', 'str', 'int', 'cha'],
    rogue:     ['dex', 'con', 'int', 'cha', 'wis', 'str'],
    sorcerer:  ['cha', 'con', 'dex', 'wis', 'int', 'str'],
    warlock:   ['cha', 'con', 'dex', 'wis', 'int', 'str'],
    wizard:    ['int', 'con', 'dex', 'wis', 'cha', 'str']
};

let statsMode = 'pointbuy'; // 'pointbuy' | 'optimized' | 'random' | 'own'
let statsRolls = [];
let lastStatsClass = null;

function getStatPriority() {
    return CLASS_STAT_PRIORITY[selectedClass] || STAT_KEYS;
}

function setStatInputs(values) {
    STAT_KEYS.forEach(k => {
        document.getElementById(`new-${k}`).value = values[k];
    });
}

function updateStatsHint() {
    const hint = document.getElementById('stats-mode-hint');
    if (!hint) return;
    const className = selectedClass && classData[selectedClass] ? classData[selectedClass].name : t('creator.stats.yourClass');

    if (statsMode === 'optimized') {
        hint.textContent = t('creator.stats.hintOptimized', { className });
    } else if (statsMode === 'random') {
        hint.textContent = t('creator.stats.hintRandom');
    } else if (statsMode === 'own') {
        hint.textContent = t('creator.stats.hintOwn');
    } else {
        hint.textContent = t('creator.stats.hintPointBuy');
    }
}

function setStatsMode(mode) {
    statsMode = mode;

    const radio = document.querySelector(`input[name="stats-mode"][value="${mode}"]`);
    if (radio) radio.checked = true;

    const isRandom = mode === 'random';
    addStatSteppers();
    document.querySelector('.stat-inputs').classList.toggle('is-random', isRandom || mode === 'own');
    STAT_KEYS.forEach(k => {
        const el = document.getElementById(`new-${k}`);
        el.min = mode === 'own' ? 1 : isRandom ? 3 : 8;
        el.max = mode === 'own' ? 30 : isRandom ? 18 : 15;
    });

    document.getElementById('point-buy-info').style.display = isRandom || mode === 'own' ? 'none' : '';
    document.getElementById('random-stats-panel').style.display = isRandom ? 'block' : 'none';

    if (mode === 'pointbuy') {
        const base = {};
        STAT_KEYS.forEach(k => base[k] = 8);
        setStatInputs(base);
    } else if (mode === 'optimized') {
        applyOptimizedStats();
    } else if (mode === 'random') {
        rollStats();
    }

    updateStatsHint();
    calculatePointBuy();
}

function applyOptimizedStats() {
    const values = {};
    getStatPriority().forEach((k, i) => values[k] = STANDARD_ARRAY[i]);
    setStatInputs(values);
    lastStatsClass = selectedClass;
}

function roll4d6DropLowest() {
    const rolls = rollMultipleDice(4, 6).sort((a, b) => a - b);
    return { rolls, total: rolls[1] + rolls[2] + rolls[3] };
}

function rollStats() {
    statsRolls = Array.from({ length: 6 }, roll4d6DropLowest);
    applyRolledStats();
}

function applyRolledStats() {
    if (!statsRolls.length) return;

    const byClass = document.getElementById('random-by-class').checked;
    let totals = statsRolls.map(r => r.total);
    let keys = STAT_KEYS;

    if (byClass) {
        totals = [...totals].sort((a, b) => b - a);
        keys = getStatPriority();
    }

    const values = {};
    keys.forEach((k, i) => values[k] = totals[i]);
    setStatInputs(values);
    lastStatsClass = selectedClass;

    document.getElementById('random-rolls').innerHTML = statsRolls.map(r => `
        <span class="roll-chip">
            <strong>${r.total}</strong>
            <small><s>${r.rolls[0]}</s> ${r.rolls.slice(1).join(' ')}</small>
        </span>
    `).join('');
}

// При возврате на шаг 2 подстраиваем значения, если класс сменился
function onStatsStepEnter() {
    if (lastStatsClass !== selectedClass) {
        if (statsMode === 'optimized') {
            applyOptimizedStats();
            calculatePointBuy();
        } else if (statsMode === 'random' && statsRolls.length &&
                   document.getElementById('random-by-class').checked) {
            applyRolledStats();
        }
    }
    updateStatsHint();
}

function resetStatsMode() {
    statsRolls = [];
    lastStatsClass = null;
    const cb = document.getElementById('random-by-class');
    if (cb) cb.checked = false;
    const rolls = document.getElementById('random-rolls');
    if (rolls) rolls.innerHTML = '';
    setStatsMode('pointbuy');
}

function validateStatsStep() {
    if (statsMode === 'random') {
        if (!statsRolls.length) {
            alert(t('creator.alert.rollFirst'));
            return false;
        }
        const bad = STAT_KEYS.some(k => {
            const v = parseInt(document.getElementById(`new-${k}`).value);
            return isNaN(v) || v < 3 || v > 18;
        });
        if (bad) {
            alert(t('creator.alert.statRange'));
            return false;
        }
        return true;
    }

    if (statsMode === 'own') {
        const bad = STAT_KEYS.some(k => {
            const v = Number(document.getElementById(`new-${k}`).value);
            return !Number.isInteger(v) || v < 1 || v > 30;
        });
        if (bad) alert(t('creator.alert.ownRange'));
        return !bad;
    }

    const remaining = calculatePointBuy();
    if (remaining !== 0) {
        alert(t('creator.alert.pointsLeft', { remaining }));
        return false;
    }
    return true;
}


function renderCharacterSummary() {
    const name = document.getElementById('new-char-name').value;

    // Раса и родословная
    const raceSelect = document.getElementById('new-char-race');
    const raceKey = raceSelect.value;
    const raceName = raceSelect.selectedOptions[0]?.text || t('creator.summary.noRace');

    const subraceSelect = document.getElementById('new-char-subrace');
    const subraceKey = subraceSelect.value;
    const subraceName = subraceKey ? ` (${subraceSelect.selectedOptions[0]?.text})` : '';

    // Происхождение
    const backgroundSelect = document.getElementById('new-char-background');
    const backgroundKey = backgroundSelect.value;
    const backgroundName = backgroundSelect.selectedOptions[0]?.text || t('creator.summary.noBackground');

    // Мировоззрение
    const alignmentSelect = document.getElementById('new-char-alignment');
    const alignmentKey = alignmentSelect.value;
    const alignmentName = alignmentKey ? alignmentSelect.selectedOptions[0]?.text : t('creator.summary.noAlignment');

    // Класс
    const classSelect = document.getElementById('new-char-class');
    const charClass = selectedClass && classData[selectedClass] ? classData[selectedClass].name : t('creator.summary.noClass');
    const level = document.getElementById('new-char-level').value;

    // Характеристики (базовые из формы)
    const str = document.getElementById('new-str').value;
    const dex = document.getElementById('new-dex').value;
    const con = document.getElementById('new-con').value;
    const int = document.getElementById('new-int').value;
    const wis = document.getElementById('new-wis').value;
    const cha = document.getElementById('new-cha').value;

    // Финальные характеристики с расовыми бонусами
    let finalStr = parseInt(str), finalDex = parseInt(dex), finalCon = parseInt(con);
    let finalInt = parseInt(int), finalWis = parseInt(wis), finalCha = parseInt(cha);

    if (statsMode !== 'own' && raceKey && getWizardRaces()[raceKey]) {
        const race = getWizardRaces()[raceKey];
        if (race.abilityBonus.str) finalStr += race.abilityBonus.str;
        if (race.abilityBonus.dex) finalDex += race.abilityBonus.dex;
        if (race.abilityBonus.con) finalCon += race.abilityBonus.con;
        if (race.abilityBonus.int) finalInt += race.abilityBonus.int;
        if (race.abilityBonus.wis) finalWis += race.abilityBonus.wis;
        if (race.abilityBonus.cha) finalCha += race.abilityBonus.cha;

        if (subraceKey && race.subraces && race.subraces[subraceKey]) {
            const subrace = race.subraces[subraceKey];
            if (subrace.abilityBonus.str) finalStr += subrace.abilityBonus.str;
            if (subrace.abilityBonus.dex) finalDex += subrace.abilityBonus.dex;
            if (subrace.abilityBonus.con) finalCon += subrace.abilityBonus.con;
            if (subrace.abilityBonus.int) finalInt += subrace.abilityBonus.int;
            if (subrace.abilityBonus.wis) finalWis += subrace.abilityBonus.wis;
            if (subrace.abilityBonus.cha) finalCha += subrace.abilityBonus.cha;
        }
    }
    if (statsMode !== 'own' && wizardEdition === '2024') {
        const bg = getWizardBackgrounds()[backgroundKey];
        const ability2 = document.getElementById('background-ability-2')?.value || bg?.abilityScores?.[0];
        const ability1 = document.getElementById('background-ability-1')?.value || bg?.abilityScores?.[1];
        const finals = { str: finalStr, dex: finalDex, con: finalCon, int: finalInt, wis: finalWis, cha: finalCha };
        if (ability2) finals[ability2] += 2;
        if (ability1 && ability1 !== ability2) finals[ability1] += 1;
        ({ str: finalStr, dex: finalDex, con: finalCon, int: finalInt, wis: finalWis, cha: finalCha } = finals);
    }

    const ac = document.getElementById('new-ac').value;
    const hpMax = document.getElementById('new-hp-max').value;

    const summary = document.getElementById('character-summary');
    const abilitiesText = [['str', finalStr, str], ['dex', finalDex, dex], ['con', finalCon, con], ['int', finalInt, int], ['wis', finalWis, wis], ['cha', finalCha, cha]]
        .map(([key, final, base]) => `${abilityShortName(key)} ${final}${statsMode === 'own' ? '' : ` (${base})`}`).join(', ');
    const skillsText = [...new Set([...(getWizardBackgrounds()[backgroundKey]?.skillProficiencies || []), ...wizardSelectedClassSkills])].map(skillLabel).join(', ') || '—';
    const equipmentText = document.getElementById('equipment-preview')?.textContent || '—';
    const spellsText = parseStartingSpellEntries().map(spell => `${spell.level === 0 ? t('creator.spells.cantripPrefix') : ''}${spell.name}`).join(', ') || '—';
    summary.innerHTML = `
        <div class="summary-row">
            <span class="summary-label">${t('creator.summary.name')}</span>
            <span class="summary-value">${name}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">${t('creator.summary.race')}</span>
            <span class="summary-value">${raceName}${subraceName}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">${t('creator.summary.background')}</span>
            <span class="summary-value">${backgroundName}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">${t('creator.summary.alignment')}</span>
            <span class="summary-value">${alignmentName}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">${t('creator.summary.class')}</span>
            <span class="summary-value">${t('creator.summary.classLevel', { charClass, level })}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">${t('creator.summary.abilities')}</span>
            <span class="summary-value">
                ${abilitiesText}
            </span>
        </div>
        <div class="summary-row">
            <span class="summary-label">${t('creator.summary.ac')}</span>
            <span class="summary-value">${ac}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">${t('creator.summary.hp')}</span>
            <span class="summary-value">${hpMax}</span>
        </div>
        <div class="summary-row"><span class="summary-label">${t('creator.summary.edition')}</span><span class="summary-value">D&amp;D 5e (${wizardEdition})</span></div>
        <div class="summary-row"><span class="summary-label">${t('creator.summary.skills')}</span><span class="summary-value">${skillsText}</span></div>
        <div class="summary-row"><span class="summary-label">${t('creator.summary.equipment')}</span><span class="summary-value">${equipmentText}</span></div>
        <div class="summary-row"><span class="summary-label">${t('creator.summary.spells')}</span><span class="summary-value">${spellsText}</span></div>
        <div class="summary-info">
            <p><small>${t('creator.summary.note')}</small></p>
        </div>
    `;
}

async function createNewCharacter() {
    const name = document.getElementById('new-char-name').value.trim();
    const raceKey = document.getElementById('new-char-race').value;
    const subraceKey = document.getElementById('new-char-subrace').value;
    const backgroundKey = document.getElementById('new-char-background').value;
    const alignmentKey = document.getElementById('new-char-alignment').value;

    if (!name) {
        alert(t('creator.alert.nameRequired'));
        return;
    }
    if (!raceKey) {
        alert(t('creator.alert.raceRequired'));
        return;
    }
    if (!backgroundKey) {
        alert(t('creator.alert.backgroundRequired'));
        return;
    }

    // Базовые характеристики
    let baseStr = parseInt(document.getElementById('new-str').value);
    let baseDex = parseInt(document.getElementById('new-dex').value);
    let baseCon = parseInt(document.getElementById('new-con').value);
    let baseInt = parseInt(document.getElementById('new-int').value);
    let baseWis = parseInt(document.getElementById('new-wis').value);
    let baseCha = parseInt(document.getElementById('new-cha').value);

    // Бонусы характеристик зависят от редакции.
    const race = getWizardRaces()[raceKey];
    const subrace = subraceKey && race.subraces ? race.subraces[subraceKey] : null;

    // Бонусы от основной расы
    if (race.abilityBonus.str) baseStr += race.abilityBonus.str;
    if (race.abilityBonus.dex) baseDex += race.abilityBonus.dex;
    if (race.abilityBonus.con) baseCon += race.abilityBonus.con;
    if (race.abilityBonus.int) baseInt += race.abilityBonus.int;
    if (race.abilityBonus.wis) baseWis += race.abilityBonus.wis;
    if (race.abilityBonus.cha) baseCha += race.abilityBonus.cha;

    // Бонусы от родословной
    if (subrace && subrace.abilityBonus) {
        if (subrace.abilityBonus.str) baseStr += subrace.abilityBonus.str;
        if (subrace.abilityBonus.dex) baseDex += subrace.abilityBonus.dex;
        if (subrace.abilityBonus.con) baseCon += subrace.abilityBonus.con;
        if (subrace.abilityBonus.int) baseInt += subrace.abilityBonus.int;
        if (subrace.abilityBonus.wis) baseWis += subrace.abilityBonus.wis;
        if (subrace.abilityBonus.cha) baseCha += subrace.abilityBonus.cha;
    }

    if (statsMode !== 'own' && wizardEdition === '2024') {
        const bg = getWizardBackgrounds()[backgroundKey];
        const ability2 = document.getElementById('background-ability-2')?.value || bg.abilityScores[0];
        const ability1 = document.getElementById('background-ability-1')?.value || bg.abilityScores[1];
        if (ability1 === ability2) { alert(t('creator.alert.bonusDistinct')); return; }
        const scores = { str: baseStr, dex: baseDex, con: baseCon, int: baseInt, wis: baseWis, cha: baseCha };
        scores[ability2] += 2; scores[ability1] += 1;
        ({ str: baseStr, dex: baseDex, con: baseCon, int: baseInt, wis: baseWis, cha: baseCha } = scores);
    }

    const abilityScores = statsMode === 'own' ? finalAbilityScores()
        : { str: baseStr, dex: baseDex, con: baseCon, int: baseInt, wis: baseWis, cha: baseCha };
    const creationRequest = { ...creationInput(), abilityScores };
    let created;
    try { created = await runCreation(creationRequest); } catch (error) { console.error(error); alert(t('creator.alert.creationFailed')); return; }
    const creation = created.result;

    const newChar = {
        id: generateCharacterId(),
        edition: wizardEdition,
        name: name,
        race: raceKey,
        subrace: subraceKey || '',
        background: backgroundKey,
        originFeat: wizardEdition === '2024' ? getWizardBackgrounds()[backgroundKey].feat : '',
        abilityScoreBonuses: wizardEdition === '2024' ? { [document.getElementById('background-ability-2').value]: 2, [document.getElementById('background-ability-1').value]: 1 } : {},
        alignment: alignmentKey || '',
        class: document.getElementById('new-char-class').value,
        level: 1,
        books: wizardEdition === '2014' ? [...document.querySelectorAll('#new-char-books input:checked')].map(box => box.value) : [],
        skillProficiencies: creation.skills.map(id => SKILL_NAMES_RU[id] || id),
        startingSpells: document.getElementById('starting-spells').value.split(/\r?\n/).map(x => x.trim()).filter(Boolean),
        ...abilityScores,
        // A value the player typed by hand wins; otherwise the engine's.
        ac: wizardManualCombatStats ? parseInt(document.getElementById('new-ac').value) : creation.armorClass,
        hpMax: wizardManualCombatStats ? parseInt(document.getElementById('new-hp-max').value) : creation.hitPoints,
        // The sheet keeps the armor class current from armor and ability scores until the player types one in.
        acAuto: !wizardManualCombatStats,
        money: { gold: 0, silver: 0, copper: 0 },
        languages: chosenLanguages(raceKey, backgroundKey),
        toolProficiencies: [...getWizardBackgrounds()[backgroundKey].toolProficiencies]
    };

    const background = getWizardBackgrounds()[backgroundKey];
    // Gear and gold from the class and background, resolved by the rules engine from the SRD equipment catalog.
    const inventory = inventoryFromResult(creation);
    const startMoney = creation.wallet;

    storage.setItem(`${newChar.id}-inventory`, JSON.stringify(inventory));
    const spellEntries = newChar.startingSpells.map((line, index) => {
        const levelMatch = line.match(/^(?:([0-9])\s*[:—-]\s*)/);
        return { id: Date.now() + index, name: levelMatch ? line.slice(levelMatch[0].length).trim() : line, level: levelMatch ? parseInt(levelMatch[1], 10) : 1, time: '', range: '', duration: '', components: [], material: '', roll: '', description: '' };
    }).filter(spell => spell.name);
    // The picks are names and levels; their cards come from the catalog. Without it they stay name-only for now.
    const withCards = await fillBlankSpells(spellEntries, SPELLS_CATALOG[wizardEdition], async () => (await loadSpellDetails(wizardEdition, getLocale())).data).catch(() => null);
    storage.setItem(`${newChar.id}-spells`, JSON.stringify(withCards || spellEntries));

    // Инициализируем хиты для нового персонажа
    storage.setItem(`${newChar.id}-hp`, newChar.hpMax);

    // Инициализируем деньги для нового персонажа
    newChar.money = startMoney;
    storage.setItem(`${newChar.id}-money`, JSON.stringify(newChar.money));

    // Инициализируем вдохновение для нового персонажа
    storage.setItem(`${newChar.id}-inspiration-player`, 'false');
    storage.setItem(`${newChar.id}-inspiration-dm`, 'false');

    // Инициализируем истощение для нового персонажа
    storage.setItem(`${newChar.id}-exhaustion`, '0');

    // Инициализируем состояния для нового персонажа
    storage.setItem(`${newChar.id}-conditions`, JSON.stringify([]));

    // Сохраняем способности от расы и происхождения
    const raceAbilities = [];

    // Добавляем способности расы
    race.features.forEach(feature => {
        raceAbilities.push({
            id: Date.now() + Math.random(),
            name: feature.name,
            description: feature.description,
            source: t('creator.ability.sourceRace', { name: race.name }),
            maxUses: 0,
            currentUses: 0,
            recharge: 'passive'
        });
    });

    // Добавляем способности родословной если есть
    if (subrace && subrace.features) {
        subrace.features.forEach(feature => {
            raceAbilities.push({
                id: Date.now() + Math.random(),
                name: feature.name,
                description: feature.description,
                source: t('creator.ability.sourceSubrace', { name: subrace.name }),
                maxUses: 0,
                currentUses: 0,
                recharge: 'passive'
            });
        });
    }

    // Добавляем способность от происхождения
    raceAbilities.push({
        id: Date.now() + Math.random(),
        name: background.feature.name,
        description: background.feature.description,
        source: t('creator.ability.sourceBackground', { name: background.name }),
        maxUses: 0,
        currentUses: 0,
        recharge: 'passive'
    });

    storage.setItem(`${newChar.id}-learned-abilities`, JSON.stringify(raceAbilities));


    const subclassSelect = document.getElementById('new-char-subclass');
    if (!document.getElementById('creator-subclass').hidden && subclassSelect.value) {
        newChar.subclass = { id: subclassSelect.value, name: subclassSelect.selectedOptions[0].textContent };
        // Draconic Sorcerers have 1 hit point more for every level; later levels add their own.
        if (!wizardManualCombatStats) newChar.hpMax += subclassHpPerLevel(newChar, newChar.class);
    }

    characters.push(newChar);
    saveCharacters();
    switchCharacter(newChar.id);
    await learnStartingFeatures();
    const targetLevel = Math.min(20, Math.max(1, parseInt(document.getElementById('new-char-level').value, 10) || 1));
    if (targetLevel > 1) await raiseToLevel(targetLevel, { addHp: !wizardManualCombatStats });
    closeCharacterCreator();

    // Показываем уведомление
    const alignText = alignmentKey && alignments[alignmentKey] ? alignments[alignmentKey].short : '';
    showRollResult(t('creator.created.title'), t('creator.created.body', { name }),
        `${race.name}${subrace ? ' (' + subrace.name + ')' : ''} ${alignText ? '• ' + alignText : ''} • ${background.name}`);
    showReceipt(creation, created.namesById);
}

// After creation: what each choice gave, so a missing item or gold is easy to spot.
function showReceipt(creation, namesById) {
    const body = document.getElementById('receipt-body');
    if (!body) return;
    body.innerHTML = receiptHtml(creation, { skillLabel, abilityName, namesById });
    document.getElementById('receipt-modal').classList.add('active');
}
// The choices owed by a Character created above level 1 open once the receipt is read.
function closeReceipt() {
    document.getElementById('receipt-modal')?.classList.remove('active');
    if (character?.pendingChoices?.length) openPendingChoices();
}

// Inline handlers in index.html cannot assign module-scoped variables, so they call these.
function setWizardManualCombatStats(value) { wizardManualCombatStats = value; }

export { closeReceipt, RULES_2024_RU, applyRolledStats, calculatePointBuy, changeWizardEdition, closeCharacterCreator, createNewCharacter, openCharacterCreator, renderStartingSpellOptions, rollStats, rules2024Species, setStatsMode, setWizardManualCombatStats, toggleClassSkill, toggleStartingEquipment, updateBackgroundInfo, updateSubraceOptions, updateWizardCombatStats, wizardNextStep, wizardPrevStep };

// The Creator's class cards, species, backgrounds and alignments come from the catalogs, so when the
// catalogs or the Locale change while it is open, redraw them and keep what the player already chose.
function redrawCharacterCreator() {
    if (!document.getElementById('character-creator-modal')?.classList.contains('active')) return;
    const value = id => document.getElementById(id)?.value || '';
    const chosen = { race: value('new-char-race'), subrace: value('new-char-subrace'), background: value('new-char-background'), alignment: value('new-char-alignment') };
    renderClassCards();
    if (selectedClass) document.querySelector(`.class-card[data-class="${selectedClass}"]`)?.classList.add('selected');
    loadRaces(); loadBackgrounds(); loadAlignments();
    const restore = (id, v) => { const el = document.getElementById(id); if (el && v) el.value = v; };
    restore('new-char-race', chosen.race);
    updateSubraceOptions();
    restore('new-char-subrace', chosen.subrace);
    restore('new-char-background', chosen.background);
    restore('new-char-alignment', chosen.alignment);
    updateBackgroundInfo(); updateAlignmentInfo();
    if (selectedClass) renderClassSkillOptions();
    renderStartingSpellOptions();
    renderEditionHint(); updateStatsHint();
    if (currentWizardStep === 5) renderEquipmentStep();
    if (currentWizardStep === 6) renderSpellcastingNote();
    if (currentWizardStep === 7) renderCharacterSummary();
}
document.addEventListener('catalogs-changed', redrawCharacterCreator);
onLocaleChange(redrawCharacterCreator);
