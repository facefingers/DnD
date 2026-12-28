import { weaponNames, weaponTraining } from '../proficiencies/training.js';
import { renderWeight } from '../inventory/inventory.js';
import { applyPinnedVisibility } from '../characters/pinned-content.js';
import { activeCharacterId, character, characters, saveCharacters } from '../characters/characters.js';
import { getCharacterInventory } from '../inventory/inventory.js';
import { SPELLS_CATALOG, classData, classRules } from '../data/catalog/active-catalogs.js';
import { rules2024Species } from '../character-creator/character-creator.js';
import { races } from '../data/catalog/active-catalogs.js';
import { updateSpellCalculations } from '../spells/spells.js';
import { applyHpChange, storedNumber } from './hit-points.js';
import { findWeapon, weaponNameKey, weaponProficiency } from './weapon-names.js';
import { rollTheD20, showRollResult, updateSneakAttack } from '../rolls/rolls.js';
import { skillBonusParts } from '../domain/skill-check.js';
import { isCrit, isFumble } from '../rolls/d20.js';
import { renderWeaponAttacks } from '../spells/custom-content.js';
import { getLocale, onLocaleChange, t } from '../i18n/i18n.js';
import { calculateModifier, getProficiencyBonus, getSneakAttackDice } from '../domain/calculations.js';
import { storage } from '../storage/storage.js';
import { getSeed } from '../seed/seeds.js';
import { openLevelUpDialog } from '../level-up/level-up.js';
import { openChoicesDialog } from '../level-up/choices-dialog.js';
import { applyFeatAbility, featBonuses, featHitPoints, spellRules as getSpellRules } from '../level-up/choices.js';
import { MAX_LEVEL, extraHpPerLevel, hasTough, isDraconic, levelUpHp, parseHitDie, retroactiveConHp } from '../level-up/hp.js';
import { mergeChoices } from '../level-up/raise.js';
import { sheetArmorClass } from '../rules-engine/armor-class.js';
import { loadRuleSetWithCustom as loadRuleSet } from '../custom-rules/custom-rules.js';
import { levelUpPreview } from '../level-up/progression.js';
import { isCustomId } from '../custom-rules/custom-rules.js';
import { counterHtml, updateCounter } from '../learned-abilities/uses.js';
import { hitDiceBack } from '../rest/hit-dice.js';
import { classLevels, hitDicePool, isMulticlassed, multiclassCheck, multiclassPreview, storedSlots } from '../level-up/multiclass.js';
import { previewHtml } from '../level-up/preview-view.js';
import { loadClassFeatures, loadClassProgression, loadEquipment, loadFeatureText, loadSpellDetails } from '../data/catalog/reference.js';
import { subclassFeatures, withSubclassFeatures } from '../data/catalog/2014/subclass-features/index.js';
import { hasPinnedContent } from '../characters/pinned-content.js';
import { classActionIds } from '../combat/class-actions.js';
import { renderPlayTips } from '../playtips/playtips.js';

// Навыки (отсортированы по алфавиту)
const skills = [
    { name: 'Акробатика', ability: 'dex' },
    { name: 'Атлетика', ability: 'str' },
    { name: 'Внимательность', ability: 'wis' },
    { name: 'Выживание', ability: 'wis' },
    { name: 'Выступление', ability: 'cha' },
    { name: 'Запугивание', ability: 'cha' },
    { name: 'История', ability: 'int' },
    { name: 'Ловкость рук', ability: 'dex' },
    { name: 'Магия', ability: 'int' },
    { name: 'Медицина', ability: 'wis' },
    { name: 'Обман', ability: 'cha' },
    { name: 'Природа', ability: 'int' },
    { name: 'Проницательность', ability: 'wis' },
    { name: 'Расследование', ability: 'int' },
    { name: 'Религия', ability: 'int' },
    { name: 'Скрытность', ability: 'dex' },
    { name: 'Убеждение', ability: 'cha' },
    { name: 'Уход за животными', ability: 'wis' }
];


// Stable ids for the skill names; the Russian names stay the stored and compared values.
const SKILL_IDS = {
    'Акробатика': 'acrobatics', 'Атлетика': 'athletics', 'Внимательность': 'perception', 'Выживание': 'survival',
    'Выступление': 'performance', 'Запугивание': 'intimidation', 'История': 'history', 'Ловкость рук': 'sleightOfHand',
    'Магия': 'arcana', 'Медицина': 'medicine', 'Обман': 'deception', 'Природа': 'nature',
    'Проницательность': 'insight', 'Расследование': 'investigation', 'Религия': 'religion', 'Скрытность': 'stealth',
    'Убеждение': 'persuasion', 'Уход за животными': 'animalHandling'
};


// Localized label of a skill; falls back to the stored name.
function skillLabel(name) {
    const id = SKILL_IDS[name];
    return id ? t(`sheet.skill.${id}`) : name;
}


// Получить модификатор
function getMod(ability) {
    return calculateModifier(character[ability]);
}


// A Character's own list; the built-in Character saved before it had one takes the seed's. Nobody else borrows it.
const ownSkills = key => character[key] ?? getSeed(character.id)?.character[key] ?? [];

function getSkillBonusState(skill) {
    const hasProficiency = ownSkills('skillProficiencies').includes(skill.name);
    const hasExpertise = ownSkills('expertiseSkills').includes(skill.name);
    const sources = (Array.isArray(character.skillBonusSources) ? character.skillBonusSources : [])
        .filter(source => source && source.skill === skill.name && (Number(source.multiplier) > 0 || Number(source.bonus)));
    const activeSources = sources.filter(source => source.active !== false);
    const baseMultiplier = hasExpertise ? 2 : (hasProficiency ? 1 : 0);
    const multiplier = Math.max(baseMultiplier, ...activeSources.map(source => Number(source.multiplier) || 0));

    return { hasProficiency, hasExpertise, sources, activeSources, multiplier };
}


// What a source gives, as shown beside its name: "×2", "+1" or both.
function skillSourceEffect(source) {
    const multiplier = Number(source.multiplier) || 0;
    const bonus = Number(source.bonus) || 0;
    return [multiplier ? `×${formatSkillMultiplier(multiplier)}` : '', bonus ? `${bonus > 0 ? '+' : '−'}${Math.abs(bonus)}` : '']
        .filter(Boolean).join(' ');
}


function getSkillParts(skill) {
    const state = getSkillBonusState(skill);
    return skillBonusParts({
        mod: getMod(skill.ability),
        proficiencyBonus: getProficiencyBonus(character.level),
        hasProficiency: state.hasProficiency,
        hasExpertise: state.hasExpertise,
        sources: state.activeSources
    });
}


function getSkillTotalBonus(skill) {
    return getSkillParts(skill).total;
}


// === Online mode: a click on a skill rolls it ===
const rollsOn = () => document.body.classList.contains('online-mode');
const plusPart = (value, label) => `${value < 0 ? '−' : '+'} ${Math.abs(value)} (${label})`;

function rollSkill(name) {
    const skill = skills.find(item => item.name === name);
    if (!skill || !character) return;
    const parts = getSkillParts(skill);
    const { roll, text } = rollTheD20();
    const detail = [text, plusPart(parts.mod, abilityShort[skill.ability])];
    if (parts.multiplier) {
        const label = parts.source === 'expertise' ? t('sheet.skills.stateExpertise')
            : parts.source === 'proficiency' ? t('sheet.skills.stateProficiency')
                : parts.source.name || t('sheet.skills.sourceOther');
        detail.push(plusPart(parts.proficiency, `${label} ×${formatSkillMultiplier(parts.multiplier)}`));
    }
    parts.bonuses.forEach(source => detail.push(plusPart(Number(source.bonus), source.name || t('sheet.skills.sourceOther'))));
    const mark = isCrit(roll) ? t('sheet.rolls.crit') : isFumble(roll) ? t('sheet.rolls.fail') : '';
    showRollResult(t('sheet.rolls.skillCheck', { name: skillLabel(name) }), roll + parts.total, detail.join(' ') + mark);
}


// An ability check, or a saving throw (which adds the Proficiency Bonus when the class is proficient in it).
function rollAbility(ability, isSave) {
    if (!character) return;
    const parts = skillBonusParts({
        mod: getMod(ability),
        proficiencyBonus: getProficiencyBonus(character.level),
        hasProficiency: isSave && getSaveProficiencies().includes(ability)
    });
    const { roll, text } = rollTheD20();
    const detail = [text, plusPart(parts.mod, abilityShort[ability])];
    if (parts.multiplier) detail.push(plusPart(parts.proficiency, t('sheet.skills.stateProficiency')));
    const mark = isCrit(roll) ? t('sheet.rolls.crit') : isFumble(roll) ? t('sheet.rolls.fail') : '';
    showRollResult(rollTitle(isSave ? 'save' : 'check', ability), roll + parts.total, detail.join(' ') + mark);
}


function rollTitle(kind, key) {
    if (kind === 'skill') return t('sheet.rolls.skillCheck', { name: skillLabel(key) });
    return t(kind === 'save' ? 'sheet.rolls.save' : 'sheet.rolls.skillCheck', { name: t(`creator.abilityName.${key}`) });
}


const ROLLABLE = '[data-roll-skill], [data-roll-check], [data-roll-save]';
const rollTarget = element => element.dataset.rollSkill ? ['skill', element.dataset.rollSkill]
    : element.dataset.rollCheck ? ['check', element.dataset.rollCheck] : ['save', element.dataset.rollSave];


// Stats are buttons only while roll buttons are on; call after a render and after the mode changes.
function syncRollables() {
    const on = rollsOn();
    document.querySelectorAll(ROLLABLE).forEach(element => {
        if (on) {
            element.setAttribute('role', 'button');
            element.tabIndex = 0;
            element.title = t('sheet.skills.rollHint', { name: rollTitle(...rollTarget(element)) });
        } else {
            element.removeAttribute('role');
            element.removeAttribute('tabindex');
            element.removeAttribute('title');
        }
    });
}


function onRollActivate(event) {
    const element = event.target.closest?.(ROLLABLE);
    if (!element || !rollsOn()) return;
    if (event.type === 'keydown') {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
    }
    rollStat(...rollTarget(element));
}

if (typeof document !== 'undefined') {
    document.addEventListener('click', onRollActivate);
    document.addEventListener('keydown', onRollActivate);
}


const rollStat = (kind, key) => (kind === 'skill' ? rollSkill(key) : rollAbility(key, kind === 'save'));


// Everything that can be rolled, with the bonus a roll would add and both languages' names to search by.
function rollableStats() {
    if (!character) return [];
    const both = key => `${t(key, undefined, 'ru')} ${t(key, undefined, 'en')}`;
    const prof = getProficiencyBonus(character.level);
    const saveProficiencies = getSaveProficiencies();
    const skillStats = skills.map(skill => ({
        kind: 'skill', key: skill.name, label: skillLabel(skill.name), bonus: getSkillTotalBonus(skill),
        search: SKILL_IDS[skill.name] ? both(`sheet.skill.${SKILL_IDS[skill.name]}`) : skill.name
    }));
    const abilityStats = ['check', 'save'].flatMap(kind => Object.keys(abilityShort).map(key => ({
        kind, key, label: rollTitle(kind, key),
        bonus: getMod(key) + (kind === 'save' && saveProficiencies.includes(key) ? prof : 0),
        search: `${both(`creator.abilityName.${key}`)} ${kind === 'save' ? 'спасбросок saving throw save' : 'проверка check'}`
    })));
    return [...skillStats, ...abilityStats];
}


// The phone's ability grid opens the edit dialog only while it is not used for rolling.
function openStatsFromGrid() {
    if (!rollsOn()) openStatsModal();
}


function formatSkillMultiplier(multiplier) {
    return String(multiplier).replace('.', t('sheet.format.decimal'));
}


function escapeSkillBonusText(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));
}


function getSkillBonusSourceTypeLabel(type) {
    return ({ item: t('sheet.skills.sourceItem'), ability: t('sheet.skills.sourceAbility'), other: t('sheet.skills.sourceOther') })[type] || t('sheet.skills.sourceOther');
}


function saveSkillBonusSources() {
    const index = characters.findIndex(c => c.id === activeCharacterId);
    if (index !== -1) characters[index] = { ...character };
    saveCharacters();
}


function renderSkillBonusSources() {
    const list = document.getElementById('skill-bonus-source-list');
    if (!list) return;

    const sources = Array.isArray(character.skillBonusSources) ? character.skillBonusSources : [];
    list.innerHTML = sources.map(source => {
        const safeId = escapeSkillBonusText(source.id);
        const name = escapeSkillBonusText(source.name || t('sheet.skills.sourceUnnamed'));
        const skillName = escapeSkillBonusText(source.skill ? skillLabel(source.skill) : t('sheet.skills.noSkill'));
        const effect = skillSourceEffect(source);
        const isActive = source.active !== false;
        return `
            <div class="skill-source-item ${isActive ? '' : 'inactive'}">
                <label class="skill-source-toggle">
                    <input type="checkbox" data-skill-source-toggle="${safeId}" ${isActive ? 'checked' : ''}>
                    <span><strong>${escapeSkillBonusText(getSkillBonusSourceTypeLabel(source.type))}:</strong> ${name} — ${skillName} <span class="skill-source-multiplier">${effect}</span></span>
                </label>
                <span class="skill-source-actions">
                    <button class="skill-source-edit" type="button" data-skill-source-edit="${safeId}" aria-label="${escapeSkillBonusText(t('sheet.skills.editSource'))}" title="${escapeSkillBonusText(t('sheet.skills.editSource'))}">✎</button>
                    <button class="skill-source-remove" type="button" data-skill-source-remove="${safeId}" aria-label="${escapeSkillBonusText(t('sheet.skills.removeSourceAria', { name: source.name || t('sheet.skills.sourceUnnamed') }))}" title="${escapeSkillBonusText(t('sheet.skills.removeSource'))}">×</button>
                </span>
            </div>
        `;
    }).join('');

    list.querySelectorAll('[data-skill-source-toggle]').forEach(input => {
        input.addEventListener('change', () => toggleSkillBonusSource(input.dataset.skillSourceToggle, input.checked));
    });
    list.querySelectorAll('[data-skill-source-edit]').forEach(button => {
        button.addEventListener('click', () => editSkillBonusSource(button.dataset.skillSourceEdit));
    });
    list.querySelectorAll('[data-skill-source-remove]').forEach(button => {
        button.addEventListener('click', () => removeSkillBonusSource(button.dataset.skillSourceRemove));
    });
}


// The one form both adds a source and changes one; this is the source being changed.
let editingSkillSourceId = null;

function setEditedSkillSource(source) {
    editingSkillSourceId = source ? String(source.id) : null;
    const button = document.getElementById('skill-bonus-submit');
    if (!button) return;
    button.dataset.i18n = source ? 'sheet.skills.saveSource' : 'sheet.skills.add';
    button.textContent = t(button.dataset.i18n);
}


function resetSkillBonusForm() {
    setEditedSkillSource(null);
    document.getElementById('skill-bonus-name').value = '';
    document.getElementById('skill-bonus-type').value = 'item';
    document.getElementById('skill-bonus-multiplier').value = '0';
    document.getElementById('skill-bonus-flat').value = '';
    document.getElementById('skill-bonus-add').open = false;
}


function editSkillBonusSource(sourceId) {
    const source = (character.skillBonusSources || []).find(item => String(item.id) === String(sourceId));
    if (!source) return;
    document.getElementById('skill-bonus-skill').value = source.skill;
    document.getElementById('skill-bonus-type').value = source.type || 'other';
    document.getElementById('skill-bonus-name').value = source.name || '';
    document.getElementById('skill-bonus-multiplier').value = String(Number(source.multiplier) || 0);
    document.getElementById('skill-bonus-flat').value = Number(source.bonus) || '';
    setEditedSkillSource(source);
    const form = document.getElementById('skill-bonus-add');
    form.open = true;
    form.scrollIntoView?.({ block: 'nearest' });
}


// Fills the skill picker; keeps the chosen skill when it is redrawn after a Locale change.
function renderSkillBonusSkillOptions() {
    const skillSelect = document.getElementById('skill-bonus-skill');
    if (!skillSelect) return;
    const selected = skillSelect.value;
    skillSelect.innerHTML = skills.map(skill => `<option value="${escapeSkillBonusText(skill.name)}">${escapeSkillBonusText(skillLabel(skill.name))}</option>`).join('');
    if (selected) skillSelect.value = selected;
}


// One row a skill: none, proficient or expert. A change is kept at once.
function renderSkillProficiencyList() {
    const list = document.getElementById('skill-proficiency-list');
    if (!list) return;
    list.replaceChildren(...skills.map(skill => {
        const row = document.createElement('label');
        row.className = 'skill-proficiency-row';
        const name = document.createElement('span');
        name.textContent = skillLabel(skill.name);
        const select = document.createElement('select');
        select.className = 'form-input';
        select.dataset.skill = skill.name;
        select.append(
            new Option('—', ''),
            new Option(t('sheet.skills.levelProficient'), 'proficient'),
            new Option(t('sheet.skills.levelExpert'), 'expert'),
        );
        select.value = ownSkills('expertiseSkills').includes(skill.name) ? 'expert'
            : ownSkills('skillProficiencies').includes(skill.name) ? 'proficient' : '';
        select.addEventListener('change', () => setSkillLevel(skill.name, select.value));
        row.append(name, select);
        return row;
    }));
}


// Expertise stands on top of proficiency, so an expert skill is in both lists.
function setSkillLevel(name, level) {
    const withName = (key, on) => {
        const others = ownSkills(key).filter(item => item !== name);
        return on ? [...others, name] : others;
    };
    const proficient = withName('skillProficiencies', level !== '');
    const expert = withName('expertiseSkills', level === 'expert');
    character.skillProficiencies = proficient;
    character.expertiseSkills = expert;
    saveSkillBonusSources();
    updateAllCalculations();
}


function openSkillBonusModal() {
    const modal = document.getElementById('skill-bonus-modal');
    const skillSelect = document.getElementById('skill-bonus-skill');
    const sourceName = document.getElementById('skill-bonus-name');
    const suggestions = document.getElementById('skill-bonus-suggestions');
    if (!modal || !skillSelect || !sourceName || !suggestions) return;

    renderSkillBonusSkillOptions();
    resetSkillBonusForm();

    const inventory = getCharacterInventory();
    const abilities = JSON.parse(storage.getItem(`${activeCharacterId}-learned-abilities`)) || [];
    const names = [
        ...Object.values(inventory).flatMap(items => Array.isArray(items) ? items.map(item => item.name) : []),
        ...abilities.map(ability => ability.name)
    ].filter(Boolean);
    suggestions.innerHTML = [...new Set(names)].map(name => `<option value="${escapeSkillBonusText(name)}"></option>`).join('');

    renderSkillProficiencyList();
    renderSkillBonusSources();
    modal.classList.add('active');
}


function closeSkillBonusModal() {
    const modal = document.getElementById('skill-bonus-modal');
    if (modal) modal.classList.remove('active');
}


function addSkillBonusSource() {
    const skill = document.getElementById('skill-bonus-skill').value;
    const type = document.getElementById('skill-bonus-type').value;
    const name = document.getElementById('skill-bonus-name').value.trim();
    const multiplier = Number(document.getElementById('skill-bonus-multiplier').value);
    const bonus = Math.trunc(Number(document.getElementById('skill-bonus-flat').value)) || 0;
    if (!name) {
        alert(t('sheet.skills.nameRequired'));
        document.getElementById('skill-bonus-name').focus();
        return;
    }
    if (!skills.some(item => item.name === skill) || !Number.isFinite(multiplier) || multiplier < 0) return;
    if (!multiplier && !bonus) {
        alert(t('sheet.skills.effectRequired'));
        document.getElementById('skill-bonus-flat').focus();
        return;
    }

    if (!Array.isArray(character.skillBonusSources)) character.skillBonusSources = [];
    const edited = character.skillBonusSources.find(item => String(item.id) === editingSkillSourceId);
    if (edited) Object.assign(edited, { skill, type, name, multiplier, bonus });
    else character.skillBonusSources.push({
        id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
        skill,
        type,
        name,
        multiplier,
        bonus,
        active: true
    });
    saveSkillBonusSources();
    resetSkillBonusForm();
    updateAllCalculations();
}


function toggleSkillBonusSource(sourceId, active) {
    const source = (character.skillBonusSources || []).find(item => String(item.id) === String(sourceId));
    if (!source) return;
    source.active = active;
    saveSkillBonusSources();
    updateAllCalculations();
}


function removeSkillBonusSource(sourceId) {
    if (!Array.isArray(character.skillBonusSources)) return;
    character.skillBonusSources = character.skillBonusSources.filter(item => String(item.id) !== String(sourceId));
    saveSkillBonusSources();
    updateAllCalculations();
}


// Обновить все расчеты
function renderWeaponProficiencySummary() {
    const container = document.getElementById('weapon-proficiency-list');
    if (!container) return;

    const names = weaponNames(classRules[character.class], classData[character.class]);
    const proficiencies = weaponTraining(character, classRules[character.class]).map(names.shown);
    const byClass = document.querySelector('[data-i18n="combat.proficiency.byClass"]');
    if (byClass) byClass.hidden = Boolean(character.weaponTraining); // edited by hand
    container.replaceChildren();
    if (!proficiencies.length) {
        const empty = document.createElement('span');
        empty.className = 'weapon-proficiency-empty';
        empty.textContent = t('sheet.stats.weaponProfNone');
        container.appendChild(empty);
        return;
    }

    // Выводим в одну строку через точки
    const text = proficiencies.join(' · ');
    const span = document.createElement('span');
    span.className = 'weapon-proficiency-inline';
    span.textContent = text;
    container.appendChild(span);
}


// Cards for what the Character's classes let them do in combat (a hand-written Seed Character has its own). Today: the
// Rogue's Cunning Action from level 2, in both Rules Editions; no toggle, the sheet has no rounds to reset it.
function renderClassActions() {
    const container = document.getElementById('class-actions');
    if (!container) return;
    container.replaceChildren();
    if (hasPinnedContent() || !classActionIds(classLevels(character)).includes('cunning-action')) return;
    const heading = document.createElement('h2');
    heading.className = 'section-title';
    heading.textContent = t('combat.classActions.title');
    const card = document.createElement('div');
    card.className = 'action-card';
    const header = document.createElement('div');
    header.className = 'action-header';
    const title = document.createElement('h4');
    title.textContent = t('combat.cunningAction.title');
    header.appendChild(title);
    const bonus = document.createElement('p');
    bonus.className = 'action-desc';
    const label = document.createElement('strong');
    label.textContent = t('combat.cunningAction.bonus');
    bonus.append(label, ' ', t('combat.cunningAction.list'));
    const disengage = document.createElement('p');
    disengage.className = 'action-desc';
    disengage.textContent = t('combat.cunningAction.disengage');
    card.append(header, bonus, disengage);
    container.append(heading, card);
}


function updateAllCalculations() {
    updateCharacterSpecificContent();
    renderWeaponProficiencySummary();
    renderClassActions();
    const prof = getProficiencyBonus(character.level);

    // Модификаторы
    const strMod = getMod('str');
    const dexMod = getMod('dex');
    const conMod = getMod('con');
    const intMod = getMod('int');
    const wisMod = getMod('wis');
    const chaMod = getMod('cha');

    // Обновляем таблицу характеристик
    document.getElementById('str-score').textContent = character.str;
    document.getElementById('dex-score').textContent = character.dex;
    document.getElementById('con-score').textContent = character.con;
    document.getElementById('int-score').textContent = character.int;
    document.getElementById('wis-score').textContent = character.wis;
    document.getElementById('cha-score').textContent = character.cha;
    renderWeight(); // the carrying capacity follows Strength

    document.getElementById('str-mod').textContent = strMod >= 0 ? `+${strMod}` : strMod;
    document.getElementById('dex-mod').textContent = dexMod >= 0 ? `+${dexMod}` : dexMod;
    document.getElementById('con-mod').textContent = conMod >= 0 ? `+${conMod}` : conMod;
    document.getElementById('int-mod').textContent = intMod >= 0 ? `+${intMod}` : intMod;
    document.getElementById('wis-mod').textContent = wisMod >= 0 ? `+${wisMod}` : wisMod;
    document.getElementById('cha-mod').textContent = chaMod >= 0 ? `+${chaMod}` : chaMod;

    // Спасброски (владение зависит от класса)
    const saveProf = getSaveProficiencies();
    const modsByKey = { str: strMod, dex: dexMod, con: conMod, int: intMod, wis: wisMod, cha: chaMod };
    Object.keys(modsByKey).forEach(key => {
        const isProf = saveProf.includes(key);
        const val = modsByKey[key] + (isProf ? prof : 0);
        const cell = document.getElementById(`${key}-save`);
        cell.textContent = val >= 0 ? `+${val}` : val;
        cell.classList.remove('highlight');
        cell.classList.toggle('save-proficient', isProf);
    });

    // Основные показатели
    document.getElementById('level-display').textContent = character.level;
    document.getElementById('hp-max-display').textContent = character.hpMax;
    document.getElementById('ac-display').textContent = character.ac;
    const feats = currentFeatBonuses();
    // A number typed into the stats window stays; an empty field there hands it back to the sheet.
    const initiative = character.initiativeOverride ?? dexMod + feats.initiative;
    const initText = initiative >= 0 ? `+${initiative}` : `${initiative}`;
    document.getElementById('init-display').textContent = initText;
    const initGuide = document.getElementById('init-bonus-guide');
    if (initGuide) initGuide.textContent = initText;

    // Скорость по расе
    const raceInfo = character.edition === '2024' ? rules2024Species()[character.race] : ((typeof races !== 'undefined') ? races[character.race] : null);
    const speed = character.speedOverride ?? (raceInfo ? raceInfo.speed + (character.subrace === 'wood-elf' ? 5 : 0) : 30) + feats.speed;
    const speedEl = document.getElementById('speed-display');
    if (speedEl) speedEl.textContent = speed;
    const speedGuide = document.getElementById('speed-guide');
    if (speedGuide) speedGuide.textContent = t('sheet.stats.speedFeet', { speed });
    document.getElementById('prof-bonus-display').textContent = `+${prof}`;

    // Numbers and names quoted inside hand-written feature text follow the Character too.
    const fill = (stat, value) => document.querySelectorAll(`[data-stat="${stat}"]`).forEach(element => { element.textContent = value; });
    fill('speed', speed);
    fill('speed-double', speed * 2);
    fill('expertise', skills.filter(skill => getSkillBonusState(skill).hasExpertise).map(skill => skillLabel(skill.name)).join(', ') || '—');
    const split = document.getElementById('speed-split');
    if (split) split.textContent = t('combat.guide.move.split', { rest: speed - 10 });

    // Пассивное восприятие использует тот же бонус Внимательности, что и список навыков.
    const perceptionBonus = getSkillTotalBonus(skills.find(skill => skill.name === 'Внимательность'));
    document.getElementById('passive-perception').textContent = 10 + perceptionBonus + feats.passivePerception;

    // Обновляем навыки
    updateSkillsList();

    // Обновляем атаки
    updateWeaponCalculations();

    // Обновляем заклинания
    updateSpellCalculations();

    // Обновляем скрытую атаку
    updateSneakAttack();

    // Атаки из инвентаря (для всех, кроме Рикса)
    if (typeof renderWeaponAttacks === 'function') renderWeaponAttacks();

    syncMobileHUD();
}


function syncMobileHUD() {
    const hud = document.getElementById('mobile-hud');
    if (!hud || typeof character === 'undefined') return;

    const setText = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };
    const nameElement = document.getElementById('mobile-character-name');
    const sourceName = document.getElementById('character-name-display')?.textContent.trim() || character.name || '';
    const nameParts = sourceName.match(/^(.+?)\s*\((.+)\)$/) || sourceName.match(/^(.+?)\s*\/\/\s*(.+)$/);
    if (nameElement) {
        const words = sourceName.split(/\s+/).filter(Boolean);
        const firstPart = nameParts ? nameParts[1].trim() : words.length > 1 ? words.shift() : sourceName;
        const secondPart = nameParts ? nameParts[2].trim() : words.length ? words.join(' ') : '';
        nameElement.dataset.mobileNameFirst = firstPart;
        nameElement.dataset.mobileNameSecond = secondPart;
        fitMobileCharacterName();
    }

    setText('mobile-level', character.level);
    const currentHP = parseInt(document.getElementById('hp-current-display')?.textContent, 10) || 0;
    const maxHP = Number(character.hpMax) || 1;
    setText('mobile-hp-current', currentHP);
    setText('mobile-hp-max', maxHP);
    const fill = document.getElementById('mobile-hp-fill');
    if (fill) fill.style.width = `${Math.max(0, Math.min(100, currentHP / maxHP * 100))}%`;
    setText('mobile-status-hp-value', `${currentHP}/${maxHP}`);
    const hpChip = document.querySelector('.mobile-status-hp');
    if (hpChip) hpChip.classList.toggle('low', currentHP * 3 < maxHP);
    const conditionCount = parseInt(document.getElementById('conditions-count')?.textContent, 10) || 0;
    setText('mobile-status-condition-count', conditionCount);
    document.querySelector('.mobile-status-condition')?.classList.toggle('has-status', conditionCount > 0);
    const exhaustionLevel = parseInt(storage.getItem(`${activeCharacterId}-exhaustion`) || '0', 10) || 0;
    setText('mobile-status-exhaustion-level', exhaustionLevel);
    const exhaustionChip = document.getElementById('mobile-status-exhaustion');
    if (exhaustionChip) {
        exhaustionChip.hidden = false;
        exhaustionChip.classList.toggle('active', exhaustionLevel > 0);
    }
    ['player', 'dm'].forEach(who => {
        const active = Boolean(document.getElementById(`inspiration-${who}`)?.classList.contains('active'));
        const chip = document.getElementById(`mobile-inspiration-${who}`);
        chip?.classList.toggle('active', active);
        chip?.setAttribute('aria-pressed', String(active));
    });
    setText('mobile-ac', document.getElementById('ac-display')?.textContent || character.ac);
    setText('mobile-initiative', document.getElementById('init-display')?.textContent || '+0');
    setText('mobile-speed', document.getElementById('speed-display')?.textContent || '30');
    setText('mobile-proficiency', document.getElementById('prof-bonus-display')?.textContent || '+2');
    setText('mobile-passive', document.getElementById('passive-perception')?.textContent || '10');

    const saves = getSaveProficiencies();
    const savesContainer = document.getElementById('mobile-saves');
    if (savesContainer) {
        savesContainer.replaceChildren();
        Object.entries(abilityShort).forEach(([key, shortName]) => {
            const save = document.getElementById(`${key}-save`);
            const item = document.createElement('span');
            item.className = saves.includes(key) ? 'is-proficient' : '';
            const name = document.createElement('small');
            name.textContent = `${shortName}${saves.includes(key) ? ' ■' : ''}`;
            const value = document.createElement('b');
            value.textContent = save?.textContent || '+0';
            item.append(name, value);
            item.dataset.rollSave = key;
            savesContainer.appendChild(item);
        });
    }

    document.querySelectorAll('[data-mobile-ability]').forEach(card => {
        const key = card.dataset.mobileAbility;
        const score = document.getElementById(`${key}-score`);
        const modifier = document.getElementById(`${key}-mod`);
        const mobileScore = card.querySelector('[data-mobile-score]');
        const mobileMod = card.querySelector('[data-mobile-mod]');
        if (mobileScore && score) mobileScore.textContent = score.textContent;
        if (mobileMod && modifier) mobileMod.textContent = modifier.textContent;
        card.classList.toggle('is-primary', key === 'dex');
    });

    const skillList = document.getElementById('mobile-skills');
    if (!skillList || typeof skills === 'undefined') return;
    skillList.replaceChildren();
    skillGroups(visibleSkills()).forEach(group => {
    if (group.ability) skillList.appendChild(skillGroupHeading(group.ability));
    group.skills.forEach(skill => {
        const state = getSkillBonusState(skill);
        const row = document.createElement('div');
        row.className = `mobile-skill-row${state.multiplier > 0 ? ' trained' : ''}${state.multiplier > 1 ? ' expert' : ''}`;
        const label = document.createElement('span');
        label.textContent = skillLabel(skill.name);
        if (state.multiplier > 0 && !group.ability) {
            const ability = document.createElement('small');
            ability.className = 'mobile-skill-ability';
            ability.textContent = abilityShort[skill.ability];
            label.append(' ', ability);
        }
        const stateLabel = document.createElement('span');
        stateLabel.className = 'mobile-skill-state';
        if (state.multiplier > 0) {
            const baseMultiplier = state.hasExpertise ? 2 : (state.hasProficiency ? 1 : 0);
            stateLabel.textContent = state.hasExpertise ? t('sheet.skills.stateExpertise') : state.hasProficiency ? t('sheet.skills.stateProficiency') : `×${formatSkillMultiplier(state.multiplier)}`;
            if (state.multiplier > baseMultiplier && baseMultiplier > 0) stateLabel.textContent += ` · ×${formatSkillMultiplier(state.multiplier)}`;
        }
        const flat = state.activeSources.reduce((sum, source) => sum + (Number(source.bonus) || 0), 0);
        if (flat) stateLabel.textContent = [stateLabel.textContent, skillSourceEffect({ bonus: flat })].filter(Boolean).join(' · ');
        const bonus = document.createElement('b');
        const value = getSkillTotalBonus(skill);
        bonus.textContent = `${value >= 0 ? '+' : ''}${value}`;
        row.append(label, stateLabel, bonus);
        row.dataset.rollSkill = skill.name;
        skillList.appendChild(row);
    });
    });
    syncRollables();
}


function fitMobileCharacterName() {
    const nameElement = document.getElementById('mobile-character-name');
    const heading = nameElement?.parentElement;
    if (!nameElement || !heading || !window.matchMedia('(max-width: 680px)').matches) return;
    if (!heading.clientWidth) return;
    const first = nameElement.dataset.mobileNameFirst || '';
    const second = nameElement.dataset.mobileNameSecond || '';

    const makeLine = (parts, className = '') => {
        const line = document.createElement('span');
        line.className = `mobile-character-name-line${className ? ` ${className}` : ''}`;
        const name = document.createElement('span');
        name.textContent = parts[0];
        line.appendChild(name);
        if (parts[1]) {
            const separator = document.createElement('span');
            separator.className = 'mobile-character-name-separator';
            separator.textContent = ' //';
            line.appendChild(separator);
        }
        if (parts[2]) {
            line.appendChild(document.createTextNode(' '));
            const nickname = document.createElement('span');
            nickname.textContent = parts[2];
            line.appendChild(nickname);
        }
        return line;
    };

    // The lines are measured as drawn: each look has its own typeface and size. While measuring a line may
    // not break, so one that is too long shows as overflow; afterwards the look's own wrapping is back.
    const fit = (lines, smallest) => {
        nameElement.replaceChildren(...lines);
        const parts = lines.flatMap(line => [line, ...line.querySelectorAll('span')]);
        parts.forEach(part => part.style.setProperty('white-space', 'nowrap', 'important'));
        let size = 26;
        const fits = () => {
            nameElement.style.setProperty('--mobile-name-size', `${size}px`);
            return lines.every(line => line.scrollWidth <= line.clientWidth);
        };
        while (!fits() && size > smallest) size--;
        const result = fits();
        parts.forEach(part => part.style.removeProperty('white-space'));
        return result;
    };

    if (!second) fit([makeLine([first])], 16);
    else if (!fit([makeLine([first, true, second])], 22)) fit([makeLine([first, true]), makeLine([second], 'mobile-character-name-secondary')], 14);
}


// Спасброски, которыми владеет персонаж (по классу)
function getSaveProficiencies() {
    if (character.saveProficiencies) return character.saveProficiencies;
    const map = { 'Сила': 'str', 'Ловкость': 'dex', 'Телосложение': 'con', 'Интеллект': 'int', 'Мудрость': 'wis', 'Харизма': 'cha' };
    const info = classRules[character.class];
    const fromClass = info ? info.savingThrows.map(n => map[n]).filter(Boolean) : ['dex', 'int'];
    return [...new Set([...fromClass, ...currentFeatBonuses().saves])];
}

// What the Character's feats add to the numbers the sheet works out itself.
function currentFeatBonuses() {
    return featBonuses(character.feats, character.edition || '2014', getProficiencyBonus(character.level));
}


// Getters, so the label follows the active Locale wherever it is read.
const abilityShort = {
    get str() { return t('sheet.ability.short.str'); },
    get dex() { return t('sheet.ability.short.dex'); },
    get con() { return t('sheet.ability.short.con'); },
    get int() { return t('sheet.ability.short.int'); },
    get wis() { return t('sheet.ability.short.wis'); },
    get cha() { return t('sheet.ability.short.cha'); }
};


// The skills as groups: one alphabetical group, or one per ability with that ability's heading (as on a paper sheet).
function skillGroups(shown) {
    if (storage.getItem('skillsGrouped') !== 'true') return [{ skills: shown }];
    return ['str', 'dex', 'con', 'int', 'wis', 'cha']
        .map(ability => ({ ability, skills: shown.filter(skill => skill.ability === ability) }))
        .filter(group => group.skills.length);
}

function skillGroupHeading(ability) {
    const heading = document.createElement('div');
    heading.className = 'skill-group';
    const name = document.createElement('span');
    name.textContent = t(`creator.abilityName.${ability}`);
    const mod = document.createElement('b');
    const value = getMod(ability);
    mod.textContent = `${value >= 0 ? '+' : ''}${value}`;
    heading.append(name, mod);
    return heading;
}

const visibleSkills = () => skills.filter(skill => storage.getItem('skillsOnlyProficient') !== 'true' || getSkillBonusState(skill).multiplier > 0);

// Обновить список навыков
function updateSkillsList() {
    const skillsList = document.getElementById('skills-list');
    const onlyProf = storage.getItem('skillsOnlyProficient') === 'true';
    const filterBox = document.getElementById('skills-only-prof');
    if (filterBox) filterBox.setAttribute('aria-pressed', String(onlyProf));
    skillsList.innerHTML = '';
    renderSkillBonusSources();
    const groupBox = document.getElementById('skills-grouped');
    if (groupBox) groupBox.setAttribute('aria-pressed', String(storage.getItem('skillsGrouped') === 'true'));

    skillGroups(visibleSkills()).forEach(group => {
    if (group.ability) skillsList.appendChild(skillGroupHeading(group.ability));
    group.skills.forEach(skill => {
        const state = getSkillBonusState(skill);

        const bonus = getSkillTotalBonus(skill);
        let marker = '○';
        const badges = [];

        if (state.hasExpertise) {
            marker = '◆';
            badges.push(`<span class="skill-badge expert">${t('sheet.skills.badgeExpertise2')}</span>`);
        } else if (state.hasProficiency) {
            marker = '●';
            badges.push(`<span class="skill-badge">${t('sheet.skills.badgeProficiency1')}</span>`);
        }

        state.activeSources.forEach(source => {
            marker = state.multiplier > 0 ? (state.multiplier > 1 ? '◆' : '●') : marker;
            const sourceName = escapeSkillBonusText(source.name || t('sheet.skills.sourceOther'));
            const sourceType = escapeSkillBonusText(getSkillBonusSourceTypeLabel(source.type));
            const effect = skillSourceEffect(source);
            badges.push(`<span class="skill-badge skill-source-badge" title="${sourceType}: ${sourceName} · ${effect}">${sourceName} ${effect}</span>`);
        });

        const div = document.createElement('div');
        div.className = 'skill-row';
        div.dataset.rollSkill = skill.name;
        if (state.multiplier > 1) div.classList.add('expert');
        else if (state.multiplier > 0) div.classList.add('proficient');

        div.innerHTML = `
            <span class="skill-name">
                <span class="skill-marker">${marker}</span>
                ${skillLabel(skill.name)}
                ${group.ability ? '' : `<span class="skill-ability">${abilityShort[skill.ability]}</span>`}
            </span>
            <span class="skill-tags">${badges.join('')}</span>
            <span class="skill-value">${bonus >= 0 ? '+' : ''}${bonus}</span>
        `;
        skillsList.appendChild(div);
    });
    });
    syncRollables();
}


function toggleSkillsFilter(checked) {
    storage.setItem('skillsOnlyProficient', checked ? 'true' : 'false');
    updateSkillsList();
    syncMobileHUD();
}


function toggleSkillsGrouping(checked) {
    storage.setItem('skillsGrouped', checked ? 'true' : 'false');
    updateSkillsList();
    syncMobileHUD();
}


// Обновить расчеты оружия
const WEAPON_PROPERTIES = {
    // Простое оружие ближнего боя
    'дубинка': ['легкое'],
    'кинжал': ['легкое', 'фехтовальное', 'метательное'],
    'кошачьи когти': ['легкое'],
    'дубина': ['двуручное'],
    'ручной топор': ['легкое', 'метательное'],
    'копье': ['метательное', 'универсальное'],
    'легкий молот': ['легкое', 'метательное'],
    'булава': [],
    'боевой посох': ['универсальное'],
    'серп': ['легкое'],
    // Простое оружие дальнего боя
    'короткий лук': ['двуручное', 'боеприпасы'],
    'праща': ['боеприпасы'],
    'легкий арбалет': ['двуручное', 'боеприпасы', 'перезарядка'],
    'дротик': ['легкое', 'метательное'],
    // Воинское оружие ближнего боя
    'боевой топор': ['универсальное'],
    'цеп': [],
    'глефа': ['двуручное', 'досягаемость', 'тяжелое'],
    'секира': ['двуручное', 'тяжелое'],
    'двуручный меч': ['двуручное', 'тяжелое'],
    'алебарда': ['двуручное', 'досягаемость', 'тяжелое'],
    'длинное копье': ['досягаемость', 'специальное'],
    'длинный меч': ['универсальное'],
    'кувалда': ['двуручное', 'тяжелое'],
    'палица': ['двуручное'],
    'метательное копье': ['метательное'],
    'копье всадника': ['досягаемость', 'специальное'],
    'молот': ['двуручное', 'тяжелое'],
    'боевая кирка': ['универсальное'],
    'мушкет': ['двуручное', 'боеприпасы', 'перезарядка'],
    'пистоль': ['боеприпасы', 'перезарядка'],
    'моргенштерн': [],
    'пика': ['двуручное', 'досягаемость', 'тяжелое'],
    'рапира': ['фехтовальное'],
    'скимитар': ['легкое', 'фехтовальное'],
    'короткий меч': ['легкое', 'фехтовальное'],
    'трезубец': ['метательное', 'универсальное'],
    'кирка': [],
    'боевой молот': ['универсальное'],
    'кнут': ['досягаемость', 'фехтовальное'],
    // Воинское оружие дальнего боя
    'духовая трубка': ['боеприпасы', 'перезарядка'],
    'ручной арбалет': ['легкое', 'боеприпасы', 'перезарядка'],
    'тяжелый арбалет': ['двуручное', 'боеприпасы', 'перезарядка', 'тяжелое'],
    'длинный лук': ['двуручное', 'боеприпасы', 'тяжелое'],
    'сеть': ['метательное', 'специальное']
};


// Stored property names stay Russian; only the displayed text follows the Locale.
const WEAPON_PROPERTY_IDS = {
    'легкое': 'light', 'фехтовальное': 'finesse', 'метательное': 'thrown', 'двуручное': 'twoHanded',
    'универсальное': 'versatile', 'боеприпасы': 'ammunition', 'перезарядка': 'loading', 'тяжелое': 'heavy',
    'досягаемость': 'reach', 'специальное': 'special'
};


function weaponPropertyLabel(property) {
    const id = WEAPON_PROPERTY_IDS[property];
    return id ? t(`sheet.weapon.property.${id}`) : property;
}


function getWeaponTypeAndProperties(item) {
    const name = weaponNameKey(item.name);
    const found = findWeapon(item.name);
    const simpleName = found?.group === 'simple' ? found.name : undefined;
    const martialName = found?.group === 'martial' ? found.name : undefined;

    let category = '';
    let properties = [];

    if (simpleName) {
        category = t('sheet.weapon.category.simple');
        properties = (WEAPON_PROPERTIES[simpleName] || []).map(weaponPropertyLabel);
    } else if (martialName) {
        category = t('sheet.weapon.category.martial');
        properties = (WEAPON_PROPERTIES[martialName] || []).map(weaponPropertyLabel);
    }

    // Determine the damage type from the description (Russian or English wording)
    const detail = String(item.detail || '').toLowerCase();
    let damageType = '';
    if (detail.includes('колющ') || detail.includes('pierc')) damageType = t('sheet.weapon.damage.piercing');
    else if (detail.includes('рубящ') || detail.includes('slash')) damageType = t('sheet.weapon.damage.slashing');
    else if (detail.includes('дробящ') || detail.includes('bludgeon')) damageType = t('sheet.weapon.damage.bludgeoning');

    return { category, properties, damageType };
}


function getWeaponProficiencyStatus(item) {
    if (typeof item.proficient === 'boolean') return item.proficient;
    return weaponProficiency(item.name, weaponTraining(character, classRules[character.class]));
}


function getWeaponRollData(item) {
    const detail = String(item.detail || '');
    const damage = detail.match(/(\d+)\s*[кkdд]\s*(\d+)/i);
    const name = weaponNameKey(item.name);
    const ranged = /лук|арбалет|пращ|дротик|сеть|метатель/.test(name);
    const finesse = /кинжал|короткий меч|рапир|скимитар|кнут/.test(name);
    const attackAbility = item.attackAbility || (name.includes('кошачьи когти') || ranged || finesse ? 'dex' : 'str');
    const damageAbility = item.damageAbility || (name.includes('кошачьи когти') ? 'str' : attackAbility);
    const damageType = getWeaponTypeAndProperties(item).damageType; // in the current Locale
    return {
        dice: damage ? Number(damage[1]) : 0,
        sides: damage ? Number(damage[2]) : 0,
        damageType,
        attackAbility,
        damageAbility
    };
}


function updateWeaponCalculations() {
    renderWeaponAttacks();
}


// Обновить расчеты заклинаний
function updateCharacterSpecificContent() {
    applyPinnedVisibility();
}


// The Hit Dice counter: a box per die (a ticked one is spent), under "Hit Die d8" from the Character's class.
function renderHitDice() {
    const box = document.getElementById('hit-dice-counter');
    if (!box || !character) return;
    const sides = parseInt(String(classRules[character?.class]?.hitDie || '').replace(/\D/g, '')) || 8;
    const title = isMulticlassed(character)
        ? t('sheet.hp.hitDicePool', { dice: hitDicePool(character, classRules, t('print.die')) })
        : t('sheet.hp.hitDie', { sides });
    const max = character.level;
    const spent = max - Math.min(max, storedNumber(storage.getItem(`${activeCharacterId}-hit-dice`), max));
    const note = character.edition === '2024'
        ? t('sheet.hp.hitDiceRest2024')
        : t('sheet.hp.hitDiceRest2014', { count: hitDiceBack(max, '2014') });
    const boxes = Array.from({ length: max }, (_, i) =>
        `<label class="slot"><input type="checkbox" class="custom-slot-check" data-hit-die aria-label="${t('learned.uses.hint')}" ${i < spent ? 'checked' : ''}></label>`).join('');
    box.innerHTML = counterHtml({ max, spent, title, note, boxes });
    box.querySelectorAll('input').forEach(input => input.addEventListener('change', () => {
        storage.setItem(`${activeCharacterId}-hit-dice`, max - box.querySelectorAll('input:checked').length);
        updateCounter(box.querySelector('.feature-uses-row'));
    }));
}


// HP Modal
function openHPModal() {
    const currentHP = storedNumber(storage.getItem(`${activeCharacterId}-hp`), character.hpMax);
    const tempHP = storedNumber(storage.getItem(`${activeCharacterId}-temp-hp`), 0);

    document.getElementById('hp-modal-current').textContent = currentHP;
    document.getElementById('hp-modal-max').textContent = character.hpMax;
    document.getElementById('hp-temp').value = tempHP;
    renderHitDice();

    document.getElementById('hp-modal').classList.add('active');
}


function closeHPModal() {
    // Сохраняем временные HP при закрытии
    setTempHP(document.getElementById('hp-temp').value);
    document.getElementById('hp-modal').classList.remove('active');
}


function setTempHP(value) {
    const temp = Math.max(0, storedNumber(value, 0));
    storage.setItem(`${activeCharacterId}-temp-hp`, temp);
    document.getElementById('hp-temp').value = temp;
}


function changeTempHP(delta) {
    setTempHP(storedNumber(document.getElementById('hp-temp').value, 0) + delta);
}


// One tap in the dialog: negative is damage, positive is healing.
function changeHP(delta) {
    const { hp, temp } = applyHpChange({
        hp: storedNumber(storage.getItem(`${activeCharacterId}-hp`), character.hpMax),
        temp: storedNumber(document.getElementById('hp-temp').value, 0),
        max: character.hpMax
    }, delta);

    setTempHP(temp);
    storage.setItem(`${activeCharacterId}-hp`, hp);
    document.getElementById('hp-current-display').textContent = hp;
    document.getElementById('hp-modal-current').textContent = hp;
    syncMobileHUD();
}


// Level Up: the dialog (src/level-up) shows what is new and picks the hit points; this applies them.
async function levelUp() {
    // Choices still owed from an earlier level-up come first.
    if (character.pendingChoices?.length) { openPendingChoices(); return; }
    const edition = character.edition || '2014';
    const level = character.level + 1;
    const levels = classLevels(character);
    let progression = null;
    let text = { data: {}, locale: getLocale() };
    try {
        [progression, text] = await Promise.all([loadClassProgression(edition), loadFeatureText(edition, getLocale())]);
    } catch (error) { console.error(error); }

    // What advancing `classId` gives: its preview (adjusted when several classes share slots and proficiency), hit die, warning.
    const buildFor = classId => {
        const classLevel = (levels[classId] || 0) + 1;
        const after = { ...levels, [classId]: classLevel };
        let preview = null;
        if (progression?.[classId] && classLevel <= 20) {
            const subclass = classId === character.class ? character.subclass : character.subclasses?.[classId];
            const subclassId = typeof subclass === 'string' ? subclass : subclass?.id || null;
            preview = levelUpPreview({ edition, classId, level: classLevel, progression, featureText: text.data, subclassId, needsSubclass: !subclass });
            if (edition === '2014') preview = withSubclassFeatures(preview, subclassId, getLocale());
            if (Object.keys(after).length > 1) preview = multiclassPreview(preview, { edition, levelsBefore: levels, levelsAfter: after, progression });
        }
        const check = multiclassCheck(character, classId);
        const list = check.missing.map(m => t('levelUp.class.ability', { class: classData[m.classId]?.name || m.classId, ability: t(`creator.abilityName.${m.ability.split('/')[0]}`) })).join(', ');
        return { classId, classLevel, preview, die: classRules[classId]?.hitDie, warning: check.ok ? '' : t('levelUp.class.missing', { list }) };
    };
    const viewOf = built => ({ die: built.die, warning: built.warning, newHtml: built.preview ? previewHtml(built.preview, { locale: getLocale(), textLocale: text.locale }) : '' });

    let current = buildFor(character.class);
    const choosable = hasPinnedContent() || !progression ? [character.class]
        : [...Object.keys(levels), ...Object.keys(progression).filter(id => !levels[id]), ...Object.keys(classData).filter(id => isCustomId(id) && !levels[id])].filter(id => (levels[id] || 0) < 20);
    openLevelUpDialog({
        character,
        ...viewOf(current),
        classId: character.class,
        classes: choosable.map(id => ({ id, name: classData[id]?.name || id, isNew: !levels[id] })),
        onSelectClass: id => { current = buildFor(id); return viewOf(current); },
        onApply: result => applyLevelUp({ ...result, classId: current.classId, classLevel: current.classLevel, preview: current.preview, edition })
    });
}

// The current hit points on the sheet follow what is stored (the stored value changes without the sheet redrawing).
function showCurrentHp() {
    const value = parseInt(storage.getItem(`${activeCharacterId}-hp`), 10);
    const element = document.getElementById('hp-current-display');
    if (element && !Number.isNaN(value)) element.textContent = value;
}

// Max hit points change by `delta` (never below 1); the hit points the Character has now move with it.
function changeMaxHp(delta) {
    if (!delta) return;
    const before = character.hpMax;
    character.hpMax = Math.max(1, before + delta);
    const applied = character.hpMax - before;
    const key = `${activeCharacterId}-hp`;
    const current = parseInt(storage.getItem(key));
    storage.setItem(key, Math.min(character.hpMax, Math.max(0, (Number.isNaN(current) ? before : current) + applied)));
    showCurrentHp();
}

// The armor class follows the worn armor and the ability scores, unless the player typed one in (acAuto false)
// or the Character predates this (acAuto missing): those keep the number they have.
async function refreshArmorClass() {
    if (character?.acAuto !== true || hasPinnedContent()) return;
    const equipment = (await loadEquipment(character.edition || '2014', getLocale())).data;
    const value = sheetArmorClass({
        scores: character,
        classIds: Object.keys(classLevels(character)),
        inventory: getCharacterInventory(),
        equipment
    });
    if (value === null || value === character.ac) return;
    character.ac = value;
    const index = characters.findIndex(c => c.id === activeCharacterId);
    if (index !== -1) characters[index] = { ...character };
    saveCharacters();
    updateAllCalculations();
}
document.addEventListener('inventory-saved', () => { refreshArmorClass(); });

const FEATURE_KINDS_FROM_CHOICES = new Set(['asi', 'epic-boon', 'subclass', 'subclassFeature']);

// Puts class and subclass features on the sheet, each name once.
function learnFeatures(features, classId, classLevel) {
    const key = `${activeCharacterId}-learned-abilities`;
    const abilities = JSON.parse(storage.getItem(key)) || [];
    for (const feature of features) {
        if (abilities.some(a => a.name === feature.name)) continue;
        const source = t('levelUp.source', { name: classData[classId]?.name || classId, level: feature.level ?? classLevel });
        abilities.push({ id: Date.now() + Math.random(), name: feature.name, description: feature.description.join('\n'), source, maxUses: 0, currentUses: 0, recharge: 'passive' });
    }
    storage.setItem(key, JSON.stringify(abilities));
}

// The class features a new Character starts with (level 1); the subclass, where one is due, is still a choice.
async function learnStartingFeatures() {
    const edition = character.edition || '2014';
    const classId = character.class;
    try {
        const [progression, text] = await Promise.all([loadClassProgression(edition), loadFeatureText(edition, getLocale())]);
        if (!progression[classId]) return;
        const preview = levelUpPreview({ edition, classId, level: 1, progression, featureText: text.data });
        const granted = edition === '2014' ? subclassFeatures(character.subclass?.id, getLocale(), 1) : [];
        learnFeatures([...preview.features.filter(feature => !FEATURE_KINDS_FROM_CHOICES.has(feature.kind)), ...granted], classId, 1);
        (await import('../learned-abilities/learned-abilities.js')).renderLearnedAbilities();
    } catch (error) { console.error(error); }
}

// A Character created above level 1: take the levels one by one with average hit points (none are added
// when the player typed the maximum in), the choices owed are left pending.
async function raiseToLevel(target, { addHp = true } = {}) {
    const edition = character.edition || '2014';
    const classId = character.class;
    let progression = null;
    let text = { data: {}, locale: getLocale() };
    try {
        [progression, text] = await Promise.all([loadClassProgression(edition), loadFeatureText(edition, getLocale())]);
    } catch (error) { console.error(error); }
    const die = parseHitDie(classRules[classId]?.hitDie);
    for (let level = character.level + 1; level <= Math.min(target, MAX_LEVEL); level++) {
        const subclassId = character.subclass?.id || null;
        let preview = progression?.[classId]
            ? levelUpPreview({ edition, classId, level, progression, featureText: text.data, subclassId, needsSubclass: !character.subclass })
            : null;
        // A subclass picked in the creator is not asked again at the level that normally offers it.
        if (preview && character.subclass) preview = { ...preview, choices: preview.choices.filter(choice => choice.type !== 'subclass') };
        if (edition === '2014') preview = withSubclassFeatures(preview, subclassId, getLocale());
        const gain = addHp && die ? levelUpHp({ die, method: 'average', con: character.con, tough: hasTough(character), extra: extraHpPerLevel(character, classId) }).gain : 0;
        await applyLevelUp({ gain, level, classId, classLevel: level, preview, edition, quiet: true });
    }
    character.pendingChoices = mergeChoices(character.pendingChoices || []);
    const index = characters.findIndex(c => c.id === activeCharacterId);
    if (index !== -1) characters[index] = { ...character };
    saveCharacters();
    updateAllCalculations();
}

async function applyLevelUp({ gain, level, classId = character.class, classLevel = level, preview, edition, quiet = false }) {
    const classesNow = { ...classLevels(character), [classId]: classLevel }; // before the total level changes
    character.level = level;
    if (Object.keys(classesNow).length > 1) character.classLevels = classesNow;
    character.hpMax += gain;
    // A Character never hurt has no stored hit points yet: they are at the old maximum, not at zero.
    const storedHP = parseInt(storage.getItem(`${activeCharacterId}-hp`), 10);
    const currentHP = Number.isNaN(storedHP) ? character.hpMax - gain : storedHP;
    storage.setItem(`${activeCharacterId}-hp`, currentHP + gain);
    showCurrentHp();
    const hitDice = parseInt(storage.getItem(`${activeCharacterId}-hit-dice`));
    storage.setItem(`${activeCharacterId}-hit-dice`, Math.min(level, (Number.isNaN(hitDice) ? level - 1 : hitDice) + 1));

    // Features, slots and choices. A Character with hand-kept features and slots (the pinned Seed Character) keeps them.
    let note = t('levelUp.applied', { gain });
    if (preview && !hasPinnedContent()) {
        learnFeatures(preview.features.filter(feature => !FEATURE_KINDS_FROM_CHOICES.has(feature.kind)), classId, classLevel);
        if (preview.slots.changed) {
            const existing = JSON.parse(storage.getItem(`${activeCharacterId}-custom-slots`)) || {};
            storage.setItem(`${activeCharacterId}-custom-slots`, JSON.stringify(storedSlots(preview.slots.to, existing)));
        }
    }

    // Every Character chooses its ability scores or feat. A hand-kept one keeps its subclass and spells by hand.
    const choices = (preview?.choices || []).filter(choice => !hasPinnedContent() || choice.type === 'asi' || choice.type === 'epic-boon');
    if (choices.length) {
        character.pendingChoices = [...(character.pendingChoices || []), ...choices.map(choice => ({ ...choice, level, classId, classLevel }))];
        note += ' ' + t('levelUp.pending', { choices: choices.map(choice => t(`levelUp.choice.${choice.type}`)).join(', ') });
    }

    const index = characters.findIndex(c => c.id === activeCharacterId);
    if (index !== -1) characters[index] = { ...character };
    saveCharacters();
    updateAllCalculations();
    import('../learned-abilities/learned-abilities.js').then(module => module.renderLearnedAbilities());
    import('../spells/custom-content.js').then(module => module.renderCustomSpells?.());
    if (!quiet) {
        showRollResult('', t('sheet.hp.levelUpResultTitle', { level }), note);
        if (character.pendingChoices?.length) openPendingChoices();
    }
    renderPlayTips();
}

// The choices dialog for character.pendingChoices (subclass, ability score improvement or feat, epic boon, spells).
async function openPendingChoices() {
    const edition = character.edition || '2014';
    const locale = getLocale();
    const [ruleSet, features, progression] = await Promise.all([loadRuleSet(edition, locale), loadClassFeatures(edition, locale, character.books), loadClassProgression(edition)]);
    // One class at a time: the first pending choice names the class, the others wait.
    const classId = character.pendingChoices[0].classId || character.class;
    const shown = character.pendingChoices.filter(choice => (choice.classId || character.class) === classId);
    const level = classLevels(character)[classId] ?? character.level;
    const spellRules = getSpellRules({ edition, classId, level, abilityScores: character, row: progression[classId]?.[level - 1] });
    openChoicesDialog({
        character, edition, level, ruleSet, spellRules,
        // Spell slots on the sheet: the Character casts, whatever their class says.
        castsSpells: !!document.querySelector('.spell-slot-check, .custom-slot-check'),
        pending: shown,
        classFeatures: features.data[classId],
        textLocale: features.locale,
        classSpells: SPELLS_CATALOG[edition]?.[classId] || [],
        // Only this class's spells count toward its limits (spells without a class belong to the first class).
        chosenSpells: (JSON.parse(storage.getItem(`${activeCharacterId}-spells`)) || []).filter(spell => (spell.classId || character.class) === classId).map(spell => ({ name: spell.name, level: spell.level })),
        onApply: result => applyChoicesResult(result, edition, locale, classId, shown)
    });
}

async function applyChoicesResult(result, edition, locale, classId, shown) {
    if (result.scores) {
        const oldCon = character.con;
        Object.assign(character, result.scores);
        // A new Constitution modifier counts for every level already taken.
        changeMaxHp(retroactiveConHp(oldCon, character.con, character.level));
    }
    for (const feat of result.feats) {
        character.feats = [...(character.feats || []), feat];
        // Tough is retroactive: 2 hit points for every level already taken.
        changeMaxHp(featHitPoints(feat.id, character.level));
        // A typed feat can carry +1 to an ability and extra hit points per level (they are kept on the feat for later levels).
        if (feat.ability) {
            const oldCon = character.con;
            Object.assign(character, applyFeatAbility(Object.fromEntries(['str', 'dex', 'con', 'int', 'wis', 'cha'].map(key => [key, character[key]])), feat.ability));
            changeMaxHp(retroactiveConHp(oldCon, character.con, character.level));
        }
        if (feat.hpPerLevel) changeMaxHp(feat.hpPerLevel * character.level);
    }
    if (result.subclass) {
        if (classId === character.class) character.subclass = result.subclass;
        else character.subclasses = { ...(character.subclasses || {}), [classId]: result.subclass };
        // Draconic Sorcerers get 1 hit point for every Sorcerer level taken so far (later levels add it as they come).
        if (classId === 'sorcerer' && isDraconic(result.subclass)) {
            changeMaxHp(classLevels(character).sorcerer ?? character.level);
        }
        // The subclass brings everything it gives up to the level the class already has.
        if (edition === '2014') {
            const classLevel = classLevels(character)[classId] ?? character.level;
            learnFeatures(subclassFeatures(result.subclass.id, locale, classLevel, 1), classId, classLevel);
            import('../learned-abilities/learned-abilities.js').then(module => module.renderLearnedAbilities());
        }
    }
    import('../feats/sheet-feats.js').then(module => module.renderFeats());
    if (result.spells.length) {
        const details = (await loadSpellDetails(edition, locale)).data;
        const list = JSON.parse(storage.getItem(`${activeCharacterId}-spells`)) || [];
        result.spells.forEach((spell, i) => {
            const detail = spell.index ? details[spell.index] : null;
            list.push({
                id: Date.now() + i, name: spell.name, level: spell.level, classId,
                time: detail?.castingTime || '', range: detail?.range || '', duration: detail?.duration || '',
                components: detail?.components || [], material: detail?.material || '', roll: '',
                description: detail ? [...detail.description, ...detail.higherLevel].join('\n') : ''
            });
        });
        storage.setItem(`${activeCharacterId}-spells`, JSON.stringify(list));
    }
    const done = new Set(result.resolved.map(index => shown[index]));
    character.pendingChoices = (character.pendingChoices || []).filter(choice => !done.has(choice));
    const index = characters.findIndex(c => c.id === activeCharacterId);
    if (index !== -1) characters[index] = { ...character };
    saveCharacters();
    updateAllCalculations();
    refreshArmorClass();
    import('../spells/custom-content.js').then(module => module.renderCustomSpells?.());
    showRollResult('', t('choices.title'), t('choices.applied'));
}


// Stats Modal
function openStatsModal() {
    document.getElementById('str-input').value = character.str;
    document.getElementById('dex-input').value = character.dex;
    document.getElementById('con-input').value = character.con;
    document.getElementById('int-input').value = character.int;
    document.getElementById('wis-input').value = character.wis;
    document.getElementById('cha-input').value = character.cha;
    document.getElementById('ac-input').value = character.ac;
    document.getElementById('hp-max-input').value = character.hpMax;
    document.getElementById('init-input').value = parseInt(document.getElementById('init-display').textContent, 10) || 0;
    document.getElementById('speed-input').value = parseInt(document.getElementById('speed-display').textContent, 10) || 0;
    const saves = getSaveProficiencies();
    document.querySelectorAll('#save-inputs input').forEach(box => { box.checked = saves.includes(box.value); });
    document.getElementById('stats-modal').classList.add('active');
}


function closeStatsModal() {
    document.getElementById('stats-modal').classList.remove('active');
}


function saveCharacterStats() {
    const newStr = parseInt(document.getElementById('str-input').value);
    const newDex = parseInt(document.getElementById('dex-input').value);
    const newCon = parseInt(document.getElementById('con-input').value);
    const newInt = parseInt(document.getElementById('int-input').value);
    const newWis = parseInt(document.getElementById('wis-input').value);
    const newCha = parseInt(document.getElementById('cha-input').value);
    const newAC = parseInt(document.getElementById('ac-input').value);
    const newHPMax = parseInt(document.getElementById('hp-max-input').value);

    // Only what was actually changed here stops following the sheet's own numbers.
    for (const [input, display, key] of [['init-input', 'init-display', 'initiativeOverride'], ['speed-input', 'speed-display', 'speedOverride']]) {
        const typed = parseInt(document.getElementById(input).value, 10);
        if (Number.isNaN(typed)) delete character[key];
        else if (typed !== parseInt(document.getElementById(display).textContent, 10)) character[key] = typed;
    }
    const saves = [...document.querySelectorAll('#save-inputs input:checked')].map(box => box.value);
    if (saves.sort().join() !== [...getSaveProficiencies()].sort().join()) character.saveProficiencies = saves;

    const oldCon = character.con;
    const hpTypedIn = newHPMax !== character.hpMax;
    const acTypedIn = newAC !== character.ac;

    // Применяем изменения
    character.str = newStr;
    character.dex = newDex;
    character.con = newCon;
    character.int = newInt;
    character.wis = newWis;
    character.cha = newCha;
    character.ac = newAC;
    // A Constitution change with the hit points left alone moves them for every level; a typed-in number wins.
    if (!hpTypedIn) changeMaxHp(retroactiveConHp(oldCon, newCon, character.level));
    else character.hpMax = newHPMax;
    // Typing an armor class in takes it over from the sheet.
    if (acTypedIn) character.acAuto = false;

    // Обновляем персонажа в массиве
    const index = characters.findIndex(c => c.id === activeCharacterId);
    if (index !== -1) {
        characters[index] = { ...character };
    }

    saveCharacters();
    updateAllCalculations();
    refreshArmorClass();
    closeStatsModal();

    showRollResult('✓', t('sheet.stats.updated'), '');
}

export { learnStartingFeatures, openPendingChoices, raiseToLevel, getSaveProficiencies, getSkillBonusState, getWeaponRollData, rollStat, rollableStats, openStatsFromGrid, syncRollables, abilityShort, skillLabel, addSkillBonusSource, closeHPModal, closeSkillBonusModal, changeHP, changeTempHP, closeStatsModal, escapeSkillBonusText, fitMobileCharacterName, getMod, getWeaponProficiencyStatus, getWeaponTypeAndProperties, levelUp, openHPModal, openSkillBonusModal, openStatsModal, saveCharacterStats, setTempHP, skills, syncMobileHUD, toggleSkillsFilter, toggleSkillsGrouping, updateAllCalculations };

// Class and species text on the sheet comes from the catalogs, so redraw it when they change.
document.addEventListener('catalogs-changed', () => updateAllCalculations());

// Skill names, badges and the weapon proficiency note are built here, so redraw them when the Locale changes.
onLocaleChange(() => {
    if (character) updateAllCalculations();
    renderHitDice();
    renderSkillBonusSkillOptions();
});
