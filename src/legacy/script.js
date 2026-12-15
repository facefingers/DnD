import { getCharacterInventory, renderInventory } from '../inventory/inventory.js';
import { renderMoney } from '../money/money.js';
import { renderLearnedAbilities, renderTraining } from '../learned-abilities/learned-abilities.js';
import { RULES_2024_RU, closeCharacterCreator, createNewCharacter, openCharacterCreator, rules2024Species } from '../character-creator/character-creator.js';
import { escHtml, renderCustomSpells, renderWeaponAttacks, restoreCustomSlots } from './custom-content.js';
import { classData } from './class-data.js';
import { races } from './race-data.js';

// Настройки приложения
let appSettings = {
    onlineMode: false,
    darkTheme: true,
    language: 'ru',
    tabReorderEnabled: false,
    hiddenTabs: []
};


// Система персонажей
let characters = [];
let activeCharacterId = null;

// Дефолтный персонаж - Рикс (Крик Солнца)
const defaultCharacter = {
    id: 'rix-tabaxi',
    name: 'Рикс (Крик Солнца)',
    race: 'tabaxi',
    class: 'rogue',
    level: 3,
    str: 10,
    dex: 16,
    con: 10,
    int: 12,
    wis: 13,
    cha: 15,
    hpMax: 13,
    ac: 14,
    money: {
        platinum: 0,
        gold: 0,
        silver: 0,
        copper: 0
    }
};

// Получить активного персонажа
function getActiveCharacter() {
    return characters.find(c => c.id === activeCharacterId) || defaultCharacter;
}

let character = defaultCharacter;

function generateCharacterId() {
    let id;
    do {
        const token = window.crypto?.randomUUID
            ? window.crypto.randomUUID()
            : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
        id = `char-${token}`;
    } while (characters.some(existing => existing.id === id) || localStorage.getItem(`${id}-learned-abilities`) !== null);
    return id;
}

const DEFAULT_TAB_ORDER = ['stats', 'combat', 'spells', 'inventory', 'notes', 'journal'];
const DEFAULT_NOTES_MODULE_ORDER = ['racial', 'class', 'learned', 'personality', 'info'];
const TAB_DRAG_TYPE = 'application/x-dnd-sheet-tab';
const NOTES_MODULE_DRAG_TYPE = 'application/x-dnd-notes-module';
const SORTABLE_CARD_DRAG_TYPE = 'application/x-dnd-sortable-card';

function readCharacterLayoutOrder(key, defaults) {
    try {
        const saved = JSON.parse(localStorage.getItem(`${activeCharacterId}-${key}`) || 'null');
        return [...new Set([...(Array.isArray(saved) ? saved : []).filter(value => defaults.includes(value)), ...defaults])];
    } catch (error) {
        return [...defaults];
    }
}

function applyTabOrder() {
    const nav = document.querySelector('.tabs');
    if (!nav) return;
    const tabsById = new Map([...nav.querySelectorAll('.tab')].map(tab => [tab.dataset.tab, tab]));
    readCharacterLayoutOrder('tab-order', DEFAULT_TAB_ORDER).forEach(id => {
        const tab = tabsById.get(id);
        if (tab) nav.appendChild(tab);
    });
}

function saveTabOrder() {
    const nav = document.querySelector('.tabs');
    if (!nav) return;
    const order = [...nav.querySelectorAll('.tab')].map(tab => tab.dataset.tab);
    localStorage.setItem(`${activeCharacterId}-tab-order`, JSON.stringify(order));
}

function setActiveTab(targetTab) {
    const tab = document.querySelector(`.tabs .tab[data-tab="${targetTab}"]`);
    if (!tab || tab.hidden) return;
    document.body.dataset.activeTab = targetTab;
    document.querySelectorAll('.tabs .tab').forEach(item => item.classList.toggle('active', item === tab));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.toggle('active', content.id === targetTab));
    localStorage.setItem('activeTab', targetTab);
}

function applyTabPreferences() {
    const tabs = [...document.querySelectorAll('.tabs .tab')];
    const validIds = tabs.map(tab => tab.dataset.tab);
    appSettings.hiddenTabs = [...new Set((Array.isArray(appSettings.hiddenTabs) ? appSettings.hiddenTabs : [])
        .filter(id => validIds.includes(id)))];
    let visibleTabs = tabs.filter(tab => !appSettings.hiddenTabs.includes(tab.dataset.tab));
    if (!visibleTabs.length && tabs.length) {
        appSettings.hiddenTabs = appSettings.hiddenTabs.filter(id => id !== 'stats');
        visibleTabs = tabs.filter(tab => !appSettings.hiddenTabs.includes(tab.dataset.tab));
    }

    tabs.forEach(tab => {
        const hidden = appSettings.hiddenTabs.includes(tab.dataset.tab);
        tab.hidden = hidden;
        tab.draggable = Boolean(appSettings.tabReorderEnabled && !hidden);
        tab.title = appSettings.tabReorderEnabled ? 'Перетащите, чтобы изменить порядок вкладок' : '';
        tab.querySelector('.tab-drag-handle')?.remove();
        const visibilityToggle = document.querySelector(`[data-setting-tab="${tab.dataset.tab}"]`);
        if (visibilityToggle) visibilityToggle.checked = !hidden;
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.hidden = appSettings.hiddenTabs.includes(content.id);
    });

    const reorderToggle = document.getElementById('setting-tab-reorder');
    if (reorderToggle) reorderToggle.checked = Boolean(appSettings.tabReorderEnabled);
    const activeTab = document.body.dataset.activeTab || localStorage.getItem('activeTab');
    if (!visibleTabs.some(tab => tab.dataset.tab === activeTab)) setActiveTab(visibleTabs[0]?.dataset.tab);
}

function applyNotesModuleOrder() {
    const notes = document.getElementById('notes');
    if (!notes) return;
    const modulesById = new Map([...notes.querySelectorAll(':scope > .notes-module')].map(module => [module.dataset.notesModule, module]));
    readCharacterLayoutOrder('notes-module-order', DEFAULT_NOTES_MODULE_ORDER).forEach(id => {
        const module = modulesById.get(id);
        if (module) notes.appendChild(module);
    });
}

function saveNotesModuleOrder() {
    const notes = document.getElementById('notes');
    if (!notes) return;
    const order = [...notes.querySelectorAll(':scope > .notes-module')].map(module => module.dataset.notesModule);
    localStorage.setItem(`${activeCharacterId}-notes-module-order`, JSON.stringify(order));
}

function clearLayoutDropIndicators(container) {
    container.querySelectorAll('.dragging, .drop-before, .drop-after')
        .forEach(element => element.classList.remove('dragging', 'drop-before', 'drop-after'));
}

function setupSortableCardGroup(container, scope, itemSelector) {
    if (!container) return;
    const items = [...container.children].filter(item => item.matches(itemSelector));
    items.forEach((item, index) => {
        item.classList.add('layout-sortable-card');
        item.dataset.sortableScope = scope;
        if (!item.dataset.sortableId) item.dataset.sortableId = item.dataset.layoutId || `card-${index}`;

        const title = item.querySelector('.action-header h4, .combat-phase-title, h4');
        if (title && !title.querySelector('.sortable-card-handle')) {
            const handle = document.createElement('span');
            handle.className = 'sortable-card-handle';
            handle.draggable = true;
            handle.textContent = '⠿';
            handle.title = 'Перетащите карточку';
            handle.setAttribute('aria-hidden', 'true');
            title.prepend(handle);
        }
    });

    const byId = new Map(items.map(item => [item.dataset.sortableId, item]));
    try {
        const saved = JSON.parse(localStorage.getItem(`${activeCharacterId}-card-order-${scope}`) || '[]');
        if (Array.isArray(saved)) {
            [...new Set([...saved.filter(id => byId.has(id)), ...byId.keys()])]
                .forEach(id => container.appendChild(byId.get(id)));
        }
    } catch (error) {
        // Keep the current DOM order if saved layout data is malformed.
    }

    if (container.dataset.sortableCardReady) return;
    container.dataset.sortableCardReady = 'true';
    container.addEventListener('dragstart', event => {
        const handle = event.target.closest('.sortable-card-handle');
        const card = handle?.closest('.layout-sortable-card');
        if (!card || card.parentElement !== container) return;
        event.dataTransfer.setData(SORTABLE_CARD_DRAG_TYPE, JSON.stringify({
            scope: card.dataset.sortableScope,
            id: card.dataset.sortableId
        }));
        event.dataTransfer.effectAllowed = 'move';
        card.classList.add('dragging');
    });
    container.addEventListener('dragover', event => {
        const target = event.target.closest('.layout-sortable-card');
        if (!target || target.parentElement !== container) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
        container.querySelectorAll(':scope > .drop-before, :scope > .drop-after')
            .forEach(item => item.classList.remove('drop-before', 'drop-after'));
        const after = event.clientY > target.getBoundingClientRect().top + target.offsetHeight / 2;
        target.classList.toggle('drop-after', after);
        target.classList.toggle('drop-before', !after);
    });
    container.addEventListener('drop', event => {
        const target = event.target.closest('.layout-sortable-card');
        if (!target || target.parentElement !== container) return;
        let payload;
        try { payload = JSON.parse(event.dataTransfer.getData(SORTABLE_CARD_DRAG_TYPE)); }
        catch (error) { return; }
        if (!payload || payload.scope !== target.dataset.sortableScope) return;
        const dragged = [...container.querySelectorAll(':scope > .layout-sortable-card')]
            .find(item => item.dataset.sortableId === payload.id && item.dataset.sortableScope === payload.scope);
        if (!dragged || dragged === target) return;
        event.preventDefault();
        const after = event.clientY > target.getBoundingClientRect().top + target.offsetHeight / 2;
        container.insertBefore(dragged, after ? target.nextSibling : target);
        const order = [...container.querySelectorAll(':scope > .layout-sortable-card')]
            .filter(item => item.dataset.sortableScope === payload.scope)
            .map(item => item.dataset.sortableId);
        localStorage.setItem(`${activeCharacterId}-card-order-${payload.scope}`, JSON.stringify(order));
    });
    container.addEventListener('dragend', () => clearLayoutDropIndicators(container));
}

function setupContentCardDragAndDrop() {
    document.querySelectorAll('#combat [data-sortable-group]').forEach(group => {
        const scope = group.dataset.sortableGroup;
        setupSortableCardGroup(group, scope, scope === 'combat-guide' ? '.combat-phase' : '.action-card');
    });

    document.querySelectorAll('#notes > .notes-module').forEach(module => {
        setupSortableCardGroup(module, `notes-${module.dataset.notesModule}`, '.feature-card, .note-card');
    });
    setupSortableCardGroup(document.getElementById('learned-abilities-container'), 'notes-learned-abilities', '.feature-card');
}

function setupLayoutDragAndDrop() {
    const nav = document.querySelector('.tabs');
    if (nav && !nav.dataset.reorderReady) {
        nav.dataset.reorderReady = 'true';
        nav.addEventListener('dragstart', event => {
            const tab = event.target.closest('.tab');
            if (!appSettings.tabReorderEnabled || !tab) return;
            event.dataTransfer.setData(TAB_DRAG_TYPE, tab.dataset.tab);
            event.dataTransfer.effectAllowed = 'move';
            tab.classList.add('dragging');
        });
        nav.addEventListener('dragover', event => {
            const tab = event.target.closest('.tab');
            if (!appSettings.tabReorderEnabled || !tab) return;
            event.preventDefault();
            nav.querySelectorAll('.drop-before, .drop-after')
                .forEach(element => element.classList.remove('drop-before', 'drop-after'));
            event.dataTransfer.dropEffect = 'move';
            const after = event.clientX > tab.getBoundingClientRect().left + tab.offsetWidth / 2;
            tab.classList.toggle('drop-after', after);
            tab.classList.toggle('drop-before', !after);
        });
        nav.addEventListener('drop', event => {
            const target = event.target.closest('.tab');
            const draggedId = event.dataTransfer.getData(TAB_DRAG_TYPE);
            const dragged = [...nav.querySelectorAll('.tab')].find(tab => tab.dataset.tab === draggedId);
            if (!appSettings.tabReorderEnabled || !target || !dragged || dragged === target) return;
            event.preventDefault();
            const after = event.clientX > target.getBoundingClientRect().left + target.offsetWidth / 2;
            nav.insertBefore(dragged, after ? target.nextSibling : target);
            saveTabOrder();
        });
        nav.addEventListener('dragend', () => clearLayoutDropIndicators(nav));
    }

    const notes = document.getElementById('notes');
    if (notes && !notes.dataset.reorderReady) {
        notes.dataset.reorderReady = 'true';
        notes.addEventListener('dragstart', event => {
            const handle = event.target.closest('[data-notes-module-drag]');
            const module = handle?.closest('.notes-module');
            if (!module) return;
            event.dataTransfer.setData(NOTES_MODULE_DRAG_TYPE, module.dataset.notesModule);
            event.dataTransfer.effectAllowed = 'move';
            module.classList.add('dragging');
        });
        notes.addEventListener('dragover', event => {
            const module = event.target.closest('.notes-module');
            if (!module) return;
            event.preventDefault();
            notes.querySelectorAll('.drop-before, .drop-after')
                .forEach(element => element.classList.remove('drop-before', 'drop-after'));
            event.dataTransfer.dropEffect = 'move';
            const after = event.clientY > module.getBoundingClientRect().top + module.offsetHeight / 2;
            module.classList.toggle('drop-after', after);
            module.classList.toggle('drop-before', !after);
        });
        notes.addEventListener('drop', event => {
            const target = event.target.closest('.notes-module');
            const draggedId = event.dataTransfer.getData(NOTES_MODULE_DRAG_TYPE);
            const dragged = [...notes.querySelectorAll(':scope > .notes-module')]
                .find(module => module.dataset.notesModule === draggedId);
            if (!target || !dragged || dragged === target) return;
            event.preventDefault();
            const after = event.clientY > target.getBoundingClientRect().top + target.offsetHeight / 2;
            notes.insertBefore(dragged, after ? target.nextSibling : target);
            saveNotesModuleOrder();
        });
        notes.addEventListener('dragend', () => clearLayoutDropIndicators(notes));
    }

    setupContentCardDragAndDrop();
}

// Навыки (отсортированы по алфавиту)
const skills = [
    { name: 'Акробатика', ability: 'dex', proficient: true, expert: false },
    { name: 'Атлетика', ability: 'str', proficient: true, expert: false },
    { name: 'Внимательность', ability: 'wis', proficient: true, expert: true },
    { name: 'Выживание', ability: 'wis', proficient: false, expert: false },
    { name: 'Выступление', ability: 'cha', proficient: false, expert: false },
    { name: 'Запугивание', ability: 'cha', proficient: false, expert: false },
    { name: 'История', ability: 'int', proficient: false, expert: false },
    { name: 'Ловкость рук', ability: 'dex', proficient: false, expert: false },
    { name: 'Магия', ability: 'int', proficient: false, expert: false },
    { name: 'Медицина', ability: 'wis', proficient: false, expert: false },
    { name: 'Обман', ability: 'cha', proficient: true, expert: false },
    { name: 'Природа', ability: 'int', proficient: false, expert: false },
    { name: 'Проницательность', ability: 'wis', proficient: true, expert: false },
    { name: 'Расследование', ability: 'int', proficient: false, expert: false },
    { name: 'Религия', ability: 'int', proficient: false, expert: false },
    { name: 'Скрытность', ability: 'dex', proficient: true, expert: false },
    { name: 'Убеждение', ability: 'cha', proficient: true, expert: true },
    { name: 'Уход за животными', ability: 'wis', proficient: false, expert: false }
];

// Функция для броска кости
function rollDice(sides) {
    return Math.floor(Math.random() * sides) + 1;
}

function rollMultipleDice(count, sides) {
    const rolls = [];
    for (let i = 0; i < count; i++) {
        rolls.push(rollDice(sides));
    }
    return rolls;
}

// Расчет модификатора
function calculateModifier(score) {
    return Math.floor((score - 10) / 2);
}

// Расчет бонуса мастерства
function getProficiencyBonus(level) {
    return Math.ceil(level / 4) + 1;
}

// Расчет урона скрытой атаки
function getSneakAttackDice(level) {
    return Math.ceil(level / 2);
}

// Получить модификатор
function getMod(ability) {
    return calculateModifier(character[ability]);
}

function getSkillBonusState(skill) {
    const hasProficiency = Array.isArray(character.skillProficiencies)
        ? character.skillProficiencies.includes(skill.name)
        : skill.proficient;
    const hasExpertise = Array.isArray(character.expertiseSkills)
        ? character.expertiseSkills.includes(skill.name)
        : skill.expert;
    const sources = (Array.isArray(character.skillBonusSources) ? character.skillBonusSources : [])
        .filter(source => source && source.skill === skill.name && Number(source.multiplier) > 0);
    const activeSources = sources.filter(source => source.active !== false);
    const baseMultiplier = hasExpertise ? 2 : (hasProficiency ? 1 : 0);
    const multiplier = Math.max(baseMultiplier, ...activeSources.map(source => Number(source.multiplier)));

    return { hasProficiency, hasExpertise, sources, activeSources, multiplier };
}

function getSkillTotalBonus(skill) {
    const state = getSkillBonusState(skill);
    return getMod(skill.ability) + Math.floor(getProficiencyBonus(character.level) * state.multiplier);
}

function formatSkillMultiplier(multiplier) {
    return String(multiplier).replace('.', ',');
}

function escapeSkillBonusText(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));
}

function getSkillBonusSourceTypeLabel(type) {
    return ({ item: 'Предмет', ability: 'Способность', other: 'Источник' })[type] || 'Источник';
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
        const name = escapeSkillBonusText(source.name || 'Источник без названия');
        const skillName = escapeSkillBonusText(source.skill || 'Навык не выбран');
        const multiplier = Number(source.multiplier) || 1;
        const isActive = source.active !== false;
        return `
            <div class="skill-source-item ${isActive ? '' : 'inactive'}">
                <label class="skill-source-toggle">
                    <input type="checkbox" data-skill-source-toggle="${safeId}" ${isActive ? 'checked' : ''}>
                    <span><strong>${escapeSkillBonusText(getSkillBonusSourceTypeLabel(source.type))}:</strong> ${name} — ${skillName} <span class="skill-source-multiplier">×${formatSkillMultiplier(multiplier)}</span></span>
                </label>
                <button class="skill-source-remove" type="button" data-skill-source-remove="${safeId}" aria-label="Удалить источник ${name}" title="Удалить источник">×</button>
            </div>
        `;
    }).join('');

    list.querySelectorAll('[data-skill-source-toggle]').forEach(input => {
        input.addEventListener('change', () => toggleSkillBonusSource(input.dataset.skillSourceToggle, input.checked));
    });
    list.querySelectorAll('[data-skill-source-remove]').forEach(button => {
        button.addEventListener('click', () => removeSkillBonusSource(button.dataset.skillSourceRemove));
    });
}

function openSkillBonusModal() {
    const modal = document.getElementById('skill-bonus-modal');
    const skillSelect = document.getElementById('skill-bonus-skill');
    const sourceName = document.getElementById('skill-bonus-name');
    const suggestions = document.getElementById('skill-bonus-suggestions');
    if (!modal || !skillSelect || !sourceName || !suggestions) return;

    skillSelect.innerHTML = skills.map(skill => `<option value="${escapeSkillBonusText(skill.name)}">${escapeSkillBonusText(skill.name)}</option>`).join('');
    sourceName.value = '';
    document.getElementById('skill-bonus-type').value = 'item';
    document.getElementById('skill-bonus-multiplier').value = '2';

    const inventory = getCharacterInventory();
    const abilities = JSON.parse(localStorage.getItem(`${activeCharacterId}-learned-abilities`)) || [];
    const names = [
        ...Object.values(inventory).flatMap(items => Array.isArray(items) ? items.map(item => item.name) : []),
        ...abilities.map(ability => ability.name)
    ].filter(Boolean);
    suggestions.innerHTML = [...new Set(names)].map(name => `<option value="${escapeSkillBonusText(name)}"></option>`).join('');

    modal.classList.add('active');
    sourceName.focus();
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
    if (!name) {
        alert('Укажите название предмета или способности.');
        document.getElementById('skill-bonus-name').focus();
        return;
    }
    if (!skills.some(item => item.name === skill) || !Number.isFinite(multiplier) || multiplier <= 0) return;

    if (!Array.isArray(character.skillBonusSources)) character.skillBonusSources = [];
    character.skillBonusSources.push({
        id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
        skill,
        type,
        name,
        multiplier,
        active: true
    });
    saveSkillBonusSources();
    closeSkillBonusModal();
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

window.openSkillBonusModal = openSkillBonusModal;
window.closeSkillBonusModal = closeSkillBonusModal;
window.addSkillBonusSource = addSkillBonusSource;
window.toggleSkillBonusSource = toggleSkillBonusSource;
window.removeSkillBonusSource = removeSkillBonusSource;

// Обновить все расчеты
function renderWeaponProficiencySummary() {
    const container = document.getElementById('weapon-proficiency-list');
    if (!container) return;

    const classInfo = typeof classData !== 'undefined' ? classData[character.class] : null;
    const proficiencies = Array.isArray(classInfo?.weaponProficiency) ? classInfo.weaponProficiency : [];
    container.replaceChildren();
    if (!proficiencies.length) {
        const empty = document.createElement('span');
        empty.className = 'weapon-proficiency-empty';
        empty.textContent = 'Не указано для этого класса';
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

function updateAllCalculations() {
    updateCharacterSpecificContent();
    renderWeaponProficiencySummary();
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
    const initText = dexMod >= 0 ? `+${dexMod}` : `${dexMod}`;
    document.getElementById('init-display').textContent = initText;
    const initGuide = document.getElementById('init-bonus-guide');
    if (initGuide) initGuide.textContent = initText;

    // Скорость по расе
    const raceInfo = character.edition === '2024' ? rules2024Species()[character.race] : ((typeof races !== 'undefined') ? races[character.race] : null);
    const speed = raceInfo ? raceInfo.speed + (character.subrace === 'wood-elf' ? 5 : 0) : 30;
    const speedEl = document.getElementById('speed-display');
    if (speedEl) speedEl.textContent = speed;
    const speedGuide = document.getElementById('speed-guide');
    if (speedGuide) speedGuide.textContent = `${speed} футов`;
    document.getElementById('prof-bonus-display').textContent = `+${prof}`;

    // Пассивное восприятие использует тот же бонус Внимательности, что и список навыков.
    const perceptionBonus = getSkillTotalBonus(skills.find(skill => skill.name === 'Внимательность'));
    document.getElementById('passive-perception').textContent = 10 + perceptionBonus;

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
        nameElement.dataset.mobileNameLayout = '';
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
    if (hpChip) hpChip.classList.toggle('low', currentHP / maxHP <= 0.25);
    const conditionCount = parseInt(document.getElementById('conditions-count')?.textContent, 10) || 0;
    setText('mobile-status-condition-count', conditionCount);
    document.querySelector('.mobile-status-condition')?.classList.toggle('has-status', conditionCount > 0);
    const exhaustionLevel = parseInt(localStorage.getItem(`${activeCharacterId}-exhaustion`) || '0', 10) || 0;
    setText('mobile-status-exhaustion-level', exhaustionLevel);
    const exhaustionChip = document.getElementById('mobile-status-exhaustion');
    if (exhaustionChip) {
        exhaustionChip.hidden = false;
        exhaustionChip.classList.toggle('active', exhaustionLevel > 0);
    }
    document.getElementById('mobile-status-inspiration-player')?.classList.toggle(
        'active', localStorage.getItem(`${activeCharacterId}-inspiration-player`) === 'true'
    );
    document.getElementById('mobile-status-inspiration-dm')?.classList.toggle(
        'active', localStorage.getItem(`${activeCharacterId}-inspiration-dm`) === 'true'
    );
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
            item.textContent = `${shortName} ${save?.textContent || '+0'}${saves.includes(key) ? '●' : ''}`;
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
    const onlyProficient = localStorage.getItem('skillsOnlyProficient') === 'true';
    skillList.replaceChildren();
    skills.forEach(skill => {
        const state = getSkillBonusState(skill);
        if (onlyProficient && state.multiplier <= 0) return;
        const row = document.createElement('div');
        row.className = `mobile-skill-row${state.multiplier > 0 ? ' trained' : ''}${state.multiplier > 1 ? ' expert' : ''}`;
        const label = document.createElement('span');
        label.textContent = skill.name;
        if (state.multiplier > 0) {
            const ability = document.createElement('small');
            ability.className = 'mobile-skill-ability';
            ability.textContent = abilityShort[skill.ability];
            label.append(' ', ability);
        }
        const stateLabel = document.createElement('span');
        stateLabel.className = 'mobile-skill-state';
        if (state.multiplier > 0) {
            const baseMultiplier = state.hasExpertise ? 2 : (state.hasProficiency ? 1 : 0);
            stateLabel.textContent = state.hasExpertise ? 'Экспертиза' : state.hasProficiency ? 'Владение' : `×${formatSkillMultiplier(state.multiplier)}`;
            if (state.multiplier > baseMultiplier && baseMultiplier > 0) stateLabel.textContent += ` · ×${formatSkillMultiplier(state.multiplier)}`;
        }
        const bonus = document.createElement('b');
        const value = getSkillTotalBonus(skill);
        bonus.textContent = `${value >= 0 ? '+' : ''}${value}`;
        row.append(label, stateLabel, bonus);
        skillList.appendChild(row);
    });
}

function fitMobileCharacterName() {
    const nameElement = document.getElementById('mobile-character-name');
    const heading = nameElement?.parentElement;
    if (!nameElement || !heading || !window.matchMedia('(max-width: 680px)').matches) return;
    const availableWidth = Math.max(0, heading.clientWidth - 2);
    if (!availableWidth) return;
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) return;
    const fontFamily = getComputedStyle(nameElement).fontFamily;
    const first = nameElement.dataset.mobileNameFirst || '';
    const second = nameElement.dataset.mobileNameSecond || '';
    const singleLineText = second ? `${first} // ${second}` : first;
    context.font = `700 26px ${fontFamily}`;
    const isSingleLine = !second || context.measureText(singleLineText).width <= availableWidth;
    const lines = isSingleLine ? [singleLineText] : [`${first} //`, second];
    let size = 26;
    for (; size >= 16; size--) {
        context.font = `700 ${size}px ${fontFamily}`;
        if (lines.every(line => context.measureText(line).width <= availableWidth)) break;
    }
    size = Math.max(16, size);

    const layoutKey = `${isSingleLine ? 'single' : 'double'}:${first}\u001f${second}`;
    if (nameElement.dataset.mobileNameLayout !== layoutKey) {
        nameElement.replaceChildren();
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
        if (isSingleLine) {
            nameElement.appendChild(makeLine(second ? [first, true, second] : [first]));
        } else {
            nameElement.append(makeLine([first, true]), makeLine([second], 'mobile-character-name-secondary'));
        }
        nameElement.dataset.mobileNameLayout = layoutKey;
    }
    nameElement.style.setProperty('--mobile-name-size', `${size}px`);
}

// Спасброски, которыми владеет персонаж (по классу)
function getSaveProficiencies() {
    const map = { 'Сила': 'str', 'Ловкость': 'dex', 'Телосложение': 'con', 'Интеллект': 'int', 'Мудрость': 'wis', 'Харизма': 'cha' };
    const info = (typeof classData !== 'undefined') ? classData[character.class] : null;
    if (!info) return ['dex', 'int'];
    return info.savingThrows.map(n => map[n]).filter(Boolean);
}

const abilityShort = { str: 'СЛ', dex: 'ЛВ', con: 'ТЛ', int: 'ИН', wis: 'МД', cha: 'ХР' };

// Обновить список навыков
function updateSkillsList() {
    const prof = getProficiencyBonus(character.level);
    const skillsList = document.getElementById('skills-list');
    const onlyProf = localStorage.getItem('skillsOnlyProficient') === 'true';
    const filterBox = document.getElementById('skills-only-prof');
    if (filterBox) filterBox.checked = onlyProf;
    skillsList.innerHTML = '';
    renderSkillBonusSources();

    skills.forEach(skill => {
        const state = getSkillBonusState(skill);
        if (onlyProf && state.multiplier <= 0) return;

        const mod = getMod(skill.ability);
        const bonus = mod + Math.floor(prof * state.multiplier);
        let marker = '○';
        const badges = [];

        if (state.hasExpertise) {
            marker = '◆';
            badges.push('<span class="skill-badge expert">Экспертиза ×2</span>');
        } else if (state.hasProficiency) {
            marker = '●';
            badges.push('<span class="skill-badge">Владение ×1</span>');
        }

        state.activeSources.forEach(source => {
            marker = state.multiplier > 0 ? (state.multiplier > 1 ? '◆' : '●') : marker;
            const sourceName = escapeSkillBonusText(source.name || 'Источник');
            const sourceType = escapeSkillBonusText(getSkillBonusSourceTypeLabel(source.type));
            const sourceMultiplier = Number(source.multiplier) || 1;
            badges.push(`<span class="skill-badge skill-source-badge" title="${sourceType}: ${sourceName} · ×${formatSkillMultiplier(sourceMultiplier)}">${sourceName} ×${formatSkillMultiplier(sourceMultiplier)}</span>`);
        });

        const div = document.createElement('div');
        div.className = 'skill-row';
        if (state.multiplier > 1) div.classList.add('expert');
        else if (state.multiplier > 0) div.classList.add('proficient');

        div.innerHTML = `
            <span class="skill-name">
                <span class="skill-marker">${marker}</span>
                ${skill.name}
                <span class="skill-ability">${abilityShort[skill.ability]}</span>
            </span>
            <span class="skill-tags">${badges.join('')}</span>
            <span class="skill-value">${bonus >= 0 ? '+' : ''}${bonus}</span>
        `;
        skillsList.appendChild(div);
    });
}

function toggleSkillsFilter(checked) {
    localStorage.setItem('skillsOnlyProficient', checked ? 'true' : 'false');
    updateSkillsList();
    syncMobileHUD();
}
window.toggleSkillsFilter = toggleSkillsFilter;

// Обновить расчеты оружия
const SIMPLE_WEAPONS = new Set(['дубинка', 'кинжал', 'дубина', 'ручной топор', 'дротик', 'копье', 'легкий молот', 'булава', 'боевой посох', 'серп', 'короткий лук', 'праща', 'легкий арбалет', 'дротик', 'кошачьи когти']);
const MARTIAL_WEAPONS = new Set(['боевой топор', 'цеп', 'глефа', 'секира', 'двуручный меч', 'алебарда', 'длинное копье', 'длинный меч', 'кувалда', 'моргенштерн', 'пика', 'рапира', 'скимитар', 'короткий меч', 'трезубец', 'кирка', 'боевой молот', 'кнут', 'духовая трубка', 'ручной арбалет', 'тяжелый арбалет', 'длинный лук', 'сеть']);
const WEAPON_PROFICIENCY_ALIASES = {
    'кинжал': ['кинжалы'], 'дротик': ['дротики'], 'праща': ['пращи'], 'боевой посох': ['боевые посохи'],
    'легкий арбалет': ['лёгкие арбалеты', 'легкие арбалеты'], 'ручной арбалет': ['ручные арбалеты'],
    'длинный меч': ['длинные мечи'], 'короткий меч': ['короткие мечи'], 'рапира': ['рапиры'],
    'булава': ['булавы'], 'копье': ['копья'], 'серп': ['серпы'], 'скимитар': ['скимитары']
};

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

function weaponNameKey(name) {
    return String(name || '').toLocaleLowerCase('ru').replace(/ё/g, 'е').trim();
}

function getWeaponTypeAndProperties(item) {
    const name = weaponNameKey(item.name);
    const simpleName = [...SIMPLE_WEAPONS].find(weapon => name === weapon || name.startsWith(`${weapon} `));
    const martialName = [...MARTIAL_WEAPONS].find(weapon => name === weapon || name.startsWith(`${weapon} `));

    let category = '';
    let properties = [];

    if (simpleName) {
        category = 'Простое';
        properties = WEAPON_PROPERTIES[simpleName] || [];
    } else if (martialName) {
        category = 'Воинское';
        properties = WEAPON_PROPERTIES[martialName] || [];
    }

    // Определяем тип урона из описания
    const detail = String(item.detail || '').toLowerCase();
    let damageType = '';
    if (detail.includes('колющ')) damageType = 'колющее';
    else if (detail.includes('рубящ')) damageType = 'рубящее';
    else if (detail.includes('дробящ')) damageType = 'дробящее';

    return { category, properties, damageType };
}

function getWeaponProficiencyStatus(item) {
    if (typeof item.proficient === 'boolean') return item.proficient;
    const name = weaponNameKey(item.name);
    if (name.includes('кошачьи когти')) return true;
    const simpleName = [...SIMPLE_WEAPONS].find(weapon => name === weapon || name.startsWith(`${weapon} `));
    const martialName = [...MARTIAL_WEAPONS].find(weapon => name === weapon || name.startsWith(`${weapon} `));
    const proficiencyKey = simpleName || martialName || name;
    const group = simpleName ? 'simple' : martialName ? 'martial' : null;
    const proficiencies = classData?.[character.class]?.weaponProficiency || [];
    const normalized = proficiencies.map(weaponNameKey);
    const specificAliases = (WEAPON_PROFICIENCY_ALIASES[proficiencyKey] || []).map(weaponNameKey);
    const specificMatch = specificAliases.some(alias => normalized.includes(alias));
    if (group === 'simple') return normalized.includes('простое оружие') || normalized.includes('воинское оружие') || specificMatch;
    if (group === 'martial') return normalized.includes('воинское оружие') || specificMatch;
    if (specificMatch) return true;
    if (normalized.some(proficiency => proficiency.includes(proficiencyKey) || proficiencyKey.includes(proficiency))) return true;
    return null;
}

function getWeaponRollData(item) {
    const detail = String(item.detail || '');
    const damage = detail.match(/(\d+)\s*[кkdд]\s*(\d+)/i);
    const name = weaponNameKey(item.name);
    const ranged = /лук|арбалет|пращ|дротик|сеть|метатель/.test(name);
    const finesse = /кинжал|короткий меч|рапир|скимитар|кнут/.test(name);
    const attackAbility = item.attackAbility || (name.includes('кошачьи когти') || ranged || finesse ? 'dex' : 'str');
    const damageAbility = item.damageAbility || (name.includes('кошачьи когти') ? 'str' : attackAbility);
    const damageType = (detail.match(/колющ(?:ий|его|им)?|рубящ(?:ий|его|им)?|дробящ(?:ий|его|им)?/i) || [''])[0];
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

// Получить количество слотов заклинаний для мистического плута
function getSpellSlots(level) {
    if (level >= 19) return 4;
    if (level >= 3) return 3;
    return 2;
}

// Обновить расчеты заклинаний
// Контент, закреплённый за Риксом (атаки, заклинания, черты)
function isRixCharacter() {
    return !!character && character.id === 'rix-tabaxi';
}

function updateCharacterSpecificContent() {
    document.body.classList.toggle('not-rix', !isRixCharacter());
}

// Характеристика заклинателя по классу (у Рикса — мистический плут, Интеллект)
const CLASS_SPELLCASTING_ABILITY = {
    wizard: 'int', cleric: 'wis', druid: 'wis', ranger: 'wis',
    bard: 'cha', paladin: 'cha', sorcerer: 'cha', warlock: 'cha'
};

function getSpellcastingAbility() {
    if (isRixCharacter()) return 'int';
    return CLASS_SPELLCASTING_ABILITY[character.class] || null;
}

// Обновить расчеты заклинаний
function updateSpellCalculations() {
    const ability = getSpellcastingAbility();
    const title = document.getElementById('spell-stats-title');
    const statsBox = document.querySelector('#spells .spell-stats');
    const compsBox = document.querySelector('#spells .components-info');
    const emptyBox = document.getElementById('spells-empty');

    [title, statsBox, compsBox].forEach(el => {
        if (el) el.style.display = ability ? '' : 'none';
    });

    const showCustom = !isRixCharacter() && !!ability;
    const customSpells = document.getElementById('custom-spells');
    if (customSpells) customSpells.style.display = showCustom ? '' : 'none';

    if (emptyBox) {
        if (!isRixCharacter() && !ability) {
            const clsName = (typeof classData !== 'undefined' && classData[character.class])
                ? classData[character.class].name : 'Этот класс';
            emptyBox.innerHTML = `<p>Класс «${clsName}» не использует заклинания.</p>`;
            emptyBox.style.display = '';
        } else {
            emptyBox.style.display = 'none';
        }
    }

    if (showCustom && typeof renderCustomSpells === 'function') renderCustomSpells();

    if (!ability) return;

    const abilityNames = { int: 'Интеллект', wis: 'Мудрость', cha: 'Харизма' };
    const prof = getProficiencyBonus(character.level);
    const mod = getMod(ability);

    const spellDC = 8 + prof + mod;
    const spellAttack = prof + mod;
    const attackText = spellAttack >= 0 ? `+${spellAttack}` : `${spellAttack}`;

    document.getElementById('spell-dc-calc').innerHTML =
        `<strong>Сила заклинаний</strong><div class="spell-stat-value">${spellDC}</div><div class="spell-stat-formula">8 + Мастерство (${prof}) + ${abilityNames[ability]} (${mod})</div>`;
    document.getElementById('spell-attack-calc').innerHTML =
        `<strong>Бонус атаки заклинаниями</strong><div class="spell-stat-value">${attackText}</div><div class="spell-stat-formula">Мастерство (${prof}) + ${abilityNames[ability]} (${mod})</div>`;

    // Заклинания и ячейки Рикса
    if (isRixCharacter()) {
        document.getElementById('spell-dc-inline').textContent = spellDC;
        document.getElementById('spell-dc-inline2').textContent = spellDC;

        const slots = getSpellSlots(character.level);
        document.getElementById('spell-slots-total').textContent = slots;
        updateSpellSlotsUI(slots);
    }
}

// Обновить UI слотов заклинаний
function updateSpellSlotsUI(totalSlots) {
    const container = document.querySelector('.spell-slots .slot-tracker');
    if (!container) return;

    container.innerHTML = '';
    for (let i = 0; i < totalSlots; i++) {
        const label = document.createElement('label');
        label.className = 'slot-checkbox';

        const input = document.createElement('input');
        input.type = 'checkbox';
        input.className = 'spell-slot-check';

        const savedState = localStorage.getItem(`${activeCharacterId}-spell-slot-${i}`);
        if (savedState === 'checked') {
            input.checked = true;
        }

        input.addEventListener('change', () => {
            localStorage.setItem(`${activeCharacterId}-spell-slot-${i}`, input.checked ? 'checked' : 'unchecked');
        });

        const span = document.createElement('span');
        span.className = 'slot-box';
        span.textContent = i + 1;

        label.appendChild(input);
        label.appendChild(span);
        container.appendChild(label);
    }
}

// Обновить скрытую атаку
function updateSneakAttack() {
    const dice = getSneakAttackDice(character.level);
    document.getElementById('sneak-level').textContent = `${character.level} ур`;
    document.getElementById('sneak-calc').innerHTML =
        `<strong>Урон:</strong> +${dice}к6 (увеличивается с уровнем)`;
}

// Броски
function rollAttack(weaponName, abilityKey, proficient = true) {
    const prof = getProficiencyBonus(character.level);
    const mod = getMod(abilityKey);
    const bonus = mod + (proficient ? prof : 0);

    const roll = rollDice(20);
    const total = roll + bonus;
    const crit = roll === 20 ? ' 🎯 КРИТ!' : roll === 1 ? ' ❌ ПРОВАЛ!' : '';
    showRollResult(`${weaponName} (попадание)`, total, `1к20(${roll}) + ${mod}${proficient ? ` + ${prof}` : ''}${crit}`);
}

function rollDamage(weaponName, dice, sides, abilityKey, damageType) {
    const mod = getMod(abilityKey);
    const rolls = rollMultipleDice(dice, sides);
    const sum = rolls.reduce((a, b) => a + b, 0);
    const total = sum + mod;
    const modStr = mod !== 0 ? ` + ${mod}` : '';
    const typeStr = damageType ? ` ${damageType}` : '';
    showRollResult(`${weaponName} (урон)`, total, `${dice}к${sides}(${rolls.join(', ')})${modStr}${typeStr}`);
}

function rollSneakAttack() {
    const dice = getSneakAttackDice(character.level);
    const rolls = rollMultipleDice(dice, 6);
    const total = rolls.reduce((a, b) => a + b, 0);
    showRollResult('Скрытая атака', total, `${dice}к6(${rolls.join(', ')}) доп. урон`);
}

function rollSpell(spellName, dice, sides) {
    const rolls = rollMultipleDice(dice, sides);
    const total = rolls.reduce((a, b) => a + b, 0);
    showRollResult(spellName, total, `${dice}к${sides}(${rolls.join(', ')})`);
}

// Показать результат броска
function showRollResult(title, total, detail = '') {
    const resultsContainer = document.getElementById('roll-results');
    const resultElement = document.createElement('div');
    resultElement.className = 'roll-result';
    resultElement.innerHTML = `
        <div class="roll-result-title">${escapeSkillBonusText(title)}</div>
        <div class="roll-result-value">${total}</div>
        ${detail ? `<div class="roll-result-detail">${escapeSkillBonusText(detail)}</div>` : ''}
    `;
    resultsContainer.appendChild(resultElement);

    setTimeout(() => {
        resultElement.style.opacity = '0';
        resultElement.style.transform = 'translateY(-20px)';
        resultElement.style.transition = 'all 0.3s ease';
        setTimeout(() => resultElement.remove(), 300);
    }, 4000);
}

// HP Modal
function openHPModal() {
    const currentHP = parseInt(localStorage.getItem(`${activeCharacterId}-hp`)) || character.hpMax;
    const tempHP = parseInt(localStorage.getItem(`${activeCharacterId}-temp-hp`)) || 0;
    const hitDice = parseInt(localStorage.getItem(`${activeCharacterId}-hit-dice`)) || character.level;

    document.getElementById('hp-modal-current').textContent = currentHP;
    document.getElementById('hp-modal-max').textContent = character.hpMax;
    document.getElementById('hp-temp').value = tempHP;
    document.getElementById('hit-dice-count').textContent = hitDice;

    document.getElementById('hp-modal').classList.add('active');
}

function closeHPModal() {
    // Сохраняем временные HP при закрытии
    const tempHP = parseInt(document.getElementById('hp-temp').value) || 0;
    localStorage.setItem(`${activeCharacterId}-temp-hp`, tempHP);

    document.getElementById('hp-modal').classList.remove('active');
}

function healHP() {
    const amount = prompt('Сколько хитов восстановить?');
    if (amount === null) return;

    const heal = parseInt(amount);
    if (isNaN(heal) || heal <= 0) return;

    const currentHP = parseInt(localStorage.getItem(`${activeCharacterId}-hp`)) || character.hpMax;
    const newHP = Math.min(currentHP + heal, character.hpMax);

    localStorage.setItem(`${activeCharacterId}-hp`, newHP);
    document.getElementById('hp-current-display').textContent = newHP;
    document.getElementById('hp-modal-current').textContent = newHP;
    syncMobileHUD();

    showRollResult('💚 Лечение', `+${heal} хитов`, `Текущие: ${newHP}/${character.hpMax}`);
}

function damageHP() {
    const amount = prompt('Сколько урона?');
    if (amount === null) return;

    const damage = parseInt(amount);
    if (isNaN(damage) || damage <= 0) return;

    const currentHP = parseInt(localStorage.getItem(`${activeCharacterId}-hp`)) || character.hpMax;
    const tempHP = parseInt(localStorage.getItem(`${activeCharacterId}-temp-hp`)) || 0;

    let remainingDamage = damage;
    let newTempHP = tempHP;

    // Сначала отнимаем от временных
    if (tempHP > 0) {
        if (tempHP >= remainingDamage) {
            newTempHP = tempHP - remainingDamage;
            remainingDamage = 0;
        } else {
            newTempHP = 0;
            remainingDamage -= tempHP;
        }
        localStorage.setItem(`${activeCharacterId}-temp-hp`, newTempHP);
        document.getElementById('hp-temp').value = newTempHP;
    }

    // Затем от обычных
    const newHP = Math.max(0, currentHP - remainingDamage);

    localStorage.setItem(`${activeCharacterId}-hp`, newHP);
    document.getElementById('hp-current-display').textContent = newHP;
    document.getElementById('hp-modal-current').textContent = newHP;
    syncMobileHUD();

    showRollResult('💔 Урон', `-${damage}`, `Текущие: ${newHP}/${character.hpMax}`);
}

function changeHitDice(delta) {
    const current = parseInt(document.getElementById('hit-dice-count').textContent);
    const newValue = Math.max(0, Math.min(character.level, current + delta));

    document.getElementById('hit-dice-count').textContent = newValue;
    localStorage.setItem(`${activeCharacterId}-hit-dice`, newValue);
}

// Level Up
function levelUp() {
    const confirmMsg = appSettings.language === 'en'
        ? `Level up to ${character.level + 1}?`
        : `Повысить уровень до ${character.level + 1}?`;

    if (!confirm(confirmMsg)) return;

    character.level += 1;

    // Пересчитываем хиты
    const conMod = calculateModifier(character.con);
    const calculatedHP = 8 + conMod + (character.level - 1) * (5 + conMod);

    const hpMsg = appSettings.language === 'en'
        ? `Recalculate HP to ${calculatedHP}? (or keep current ${character.hpMax})`
        : `Пересчитать хиты в ${calculatedHP}? (или оставить текущие ${character.hpMax})`;

    if (confirm(hpMsg)) {
        character.hpMax = calculatedHP;
        const currentHP = parseInt(localStorage.getItem(`${activeCharacterId}-hp`)) || character.hpMax;
        localStorage.setItem(`${activeCharacterId}-hp`, calculatedHP);
        document.getElementById('hp-current-display').textContent = calculatedHP;
    }

    // Обновляем персонажа в массиве
    const index = characters.findIndex(c => c.id === activeCharacterId);
    if (index !== -1) {
        characters[index] = { ...character };
    }

    saveCharacters();
    updateAllCalculations();

    showRollResult('🎉', `Уровень ${character.level}!`, 'Поздравляем!');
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

    // Применяем изменения
    character.str = newStr;
    character.dex = newDex;
    character.con = newCon;
    character.int = newInt;
    character.wis = newWis;
    character.cha = newCha;
    character.ac = newAC;
    character.hpMax = newHPMax;

    // Обновляем персонажа в массиве
    const index = characters.findIndex(c => c.id === activeCharacterId);
    if (index !== -1) {
        characters[index] = { ...character };
    }

    saveCharacters();
    updateAllCalculations();
    closeStatsModal();

    showRollResult('✓', 'Персонаж успешно обновлён', '');
}

// Инициализация
function unifyUiPictograms(root = document.body) {
    const iconParents = 'h1, h2, h3, h4, h5, h6, button, .item-category, .item-name, .equipped-badge, .learnable-badge, .condition-name, .modal-note';
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(node => {
        const parent = node.parentElement;
        if (!parent || parent.closest('.ui-flat-glyph, svg, input, textarea, select, option') || !parent.closest(iconParents)) return;
        const parts = node.textContent.split(/(\p{Extended_Pictographic}(?:\uFE0F)?)/gu);
        if (parts.length < 2) return;
        const fragment = document.createDocumentFragment();
        parts.forEach(part => {
            if (/^\p{Extended_Pictographic}(?:\uFE0F)?$/u.test(part)) {
                const icon = document.createElement('span');
                icon.className = 'ui-flat-glyph';
                icon.setAttribute('aria-hidden', 'true');
                icon.textContent = part;
                fragment.appendChild(icon);
            } else if (part) {
                fragment.appendChild(document.createTextNode(part));
            }
        });
        node.replaceWith(fragment);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('🎲 Интерактивный лист персонажа загружен!');

    const mobileHeader = document.querySelector('.header');
    if (mobileHeader && typeof ResizeObserver !== 'undefined') {
        const syncMobileHeaderHeight = () => {
            document.documentElement.style.setProperty('--mobile-header-height', `${Math.ceil(mobileHeader.getBoundingClientRect().height)}px`);
            fitMobileCharacterName();
        };
        new ResizeObserver(syncMobileHeaderHeight).observe(mobileHeader);
        syncMobileHeaderHeight();
    }

    // Принудительно закрываем все модальные окна при загрузке
    const modals = document.querySelectorAll('.modal');
    console.log('📦 Найдено модальных окон:', modals.length);
    modals.forEach(modal => {
        modal.classList.remove('active');
        console.log('  - Модальное окно закрыто:', modal.id);
    });

    // Загружаем настройки приложения
    loadAppSettings();

    // Загружаем персонажей
    loadCharacters();

    // Устанавливаем имя персонажа
    const nameDisplay = document.getElementById('character-name-display');
    if (nameDisplay) {
        nameDisplay.textContent = character.name;
    }
    const editionTag = document.getElementById('character-edition-display');
    if (editionTag) editionTag.textContent = `5e · ${character.edition || '2014'}`;

    // Загружаем хиты текущего персонажа
    const savedHP = localStorage.getItem(`${activeCharacterId}-hp`);
    const currentHP = savedHP ? parseInt(savedHP) : character.hpMax;
    const hpDisplay = document.getElementById('hp-current-display');
    if (hpDisplay) {
        hpDisplay.textContent = currentHP;
    }

    // Обновляем все расчеты
    updateAllCalculations();

    // Рендерим инвентарь и обучение
    renderInventory();
    renderMoney();
    renderTraining();
    renderLearnedAbilities();

    // Явно рендерим атаки
    console.log('🎯 Явный вызов renderWeaponAttacks');
    renderWeaponAttacks();

    // Загружаем вдохновение, истощение и состояния
    loadInspiration();
    updateExhaustionDisplay();
    loadConditions();

    // Рендерим события
    renderEvents();

    // Переключение вкладок
    applyTabOrder();
    applyNotesModuleOrder();
    setupLayoutDragAndDrop();
    const tabs = document.querySelectorAll('.tab');
    console.log('📑 Найдено вкладок:', tabs.length);
    console.log('📄 Найдено секций контента:', document.querySelectorAll('.tab-content').length);

    tabs.forEach((tab, index) => {
        console.log(`  - Вкладка ${index + 1}: ${tab.getAttribute('data-tab')}`);
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');
            console.log('✅ Клик на вкладку:', targetTab);
            setActiveTab(targetTab);
        });
    });

    // Восстанавливаем вкладку
    const savedTab = localStorage.getItem('activeTab');
    const firstVisibleTab = [...tabs].find(tab => !tab.hidden);
    const savedTabButton = savedTab ? document.querySelector(`.tabs .tab[data-tab="${savedTab}"]`) : null;
    setActiveTab(savedTabButton && !savedTabButton.hidden ? savedTab : firstVisibleTab?.dataset.tab);

    // Слоты заклинаний
    document.querySelectorAll('.spell-slot-check').forEach((slot, index) => {
        const savedState = localStorage.getItem(`spell-slot-${index}`);
        if (savedState === 'checked') slot.checked = true;

        slot.addEventListener('change', () => {
            localStorage.setItem(`spell-slot-${index}`, slot.checked ? 'checked' : 'unchecked');
        });
    });

    console.log('✅ Инициализация завершена успешно!');
    unifyUiPictograms();
    const pictogramObserver = new MutationObserver(records => {
        records.forEach(record => record.addedNodes.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE) unifyUiPictograms(node);
            else if (node.nodeType === Node.TEXT_NODE && node.parentElement) unifyUiPictograms(node.parentElement);
        }));
    });
    pictogramObserver.observe(document.body, { childList: true, subtree: true });
});

// Управление персонажами
function loadCharacters() {
    const saved = localStorage.getItem('characters');
    if (saved) {
        characters = JSON.parse(saved);
    } else {
        characters = [defaultCharacter];
    }

    activeCharacterId = localStorage.getItem('activeCharacterId') || characters[0].id;
    character = getActiveCharacter();
}

function saveCharacters() {
    localStorage.setItem('characters', JSON.stringify(characters));
    localStorage.setItem('activeCharacterId', activeCharacterId);
}

function switchCharacter(charId) {
    activeCharacterId = charId;
    character = getActiveCharacter();
    saveCharacters();
    applyTabOrder();
    applyNotesModuleOrder();

    // Обновляем все
    document.getElementById('character-name-display').textContent = character.name;
    const editionTag = document.getElementById('character-edition-display');
    if (editionTag) editionTag.textContent = `5e · ${character.edition || '2014'}`;
    updateAllCalculations();
    renderInventory();
    renderLearnedAbilities();
    setupContentCardDragAndDrop();
    renderMoney();
    renderEvents();

    // Загружаем хиты персонажа
    const savedHP = localStorage.getItem(`${charId}-hp`);
    const currentHP = savedHP ? parseInt(savedHP) : character.hpMax;
    document.getElementById('hp-current-display').textContent = currentHP;
    syncMobileHUD();

    closeCharacterList();
}

function deleteCharacter(charId) {
    if (characters.length === 1) {
        alert('Нельзя удалить единственного персонажа');
        return;
    }

    if (!confirm('Удалить персонажа?')) return;

    characters = characters.filter(c => c.id !== charId);

    if (activeCharacterId === charId) {
        switchCharacter(characters[0].id);
    }

    saveCharacters();
    renderCharacterList();
}

// Модальное окно списка персонажей
function openCharacterList() {
    renderCharacterList();
    document.getElementById('character-list-modal').classList.add('active');
}

function closeCharacterList() {
    document.getElementById('character-list-modal').classList.remove('active');
}

function renderCharacterList() {
    const container = document.getElementById('characters-list');
    container.innerHTML = '';

    characters.forEach(char => {
        const div = document.createElement('div');
        div.className = 'character-card';
        if (char.id === activeCharacterId) div.classList.add('active');

        div.innerHTML = `
            <div class="character-info">
                <h4>${char.name}</h4>
                <p>${getRaceName(char.race, char.edition)} ${getClassName(char.class)} ${char.level} ур. · 5e ${char.edition || '2014'}</p>
            </div>
            <button class="character-export" title="Экспорт в JSON" aria-label="Экспорт в JSON" onclick="event.stopPropagation(); exportCharacter('${char.id}')">⭳</button>
            <button class="character-delete" onclick="event.stopPropagation(); deleteCharacter('${char.id}')">×</button>
        `;

        div.onclick = () => switchCharacter(char.id);
        container.appendChild(div);
    });
}

function getRaceName(race, edition = '2014') {
    if (edition === '2024' && RULES_2024_RU[race]) return RULES_2024_RU[race];
    const races = {
        tabaxi: 'Табакси',
        human: 'Человек',
        elf: 'Эльф',
        dwarf: 'Дварф',
        halfling: 'Полурослик',
        dragonborn: 'Драконорождённый',
        tiefling: 'Тифлинг'
    };
    return races[race] || race;
}

function getClassName(cls) {
    const classes = {
        rogue: 'Разбойник',
        fighter: 'Воин',
        wizard: 'Волшебник',
        cleric: 'Жрец',
        ranger: 'Следопыт',
        paladin: 'Паладин',
        bard: 'Бард'
    };
    return classes[cls] || cls;
}


// Управление настройками приложения
function loadAppSettings() {
    const saved = localStorage.getItem('appSettings');
    if (saved) {
        try {
            appSettings = { ...appSettings, ...JSON.parse(saved) };
        } catch (error) {
            localStorage.removeItem('appSettings');
        }
    }
    applyAppSettings();
}

function saveAppSettings() {
    localStorage.setItem('appSettings', JSON.stringify(appSettings));
}

function applyAppSettings() {
    document.documentElement.lang = appSettings.language || 'ru';
    applyTabPreferences();
    // Применяем онлайн режим
    if (appSettings.onlineMode) {
        document.body.classList.add('online-mode');
    } else {
        document.body.classList.remove('online-mode');
    }
    const onlineBtn = document.getElementById('online-btn');
    if (onlineBtn) {
        onlineBtn.classList.toggle('active', appSettings.onlineMode);
    }

    // Применяем тему
    if (appSettings.darkTheme) {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) {
        themeBtn.innerHTML = appSettings.darkTheme
            ? '<svg class="flat-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
            : '<svg class="flat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/></svg>';
        themeBtn.classList.toggle('active', appSettings.darkTheme);
    }
    const themeSelect = document.getElementById('setting-theme');
    const languageSelect = document.getElementById('setting-language');
    const diceModeSelect = document.getElementById('setting-dice-mode');
    const mobileHPLabel = document.getElementById('mobile-hp-label');
    const tabReorderToggle = document.getElementById('setting-tab-reorder');
    if (themeSelect) themeSelect.value = appSettings.darkTheme ? 'dark' : 'light';
    if (languageSelect) languageSelect.value = appSettings.language || 'ru';
    if (diceModeSelect) diceModeSelect.value = appSettings.onlineMode ? 'online' : 'offline';
    if (mobileHPLabel) mobileHPLabel.textContent = appSettings.language === 'en' ? 'HP' : 'ХП';
    if (tabReorderToggle) tabReorderToggle.checked = Boolean(appSettings.tabReorderEnabled);
    document.querySelectorAll('[data-setting-tab]').forEach(toggle => {
        toggle.checked = !appSettings.hiddenTabs.includes(toggle.dataset.settingTab);
    });
}

function toggleOnlineMode() {
    appSettings.onlineMode = !appSettings.onlineMode;
    saveAppSettings();
    applyAppSettings();
}

function toggleTheme() {
    appSettings.darkTheme = !appSettings.darkTheme;
    saveAppSettings();
    applyAppSettings();
}

function openSettingsModal() {
    applyAppSettings();
    document.getElementById('settings-modal')?.classList.add('active');
}

function closeSettingsModal() {
    document.getElementById('settings-modal')?.classList.remove('active');
}

function updateAppSetting(setting, value) {
    if (setting === 'theme') appSettings.darkTheme = value === 'dark';
    else if (setting === 'language') appSettings.language = value === 'en' ? 'en' : 'ru';
    else if (setting === 'diceMode') appSettings.onlineMode = value === 'online';
    else if (setting === 'tabReorderEnabled') appSettings.tabReorderEnabled = Boolean(value);
    const settingElement = document.getElementById({
        theme: 'setting-theme', language: 'setting-language', diceMode: 'setting-dice-mode', tabReorderEnabled: 'setting-tab-reorder'
    }[setting]);
    settingElement?.closest('.settings-field, .settings-option')?.classList.add('is-changed');
    saveAppSettings();
    applyAppSettings();
}

function updateTabVisibility(tabId, isVisible) {
    const hiddenTabs = new Set(appSettings.hiddenTabs || []);
    if (isVisible) hiddenTabs.delete(tabId);
    else hiddenTabs.add(tabId);
    document.querySelector(`[data-setting-tab="${tabId}"]`)?.closest('.settings-option')?.classList.add('is-changed');
    appSettings.hiddenTabs = [...hiddenTabs];
    saveAppSettings();
    applyAppSettings();
}

// === ВДОХНОВЕНИЕ ===
function toggleInspirationPlayer(event) {
    event.stopPropagation();
    const btn = document.getElementById('inspiration-player');
    const isActive = btn.classList.contains('active');
    btn.classList.toggle('active');
    localStorage.setItem(`${activeCharacterId}-inspiration-player`, !isActive);
    syncMobileHUD();
    console.log('Вдохновение игрока:', !isActive);
}

function toggleInspirationDM(event) {
    event.stopPropagation();
    const btn = document.getElementById('inspiration-dm');
    const isActive = btn.classList.contains('active');
    btn.classList.toggle('active');
    localStorage.setItem(`${activeCharacterId}-inspiration-dm`, !isActive);
    syncMobileHUD();
    console.log('Вдохновение мастера:', !isActive);
}

function loadInspiration() {
    const playerInsp = localStorage.getItem(`${activeCharacterId}-inspiration-player`) === 'true';
    const dmInsp = localStorage.getItem(`${activeCharacterId}-inspiration-dm`) === 'true';

    document.getElementById('inspiration-player')?.classList.toggle('active', playerInsp);
    document.getElementById('inspiration-dm')?.classList.toggle('active', dmInsp);
    syncMobileHUD();
}

// === ИСТОЩЕНИЕ ===
function openExhaustionModal() {
    document.getElementById('exhaustion-modal').classList.add('active');
    updateExhaustionVisual();
}

function closeExhaustionModal() {
    document.getElementById('exhaustion-modal').classList.remove('active');
}

function changeExhaustion(delta) {
    const current = parseInt(localStorage.getItem(`${activeCharacterId}-exhaustion`) || '0');
    const newValue = Math.max(0, Math.min(6, current + delta));
    localStorage.setItem(`${activeCharacterId}-exhaustion`, newValue);
    updateExhaustionDisplay();
    updateExhaustionVisual();
}

function updateExhaustionDisplay() {
    const value = parseInt(localStorage.getItem(`${activeCharacterId}-exhaustion`) || '0');
    document.getElementById('exhaustion-display').textContent = value;
    const levelEl = document.getElementById('exhaustion-level');
    if (levelEl) levelEl.textContent = value;
    syncMobileHUD();
}

function updateExhaustionVisual() {
    const level = parseInt(localStorage.getItem(`${activeCharacterId}-exhaustion`) || '0');
    document.querySelectorAll('.exhaustion-item').forEach((item, index) => {
        if (index < level) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// === ТРЕКЕР СОБЫТИЙ ===
function toggleEventForm() {
    const form = document.getElementById('event-form');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
}

function addEvent() {
    const name = document.getElementById('event-name').value.trim();
    const location = document.getElementById('event-location').value.trim();
    const days = parseInt(document.getElementById('event-days').value);

    if (!name || isNaN(days) || days < 0) {
        showRollResult('Ошибка', 'Заполните название и количество дней', '');
        return;
    }

    const events = getEvents();
    const newEvent = {
        id: Date.now(),
        name: name,
        location: location,
        daysLeft: days,
        createdAt: new Date().toISOString()
    };

    events.push(newEvent);
    localStorage.setItem(`${activeCharacterId}-events`, JSON.stringify(events));

    // Очищаем форму
    document.getElementById('event-name').value = '';
    document.getElementById('event-location').value = '';
    document.getElementById('event-days').value = '';
    toggleEventForm();

    renderEvents();
    showRollResult('Событие добавлено', name, location || `Через ${days} дней`);
}

function getEvents() {
    const saved = localStorage.getItem(`${activeCharacterId}-events`);
    return saved ? JSON.parse(saved) : [];
}

function renderEvents() {
    const container = document.getElementById('events-container');
    if (!container) return;
    const events = getEvents();

    if (events.length === 0) {
        container.innerHTML = `<div class="empty-state">
            <p>Нет событий. Нажмите "+ Событие" чтобы добавить.</p>
        </div>`;
        return;
    }

    // Сортируем по количеству дней
    events.sort((a, b) => a.daysLeft - b.daysLeft);

    container.innerHTML = events.map(event => {
        let statusClass = '';
        let statusText = '';

        if (event.daysLeft === 0) {
            statusClass = 'event-today';
            statusText = 'Сегодня!';
        } else if (event.daysLeft <= 3) {
            statusClass = 'event-soon';
            statusText = `Через ${event.daysLeft} дн.`;
        } else {
            statusClass = 'event-future';
            statusText = `Через ${event.daysLeft} дн.`;
        }

        return `
            <div class="event-card ${statusClass}">
                <div class="event-header">
                    <div class="event-info">
                        <h4 class="event-name">${typeof escHtml === 'function' ? escHtml(event.name) : event.name}</h4>
                        ${event.location ? `<span class="event-location">📍 ${typeof escHtml === 'function' ? escHtml(event.location) : event.location}</span>` : ''}
                    </div>
                    <div class="event-controls">
                        <span class="event-countdown">${statusText}</span>
                        <button class="event-btn" onclick="advanceEventDay(${event.id}, -1)" title="Вычесть день">−</button>
                        <button class="event-btn" onclick="advanceEventDay(${event.id}, 1)" title="Добавить день">+</button>
                        <button class="event-btn delete" onclick="deleteEvent(${event.id})" title="Удалить">×</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function advanceEventDay(eventId, delta) {
    const events = getEvents();
    const event = events.find(e => e.id === eventId);

    if (event) {
        event.daysLeft = Math.max(0, event.daysLeft + delta);
        localStorage.setItem(`${activeCharacterId}-events`, JSON.stringify(events));
        renderEvents();
    }
}

function deleteEvent(eventId) {
    if (!confirm('Удалить это событие?')) return;

    const events = getEvents();
    const filtered = events.filter(e => e.id !== eventId);
    localStorage.setItem(`${activeCharacterId}-events`, JSON.stringify(filtered));
    renderEvents();
}

// === СОСТОЯНИЯ ===
function openConditionsModal() {
    document.getElementById('conditions-modal').classList.add('active');
    loadConditions();
}

function closeConditionsModal() {
    document.getElementById('conditions-modal').classList.remove('active');
}

function updateConditions() {
    const conditions = [];
    document.querySelectorAll('.condition-check:checked').forEach(checkbox => {
        conditions.push(checkbox.dataset.condition);
    });

    localStorage.setItem(`${activeCharacterId}-conditions`, JSON.stringify(conditions));
    document.getElementById('conditions-count').textContent = conditions.length;
    syncMobileHUD();
}

function loadConditions() {
    const saved = localStorage.getItem(`${activeCharacterId}-conditions`);
    const conditions = saved ? JSON.parse(saved) : [];

    document.querySelectorAll('.condition-check').forEach(checkbox => {
        checkbox.checked = conditions.includes(checkbox.dataset.condition);
    });

    document.getElementById('conditions-count').textContent = conditions.length;
    syncMobileHUD();
}

// Экспорт функций
window.openHPModal = openHPModal;
window.closeHPModal = closeHPModal;
window.healHP = healHP;
window.damageHP = damageHP;
window.changeHitDice = changeHitDice;
window.levelUp = levelUp;
window.openStatsModal = openStatsModal;
window.closeStatsModal = closeStatsModal;
window.saveCharacterStats = saveCharacterStats;
window.toggleOnlineMode = toggleOnlineMode;
window.toggleTheme = toggleTheme;
window.openSettingsModal = openSettingsModal;
window.closeSettingsModal = closeSettingsModal;
window.updateAppSetting = updateAppSetting;
window.updateTabVisibility = updateTabVisibility;
window.rollAttack = rollAttack;
window.rollDamage = rollDamage;
window.rollSneakAttack = rollSneakAttack;
window.rollSpell = rollSpell;
window.openCharacterList = openCharacterList;
window.closeCharacterList = closeCharacterList;
window.deleteCharacter = deleteCharacter;
window.openCharacterCreator = openCharacterCreator;
window.closeCharacterCreator = closeCharacterCreator;
// window.goToCreatorStep = goToCreatorStep; // Функция не определена, закомментирована
window.createNewCharacter = createNewCharacter;
window.toggleInspirationPlayer = toggleInspirationPlayer;
window.toggleInspirationDM = toggleInspirationDM;
window.openExhaustionModal = openExhaustionModal;
window.closeExhaustionModal = closeExhaustionModal;
window.changeExhaustion = changeExhaustion;
window.openConditionsModal = openConditionsModal;
window.closeConditionsModal = closeConditionsModal;
window.updateConditions = updateConditions;
window.toggleEventForm = toggleEventForm;
window.addEvent = addEvent;
window.advanceEventDay = advanceEventDay;
window.deleteEvent = deleteEvent;

// Экспорт функций конвертации

console.log('🎲 Интерактивный лист персонажа загружен!');
console.log('✅ Функция convertToAbility экспортирована:', typeof window.convertToAbility);

export { abilityShort, activeCharacterId, addEvent, addSkillBonusSource, advanceEventDay, appSettings, calculateModifier, changeExhaustion, changeHitDice, character, characters, closeCharacterList, closeConditionsModal, closeExhaustionModal, closeHPModal, closeSettingsModal, closeSkillBonusModal, closeStatsModal, damageHP, deleteCharacter, deleteEvent, escapeSkillBonusText, generateCharacterId, getActiveCharacter, getEvents, getMod, getProficiencyBonus, getWeaponTypeAndProperties, healHP, isRixCharacter, levelUp, openCharacterList, openConditionsModal, openExhaustionModal, openHPModal, openSettingsModal, openSkillBonusModal, openStatsModal, renderEvents, rollDice, rollMultipleDice, rollSneakAttack, rollSpell, saveCharacterStats, saveCharacters, setupContentCardDragAndDrop, showRollResult, skills, switchCharacter, syncMobileHUD, toggleEventForm, toggleInspirationDM, toggleInspirationPlayer, toggleOnlineMode, toggleSkillsFilter, toggleTheme, updateAppSetting, updateConditions, updateExhaustionDisplay, updateTabVisibility };
