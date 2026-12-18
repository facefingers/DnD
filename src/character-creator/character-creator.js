import { abilityShort, skillLabel, skills } from '../sheet/sheet.js';
import { calculateModifier } from '../domain/calculations.js';
import { characters, closeCharacterList, generateCharacterId, saveCharacters, switchCharacter } from '../characters/characters.js';
import { rollMultipleDice, showRollResult } from '../rolls/rolls.js';
import { RULES_2024, SPELLS_CATALOG, alignments, backgrounds, catalogLocales, classData, races } from '../data/catalog/active-catalogs.js';
import { storage } from '../storage/storage.js';
import { t, onLocaleChange } from '../i18n/i18n.js';
import { clearPanel, showBackgroundDetails, showClassDetails, showSpeciesDetails, spellCard } from '../cards/detail-panels.js';

// Конструктор персонажа
// === МАСТЕР СОЗДАНИЯ ПЕРСОНАЖА ===
let currentWizardStep = 1;
let selectedClass = null;
let wizardSelectedClassSkills = new Set();
let wizardEquipmentTouched = false;
let wizardManualCombatStats = false;
let wizardEdition = '2014';
let wizardRuleEquipmentSelections = [];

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
function getWizardRaces() { return wizardEdition === '2024' ? rules2024Species() : races; }
function getWizardSkillOptions(classKey) {
    if (wizardEdition !== '2024') return CLASS_SKILL_OPTIONS[classKey] || [];
    const data = RULES_2024.classes.find(c => c.index === classKey);
    const choice = data?.proficiency_choices?.find(c => c.type === 'proficiencies' && /skill|навык/i.test(c.desc || ''));
    return choice?.from?.options?.map(o => (o.item?.index || o.index || '').replace(/^skill-/, '')).filter(Boolean) || CLASS_SKILL_OPTIONS[classKey] || [];
}
function getWizardSkillCount(classKey) {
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
    if (atLimit) {
        results.textContent = t('creator.spells.limit', { max: maxCount });
        return;
    }
    choices.slice(0, 10).forEach(spell => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'spell-catalog-option';
        button.setAttribute('role', 'option');
        button.textContent = `${spell.name}  +`;
        button.addEventListener('click', () => addStartingSpell(spell.name, spell.level));
        const row = document.createElement('div');
        row.className = 'spell-option-row';
        const info = document.createElement('button');
        info.type = 'button';
        info.className = 'spell-option-info';
        info.textContent = 'ⓘ';
        info.title = t('cards.details');
        info.setAttribute('aria-label', `${t('cards.details')}: ${spell.name}`);
        info.setAttribute('aria-expanded', 'false');
        const detail = document.createElement('div');
        detail.className = 'spell-option-detail';
        detail.hidden = true;
        info.addEventListener('click', async () => {
            const open = detail.hidden;
            detail.hidden = !open;
            info.setAttribute('aria-expanded', String(open));
            if (open && !detail.innerHTML) detail.innerHTML = await spellCard(wizardEdition, spell.index) || `<p class="detail-card-note">${t('cards.unavailable')}</p>`;
        });
        row.append(button, info, detail);
        results.appendChild(row);
    });
    if (!choices.length) results.textContent = query ? t('creator.spells.notFound') : t('creator.spells.noneForClass');
    else if (choices.length > 10) {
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
function describeEquipmentOption(option) {
    if (!option) return '';
    if (option.option_type === 'multiple') return (option.items || []).map(describeEquipmentOption).filter(Boolean).join(', ');
    if (option.option_type === 'counted_reference') return `${option.count || 1} ${option.of?.name || t('creator.equipment.item')}`;
    if (option.option_type === 'reference') return option.item?.name || t('creator.equipment.item');
    if (option.option_type === 'money') return `${option.count} ${(option.unit || t('creator.equipment.goldUnit')).toUpperCase()}`;
    if (option.option_type === 'choice') return t('creator.equipment.choice', { desc: option.choice?.desc || t('creator.equipment.choiceFallback') });
    if (option.of?.name) return `${option.count || 1} ${option.of.name}`;
    return option.item?.name || '';
}
function flattenEquipmentOption(option) {
    if (!option) return [];
    if (option.option_type === 'multiple') return (option.items || []).flatMap(flattenEquipmentOption);
    if (option.option_type === 'counted_reference') return [`${option.count || 1} ${option.of?.name || 'Предмет'}`];
    if (option.option_type === 'reference') return [option.item?.name || 'Предмет'];
    if (option.option_type === 'money') return [`${option.count} ${option.unit || 'ЗМ'}`];
    if (option.option_type === 'choice') return flattenEquipmentOption(option.choice?.from?.options?.[0]);
    if (option.of?.name) return [`${option.count || 1} ${option.of.name}`];
    if (option.item?.name) return [option.item.name];
    return [];
}
function getWizardEquipmentGroups() {
    if (wizardEdition !== '2024') return [];
    const cls = RULES_2024.classes.find(c => c.index === selectedClass);
    const bg = RULES_2024.backgrounds.find(x => x.index === document.getElementById('new-char-background').value);
    return [
        ...(cls?.starting_equipment_options || []).map((group, index) => ({ label: t('creator.equipment.classChoice', { className: classData[selectedClass]?.name || '', n: index + 1 }), group })),
        ...(bg?.equipment_options || []).map((group, index) => ({ label: t('creator.equipment.backgroundChoice', { n: index + 1 }), group }))
    ];
}
function updateRuleEquipmentText() {
    const groups = getWizardEquipmentGroups();
    const lines = groups.flatMap((entry, index) => flattenEquipmentOption(entry.group.from?.options?.[wizardRuleEquipmentSelections[index] || 0]));
    const textarea = document.getElementById('starting-equipment-text');
    if (textarea) textarea.value = lines.join('\n');
    wizardEquipmentTouched = false;
}
function renderRuleEquipmentChoices() {
    const container = document.getElementById('equipment-rule-choices');
    if (!container) return;
    const groups = getWizardEquipmentGroups();
    container.innerHTML = '';
    wizardRuleEquipmentSelections = groups.map(() => 0);
    groups.forEach((entry, groupIndex) => {
        const options = entry.group.from?.options || [];
        const field = document.createElement('label');
        field.className = 'equipment-rule-choice';
        field.innerHTML = `<span>${entry.label}</span><select class="form-input" aria-label="${entry.label}">${options.map((option, index) => `<option value="${index}">${String.fromCharCode(65 + index)}. ${describeEquipmentOption(option)}</option>`).join('')}</select>`;
        field.querySelector('select').addEventListener('change', event => {
            wizardRuleEquipmentSelections[groupIndex] = Number(event.target.value);
            updateRuleEquipmentText();
            wizardEquipmentTouched = true;
            updateWizardCombatStats();
        });
        container.appendChild(field);
    });
    container.style.display = groups.length ? 'grid' : 'none';
    updateRuleEquipmentText();
}
const STARTING_WEAPON_DAMAGE = [
    [/greatsword|двуручн\w* меч|двуруч\w* меч/, '2к6 рубящий'], [/greataxe|секир\w*|двуручн\w* топор/, '1к12 рубящий'],
    [/heavy crossbow|тяж[её]л\w* арбалет/, '1к10 колющий'], [/longbow|длинн\w* лук/, '1к8 колющий'], [/shortbow|коротк\w* лук/, '1к6 колющий'],
    [/hand crossbow|ручн\w* арбалет/, '1к6 колющий'], [/light crossbow|л[её]гк\w* арбалет|арбалет/, '1к8 колющий'],
    [/longsword|длинн\w* меч/, '1к8 рубящий'], [/shortsword|коротк\w* меч/, '1к6 колющий'], [/rapier|рапир\w*/, '1к8 колющий'],
    [/scimitar|скимитар/, '1к6 рубящий'], [/battleaxe|боев\w* топор/, '1к8 рубящий'], [/handaxe|ручн\w* топор/, '1к6 рубящий'],
    [/warhammer|боев\w* молот|молот/, '1к8 дробящий'], [/maul|молот\w* двуруч|кувалд/, '2к6 дробящий'], [/mace|булав\w*/, '1к6 дробящий'],
    [/quarterstaff|боев\w* посох|посох/, '1к6 дробящий'], [/spear|коп[ьё]?[её]|метательн\w* коп/, '1к6 колющий'], [/javelin/, '1к6 колющий'],
    [/dagger|кинжал/, '1к4 колющий'], [/greatclub|тяж[её]л\w* дубин/, '1к8 дробящий'], [/club|дубинк/, '1к4 дробящий'],
    [/light hammer|л[её]гк\w* молот/, '1к4 дробящий'], [/sickle|серп/, '1к4 рубящий'], [/dart|дротик/, '1к4 колющий'],
    [/sling|пращ/, '1к4 дробящий'], [/flail|цеп\w*|кистен/, '1к8 дробящий'], [/glaive|глеф/, '1к10 рубящий'],
    [/halberd|алебард/, '1к10 рубящий'], [/pike|пик\w*/, '1к10 колющий'], [/trident|трезуб/, '1к6 колющий'],
    [/morningstar|моргенштерн/, '1к8 колющий'], [/war pick|боев\w* кирк/, '1к8 колющий'], [/whip|кнут/, '1к4 рубящий'],
    [/unarmed|безоружн/, '1 + модификатор Силы дробящий']
];
function getStartingWeaponDamage(itemName) {
    const rule = STARTING_WEAPON_DAMAGE.find(([pattern]) => pattern.test(itemName.toLocaleLowerCase('ru')));
    return rule ? `Урон: ${rule[1]}` : '';
}
function renderEditionHint() {
    const hint = document.getElementById('edition-rules-hint');
    if (hint) hint.textContent = wizardEdition === '2024' ? t('creator.edition.hint2024') : t('creator.edition.hint2014');
}
function renderEquipmentPreview() {
    const preview = document.getElementById('background-equipment-preview');
    if (!preview) return;
    if (wizardEdition === '2024') { preview.textContent = t('creator.equipment.previewRules'); return; }
    const bg = getWizardBackgrounds()[document.getElementById('new-char-background').value];
    preview.textContent = bg ? t('creator.equipment.previewWithBackground', { name: bg.name }) : t('creator.equipment.preview');
}
function renderSpellcastingNote() {
    const caster = ['bard','cleric','druid','paladin','ranger','sorcerer','warlock','wizard'].includes(selectedClass);
    const className = classData[selectedClass]?.name || selectedClass;
    const note = document.getElementById('spellcasting-step-note');
    if (!note) return;
    note.textContent = !caster ? t('creator.spells.noteNoCaster')
        : wizardEdition === '2014' && ['paladin','ranger'].includes(selectedClass) ? t('creator.spells.noteLevelTwo', { className })
        : t('creator.spells.noteCatalog', { edition: wizardEdition, className });
}
function changeWizardEdition() {
    wizardEdition = document.getElementById('new-char-edition').value;
    renderEditionHint();
    document.getElementById('new-char-race').value = '';
    document.getElementById('new-char-background').value = '';
    wizardSelectedClassSkills = new Set();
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
const CLASS_STARTING_GEAR = {
    barbarian: ['Секира', '2 ручных топора', 'Набор исследователя подземелий', '4 дротика'],
    bard: ['Рапира', 'Набор дипломата', 'Музыкальный инструмент', 'Кожаная броня', 'Кинжал'],
    cleric: ['Булава', 'Чешуйчатый доспех', 'Лёгкий арбалет и 20 болтов', 'Набор священника', 'Щит', 'Священный символ'],
    druid: ['Деревянный щит', 'Скимитар', 'Набор исследователя подземелий', 'Кожаная броня', 'Друидический фокус'],
    fighter: ['Кольчуга', 'Воинское оружие', 'Щит', 'Лёгкий арбалет и 20 болтов', 'Набор исследователя подземелий'],
    monk: ['Короткий меч', 'Набор исследователя подземелий', '10 дротиков'],
    paladin: ['Воинское оружие', 'Щит', '5 копий', 'Набор священника', 'Кольчуга', 'Священный символ'],
    ranger: ['Чешуйчатый доспех', '2 коротких меча', 'Набор исследователя подземелий', 'Длинный лук и 20 стрел'],
    rogue: ['Рапира', 'Короткий лук и 20 стрел', 'Набор взломщика', 'Кожаная броня', '2 кинжала', 'Воровские инструменты'],
    sorcerer: ['Лёгкий арбалет и 20 болтов', 'Мешочек с компонентами', 'Набор исследователя подземелий', '2 кинжала'],
    warlock: ['Лёгкий арбалет и 20 болтов', 'Мешочек с компонентами', 'Набор учёного', 'Кожаная броня', 'Простое оружие', '2 кинжала'],
    wizard: ['Боевой посох', 'Мешочек с компонентами', 'Набор учёного', 'Книга заклинаний']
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
    if (hint) hint.textContent = backgroundSkills.length
        ? t('creator.skills.hintWithBackground', { count, skills: backgroundSkills.map(skillLabel).join(', ') })
        : t('creator.skills.hint', { count });
    container.innerHTML = skills.filter(s => eligible.includes(SKILL_LABELS_EN[s.name]) && !backgroundSet.has(s.name)).map(skill => `
        <label class="class-skill-option"><input type="checkbox" value="${skill.name}" ${wizardSelectedClassSkills.has(skill.name) ? 'checked' : ''} onchange="toggleClassSkill(this)"><span>${skillLabel(skill.name)}</span><small>${abilityShort[skill.ability]}</small></label>
    `).join('');
}

function toggleClassSkill(input) {
    if (input.checked) {
        const max = getWizardSkillCount(selectedClass);
        if (wizardSelectedClassSkills.size >= max) { input.checked = false; return; }
        wizardSelectedClassSkills.add(input.value);
    } else wizardSelectedClassSkills.delete(input.value);
}

function updateWizardCombatStats() {
    if (wizardManualCombatStats || !selectedClass || !classData[selectedClass]) return;
    const con = parseInt(document.getElementById('new-con').value) || 8;
    const dex = parseInt(document.getElementById('new-dex').value) || 8;
    const wizardRaces = getWizardRaces();
    let conBonus = (wizardRaces[document.getElementById('new-char-race').value]?.abilityBonus?.con || 0) + (wizardRaces[document.getElementById('new-char-race').value]?.subraces?.[document.getElementById('new-char-subrace').value]?.abilityBonus?.con || 0);
    let dexBonus = (wizardRaces[document.getElementById('new-char-race').value]?.abilityBonus?.dex || 0) + (wizardRaces[document.getElementById('new-char-race').value]?.subraces?.[document.getElementById('new-char-subrace').value]?.abilityBonus?.dex || 0);
    if (wizardEdition === '2024') {
        const bg = getWizardBackgrounds()[document.getElementById('new-char-background').value];
        const ability2 = document.getElementById('background-ability-2')?.value || bg?.abilityScores?.[0];
        const ability1 = document.getElementById('background-ability-1')?.value || bg?.abilityScores?.[1];
        if (ability2 === 'con') conBonus += 2; if (ability1 === 'con' && ability1 !== ability2) conBonus++;
        if (ability2 === 'dex') dexBonus += 2; if (ability1 === 'dex' && ability1 !== ability2) dexBonus++;
    }
    const die = parseInt(classData[selectedClass].hitDie?.replace(/\D/g, '')) || 8;
    document.getElementById('new-hp-max').value = Math.max(1, die + calculateModifier(con + conBonus));
    const dexMod = calculateModifier(dex + dexBonus);
    const emptyInventory = document.querySelector('input[name="starting-equipment"]:checked')?.value === 'empty';
    const gear = emptyInventory ? '' : (document.getElementById('starting-equipment-text')?.value.toLowerCase() || '');
    let ac = 10 + dexMod;
    if (/кольчуг/.test(gear)) ac = 16;
    else if (/чешуйчат/.test(gear)) ac = 14 + Math.max(0, Math.min(2, dexMod));
    else if (/панцир|кирас/.test(gear)) ac = 14;
    else if (/кольчужн.*рубах|клепан.*кожан/.test(gear)) ac = 12 + dexMod;
    else if (/кожан.*брон/.test(gear)) ac = 11 + dexMod;
    else if (/шкурн.*брон/.test(gear)) ac = 12 + Math.max(0, Math.min(2, dexMod));
    else if (/стеган.*брон/.test(gear)) ac = 11 + dexMod;
    if (/щит/.test(gear)) ac += 2;
    document.getElementById('new-ac').value = Math.max(10, ac);
}

function toggleStartingEquipment() {
    const empty = document.querySelector('input[name="starting-equipment"]:checked')?.value === 'empty';
    const input = document.getElementById('starting-equipment-text');
    input.disabled = empty;
    document.querySelectorAll('#equipment-rule-choices select').forEach(select => { select.disabled = empty; });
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
    document.getElementById('starting-equipment-text').value = '';
    document.getElementById('starting-spells').value = '';
    document.querySelector('input[name="starting-equipment"][value="selected"]').checked = true;
    wizardSelectedClassSkills = new Set();
    loadRaces(); loadBackgrounds();
    wizardEquipmentTouched = false;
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

        card.innerHTML = `
            <div class="class-card-header">
                <div class="class-name">${className}</div>
                <div class="class-name-en">${classInfo.nameEn}</div>
            </div>
            <div class="class-hit-die">${classInfo.hitDie}</div>
            <div class="class-description">${classInfo.description}</div>
            <div class="class-stat">
                <span class="class-stat-icon">⭐</span>
                <span class="class-stat-label">${t('creator.classes.primaryStat')}</span>
            </div>
            <div class="class-stat-value">${classInfo.primaryStat}</div>
            <div class="class-complexity ${complexityClass}">
                <span class="complexity-dot"></span>
                <span>${t('creator.classes.complexity', { complexity: classInfo.complexity })}</span>
            </div>
        `;

        grid.appendChild(card);
    });
}

function selectClass(classKey) {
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
    renderClassSkillOptions();
    wizardManualCombatStats = false;
    updateWizardCombatStats();
    showClassDetails('class-detail', wizardEdition, classKey);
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
        clearPanel('race-detail');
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
    showSpeciesDetails('race-detail', wizardEdition, raceKey);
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
    wizardEquipmentTouched = false;
    renderClassSkillOptions();

    const wizardBackgrounds = getWizardBackgrounds();
    if (!bgKey || !wizardBackgrounds[bgKey]) {
        bgInfo.innerHTML = '';
        clearPanel('background-detail');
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
        <p>${t('creator.background.feature', { name: bg.feature.name, description: bg.feature.description })}</p>
        <p>${t('creator.background.equipment')}</p>
        <ul>
            ${bg.equipment.map(item => `<li>${item}</li>`).join('')}
        </ul>
    `;

    bgInfo.innerHTML = info;
    showBackgroundDetails('background-detail', wizardEdition, bgKey);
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
    if (step === 3) renderClassSkillOptions();
    if (step === 4) updateWizardCombatStats();
    if (step === 5 && !wizardEquipmentTouched) {
        const bg = getWizardBackgrounds()[document.getElementById('new-char-background').value];
        if (wizardEdition === '2024') {
            renderRuleEquipmentChoices();
            renderEquipmentPreview();
        } else {
            document.getElementById('equipment-rule-choices').style.display = 'none';
            const classGear = CLASS_STARTING_GEAR[selectedClass] || [];
            document.getElementById('starting-equipment-text').value = [...classGear, ...(bg?.equipment || [])].join('\n');
            renderEquipmentPreview();
        }
    }
    if (step === 6) {
        renderSpellcastingNote();
        renderStartingSpellOptions();
    }
    if (step === 7) {
        updateWizardCombatStats();
        renderCharacterSummary();
    }
}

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
    const pointCosts = {
        8: 0,
        9: 1,
        10: 2,
        11: 3,
        12: 4,
        13: 5,
        14: 7,
        15: 9
    };

    const str = parseInt(document.getElementById('new-str').value) || 8;
    const dex = parseInt(document.getElementById('new-dex').value) || 8;
    const con = parseInt(document.getElementById('new-con').value) || 8;
    const int = parseInt(document.getElementById('new-int').value) || 8;
    const wis = parseInt(document.getElementById('new-wis').value) || 8;
    const cha = parseInt(document.getElementById('new-cha').value) || 8;

    const totalCost = (pointCosts[str] || 0) +
                     (pointCosts[dex] || 0) +
                     (pointCosts[con] || 0) +
                     (pointCosts[int] || 0) +
                     (pointCosts[wis] || 0) +
                     (pointCosts[cha] || 0);

    const remaining = 27 - totalCost;

    const remainingEl = document.getElementById('points-remaining');
    if (remainingEl) {
        remainingEl.textContent = remaining;
        remainingEl.style.color = remaining === 0 ? '#22c55e' : (remaining < 0 ? '#ef4444' : 'white');
    }

    return remaining;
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

let statsMode = 'pointbuy'; // 'pointbuy' | 'optimized' | 'random'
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
    } else {
        hint.textContent = t('creator.stats.hintPointBuy');
    }
}

function setStatsMode(mode) {
    statsMode = mode;

    const radio = document.querySelector(`input[name="stats-mode"][value="${mode}"]`);
    if (radio) radio.checked = true;

    const isRandom = mode === 'random';
    STAT_KEYS.forEach(k => {
        const el = document.getElementById(`new-${k}`);
        el.min = isRandom ? 3 : 8;
        el.max = isRandom ? 18 : 15;
    });

    document.getElementById('point-buy-info').style.display = isRandom ? 'none' : '';
    document.getElementById('random-stats-panel').style.display = isRandom ? 'block' : 'none';

    if (mode === 'pointbuy') {
        const base = {};
        STAT_KEYS.forEach(k => base[k] = 8);
        setStatInputs(base);
    } else if (mode === 'optimized') {
        applyOptimizedStats();
    } else {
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

    if (raceKey && getWizardRaces()[raceKey]) {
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
    if (wizardEdition === '2024') {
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
        .map(([key, final, base]) => `${abilityShortName(key)} ${final} (${base})`).join(', ');
    const skillsText = [...new Set([...(getWizardBackgrounds()[backgroundKey]?.skillProficiencies || []), ...wizardSelectedClassSkills])].map(skillLabel).join(', ') || '—';
    const equipmentText = document.querySelector('input[name="starting-equipment"]:checked')?.value === 'empty' ? t('creator.summary.emptyInventory') : document.getElementById('starting-equipment-text').value.split(/\r?\n/).map(x => x.trim()).filter(Boolean).join(', ') || '—';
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

function createNewCharacter() {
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

    if (wizardEdition === '2024') {
        const bg = getWizardBackgrounds()[backgroundKey];
        const ability2 = document.getElementById('background-ability-2')?.value || bg.abilityScores[0];
        const ability1 = document.getElementById('background-ability-1')?.value || bg.abilityScores[1];
        if (ability1 === ability2) { alert(t('creator.alert.bonusDistinct')); return; }
        const scores = { str: baseStr, dex: baseDex, con: baseCon, int: baseInt, wis: baseWis, cha: baseCha };
        scores[ability2] += 2; scores[ability1] += 1;
        ({ str: baseStr, dex: baseDex, con: baseCon, int: baseInt, wis: baseWis, cha: baseCha } = scores);
    }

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
        level: parseInt(document.getElementById('new-char-level').value),
        skillProficiencies: [...new Set([...(getWizardBackgrounds()[backgroundKey]?.skillProficiencies || []).map(toSheetSkill), ...wizardSelectedClassSkills])],
        startingSpells: document.getElementById('starting-spells').value.split(/\r?\n/).map(x => x.trim()).filter(Boolean),
        str: baseStr,
        dex: baseDex,
        con: baseCon,
        int: baseInt,
        wis: baseWis,
        cha: baseCha,
        ac: parseInt(document.getElementById('new-ac').value),
        hpMax: parseInt(document.getElementById('new-hp-max').value),
        money: { gold: 0, silver: 0, copper: 0 }
    };

    // Инициализируем инвентарь с снаряжением от происхождения
    const background = getWizardBackgrounds()[backgroundKey];
    const inventory = {
        weapon: [],
        armor: [],
        tool: [],
        consumable: [],
        ingredient: [],
        misc: []
    };

    // Добавляем снаряжение от происхождения
    // Кошель с деньгами превращаем в золото, а не в предмет
    const startMoney = { gold: 0, silver: 0, copper: 0 };
    const equipmentMode = document.querySelector('input[name="starting-equipment"]:checked')?.value;
    const equipmentItems = equipmentMode === 'empty' ? [] : document.getElementById('starting-equipment-text').value.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
    equipmentItems.forEach(item => {
        // Суммы в стартовом списке переносим в кошелёк персонажа.
        const coinPattern = /(\d+)\s*(зм|см|мм|gp|sp|cp|gold(?:\s+pieces?)?|silver(?:\s+pieces?)?|copper(?:\s+pieces?)?)/gi;
        let coinMatch;
        while ((coinMatch = coinPattern.exec(item)) !== null) {
            const unit = coinMatch[2].toLocaleLowerCase('ru');
            const key = /^(?:зм|gp|gold)/.test(unit) ? 'gold' : /^(?:см|sp|silver)/.test(unit) ? 'silver' : 'copper';
            startMoney[key] += parseInt(coinMatch[1], 10);
        }
        const itemWithoutCoins = item.replace(coinPattern, '').replace(/[()\[\],;:]/g, ' ').replace(/\s+/g, ' ').trim();
        if (!itemWithoutCoins || /^кошел[её]к?\s+с?$/i.test(itemWithoutCoins)) return;
        const quantityMatch = itemWithoutCoins.match(/^(\d+)\s+/);
        const count = quantityMatch ? parseInt(quantityMatch[1], 10) : 1;
        const name = quantityMatch ? itemWithoutCoins.slice(quantityMatch[0].length) : itemWithoutCoins;
        const detail = background.equipment.includes(item) ? t('creator.inventory.fromBackground') : t('creator.inventory.startingGear');
        if (/^(?:простое|воинское) оружие(?:\s+.*)?$/i.test(name)) {
            inventory.misc.push({ name, detail: t('creator.inventory.chooseWeapon'), count: 1, equipped: false });
            return;
        }
        const damage = getStartingWeaponDamage(name);
        if (damage || /меч|секир|топор|лук|арбалет|булав|копь|посох|кинжал|дротик|рапир|скимитар|оружие|sword|axe|bow|crossbow|mace|spear|staff|dagger|dart|rapier|scimitar|javelin|weapon/i.test(name)) {
            inventory.weapon.push({ name, detail: damage || t('creator.inventory.weaponDetail', { detail }), description: damage || '', count, equipped: true });
        } else if (/брон|доспех|кольчуг|щит/i.test(name)) {
            inventory.armor.push({ name, detail, count, equipped: true });
        } else if (/инструмент|набор|фокус|символ/i.test(name)) {
            inventory.tool.push({ name, detail, count, equipped: false });
        } else {
            inventory.misc.push({ name, detail, count, equipped: false });
        }
    });

    storage.setItem(`${newChar.id}-inventory`, JSON.stringify(inventory));
    const spellEntries = newChar.startingSpells.map((line, index) => {
        const levelMatch = line.match(/^(?:([0-9])\s*[:—-]\s*)/);
        return { id: Date.now() + index, name: levelMatch ? line.slice(levelMatch[0].length).trim() : line, level: levelMatch ? parseInt(levelMatch[1], 10) : 1, time: '', range: '', duration: '', components: [], material: '', roll: '', description: '' };
    }).filter(spell => spell.name);
    storage.setItem(`${newChar.id}-spells`, JSON.stringify(spellEntries));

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

    // Сохраняем заметки о персонаже
    const notes = [];

    // Информация о расе и родословной
    const raceText = subrace
        ? t('creator.note.raceWithSubrace', { race: race.name, subrace: subrace.name, speed: race.speed, languages: race.languages.join(', ') })
        : t('creator.note.race', { race: race.name, speed: race.speed, languages: race.languages.join(', ') });
    notes.push({
        text: raceText,
        timestamp: Date.now()
    });

    // Бонусы к характеристикам
    let bonusText = t('creator.note.racialBonuses', { bonus: formatAbilityBonus(race.abilityBonus) });
    if (subrace && subrace.abilityBonus) {
        bonusText += ' + ' + formatAbilityBonus(subrace.abilityBonus);
    }
    notes.push({
        text: bonusText,
        timestamp: Date.now() + 1
    });

    // Мировоззрение
    if (alignmentKey && alignments[alignmentKey]) {
        const align = alignments[alignmentKey];
        notes.push({
            text: t('creator.note.alignment', { name: align.name, short: align.short, description: align.description }),
            timestamp: Date.now() + 2
        });
    }

    // Навыки от происхождения
    const bgSkills = background.skillProficiencies.map(skillLabel).join(', ');
    notes.push({
        text: t('creator.note.backgroundSkills', { name: background.name, skills: bgSkills }),
        timestamp: Date.now() + 3
    });

    const classInfo = classData[newChar.class];
    if (classInfo) {
        notes.push({
            text: t('creator.note.class', { name: classInfo.name, saves: classInfo.savingThrows.join(', '), armor: classInfo.armorProficiency.join(', '), weapons: classInfo.weaponProficiency.join(', ') }),
            timestamp: Date.now() + 8
        });
    }
    if (wizardSelectedClassSkills.size) {
        notes.push({ text: t('creator.note.classSkills', { skills: [...wizardSelectedClassSkills].map(skillLabel).join(', ') }), timestamp: Date.now() + 9 });
    }
    if (newChar.startingSpells.length) {
        notes.push({ text: t('creator.note.startingSpells', { spells: parseStartingSpellEntries().map(spell => `${spell.level === 0 ? t('creator.spells.cantripPrefix') : ''}${spell.name}`).join(', ') }), timestamp: Date.now() + 10 });
    }

    // Инструменты от происхождения
    if (background.toolProficiencies.length > 0) {
        notes.push({
            text: t('creator.note.tools', { tools: background.toolProficiencies.join(', ') }),
            timestamp: Date.now() + 4
        });
    }

    // Языки от происхождения
    if (background.languages > 0) {
        notes.push({
            text: t('creator.note.languages', { count: background.languages }),
            timestamp: Date.now() + 5
        });
    }

    // Особенность происхождения
    notes.push({
        text: t('creator.note.feature', { name: background.feature.name, description: background.feature.description }),
        timestamp: Date.now() + 6
    });

    storage.setItem(`${newChar.id}-notes`, JSON.stringify(notes));

    characters.push(newChar);
    saveCharacters();
    switchCharacter(newChar.id);
    closeCharacterCreator();

    // Показываем уведомление
    const alignText = alignmentKey && alignments[alignmentKey] ? alignments[alignmentKey].short : '';
    showRollResult(t('creator.created.title'), t('creator.created.body', { name }),
        `${race.name}${subrace ? ' (' + subrace.name + ')' : ''} ${alignText ? '• ' + alignText : ''} • ${background.name}`);
}

// Inline handlers in index.html cannot assign module-scoped variables, so they call these.
function setWizardEquipmentTouched(value) { wizardEquipmentTouched = value; }
function setWizardManualCombatStats(value) { wizardManualCombatStats = value; }

export { RULES_2024_RU, applyRolledStats, calculatePointBuy, changeWizardEdition, closeCharacterCreator, createNewCharacter, openCharacterCreator, renderStartingSpellOptions, rollStats, rules2024Species, setStatsMode, setWizardEquipmentTouched, setWizardManualCombatStats, toggleClassSkill, toggleStartingEquipment, updateBackgroundInfo, updateSubraceOptions, updateWizardCombatStats, wizardNextStep, wizardPrevStep };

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
    if (currentWizardStep === 5) renderEquipmentPreview();
    if (currentWizardStep === 6) renderSpellcastingNote();
    if (currentWizardStep === 7) renderCharacterSummary();
}
document.addEventListener('catalogs-changed', redrawCharacterCreator);
onLocaleChange(redrawCharacterCreator);
